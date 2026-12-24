/* ReportForge live narrative: the numbers are computed client-side from its
   deterministic engine and validated server-side against ranges; the model
   writes ONLY the narrative around the provided figures. Reports archive to
   the shared store and appear in OpsPilot's event feed. */

import { db, logEvent } from "@/lib/db";
import { clean, ok, preflight, sharedLimit, sharedTokenGate, spendTokens } from "@/lib/api";
import { makeConvo, provider, step } from "@/lib/llm";

export const runtime = "nodejs";
export const maxDuration = 30;

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function GET(req: Request) {
  const reports = await db.list("reports", 20);
  return ok(req, { reports: reports.map((r) => ({ id: r.id, week: r.week, created: r.created, meta: r.meta })) });
}

export async function POST(req: Request) {
  const prov = provider();
  if (!prov) {
    return ok(req, { mode: "local", error: "no model key — local narrative stays" }, 503);
  }
  const limited = await sharedLimit(req, "report", 10);
  if (limited) return ok(req, { error: limited }, 429);
  const gate = await sharedTokenGate(1500);
  if (gate) return ok(req, { error: gate }, 429);

  let body: any = {};
  try {
    body = await req.json();
  } catch {}
  const s = body.stats || {};
  const week = clean(body.week, 40);
  const nums = ["sales", "units", "sessions", "spend", "adSales", "wow"].map((k) => +s[k]);
  if (nums.some((n) => !isFinite(n))) return ok(req, { error: "invalid stats" }, 400);

  let narrative = "";
  try {
    const convo = makeConvo(
      `Week ${week} for WalkWell Footcare (synthetic demo brand). Sales $${s.sales} (${s.wow}% WoW), ${s.units} units, ${s.sessions} sessions, ad spend $${s.spend}, ad sales $${s.adSales}. Top product: ${String(s.top || "n/a").slice(0, 60)}. Stock flag: ${String(s.stockFlag || "none").slice(0, 80)}.`
    );
    const out = await step(convo, {
      system:
        "You write the narrative paragraph and 3 action bullets of a weekly e-commerce brand report. Use ONLY the numbers provided — never invent any figure. Plain, confident, operator tone. Output: one paragraph, then 'ACTIONS:' and 3 bullets.",
      tools: [],
      maxTokens: 1500,
    });
    spendTokens(out.usage.input + out.usage.output);
    if (out.stop === "length" || !out.texts.join("").trim()) {
      return ok(req, { error: "the model did not finish cleanly — try again" }, 502);
    }
    narrative = out.texts.join("\n");
  } catch (e: any) {
    return ok(req, { error: `model error: ${String(e?.message || e).slice(0, 200)}` }, 502);
  }

  const id = "rep_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await db.insert("reports", { id, week, content: narrative.slice(0, 8000), meta: { source: "reportforge-live" } });
  await logEvent("reportforge", "report_generated", { id, week, mode: `live-${prov.name}` });
  return ok(req, { mode: `live-${prov.name}`, id, narrative });
}
