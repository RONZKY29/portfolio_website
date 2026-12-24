/* The scheduled workflow: Vercel Cron hits this daily at 07:00 UTC.
   It genuinely executes — ingests yesterday from the shared world, runs
   freshness + reconciliation checks, sweeps inventory risk, and on Mondays
   executes the Report Agent (live model if the key exists, tool-sandbox
   otherwise). Every run is a stored pipeline_runs record Brandboard shows. */

import { AGENTS, executeRun, startRun } from "@/lib/agents";
import { db, logEvent } from "@/lib/db";
import { span, inventory, world } from "@/lib/world";
import { runHealth } from "@/lib/health";
import { ok, sharedTokenGate } from "@/lib/api";
import { provider } from "@/lib/llm";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(req: Request) {
  // Fail CLOSED: the cron runs only with a configured secret, which Vercel
  // sends as Authorization: Bearer <CRON_SECRET> once the env var exists.
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return ok(req, { error: "unauthorized — set CRON_SECRET in Vercel to arm the schedule" }, 401);
  }

  const started = Date.now();
  const yd = span(1, 1);
  const prior = span(8, 8);

  // reconciliation: compare two independent aggregations of the same world
  const recompute = world()
    .filter((d) => d.ago === 1)
    .reduce((s, d) => s + d.prods.reduce((a, p) => a + p.s, 0), 0);
  const drift = Math.abs(recompute - yd.sales) / (yd.sales || 1) * 100;
  const inv = inventory();
  const risky = inv.filter((i) => i.weeksOfCover < 3);

  const checks = [
    { name: "Yesterday sales vs per-product recompute", deltaPct: +drift.toFixed(3), status: drift < 1 ? "pass" : drift < 3 ? "warn" : "fail" },
    { name: "Units nonzero for every product", deltaPct: 0, status: Object.keys(yd.prods).length === 6 && Object.values(yd.prods).every((p: any) => p.u > 0) ? "pass" : "fail" },
    { name: "Freshness: latest final day is yesterday", deltaPct: 0, status: yd.from === new Date(Date.now() - 864e5).toISOString().slice(0, 10) ? "pass" : "fail" },
  ];

  const run = {
    id: "pipe_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    kind: "daily-ingest",
    stats: {
      date: yd.from,
      sales: Math.round(yd.sales),
      units: yd.units,
      sessions: yd.sessions,
      vsSameWeekdayPct: +(((yd.sales - prior.sales) / prior.sales) * 100).toFixed(1),
      skusAtRisk: risky.map((r) => r.product),
      tookMs: 0,
    },
    checks,
  };

  // persist the ingest record FIRST so a long Monday agent run can't cost us the day's records
  run.stats.tookMs = Date.now() - started;
  await db.insert("pipeline_runs", run);

  // automated project health: deploy checks + GitHub metadata, stored daily
  try {
    const rows = await runHealth();
    db.cacheSet("health", rows);
    await db.insert("pipeline_runs", {
      id: "health_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      kind: "health-check",
      stats: { date: new Date().toISOString().slice(0, 10), up: rows.filter((r) => r.ok).length, total: rows.length, tookMs: 0 },
      checks: rows.map((r) => ({ name: r.name, deltaPct: r.ms, status: r.ok ? "pass" : "fail" })),
    });
    const down = rows.filter((r) => !r.ok);
    if (down.length) await logEvent("health", "deployment_down", { names: down.map((d) => d.name) });
  } catch {}

  let weekly: string | null = null;
  const isMonday = new Date().getUTCDay() === 1;
  const gate = provider() ? await sharedTokenGate(6000) : null;
  if (isMonday && !gate) {
    const def = AGENTS.find((a) => a.id === "reporter")!;
    const { id } = await startRun(def.id, def.mission + " (scheduled Monday run)");
    await executeRun(id, def, def.mission);
    weekly = id;
  }
  await logEvent("brandboard", "pipeline_run", { id: run.id, date: run.stats.date, checks: checks.map((c) => c.status) });
  if (risky.length) await logEvent("brandboard", "inventory_alert", { skus: run.stats.skusAtRisk });

  return ok(req, { ran: run.id, weeklyReportRun: weekly, checks });
}
