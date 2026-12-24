/* Hub API plumbing: CORS for the GitHub Pages demo fronts, per-IP daily
   rate limits, and a global daily model-token budget. Limits exist so a
   public demo can hold a real API key without being drained. */

import { NextResponse } from "next/server";
import { db, durable } from "./db";

const ALLOWED = ["https://ronzky29.github.io", "http://localhost:3000"];

export function corsHeaders(req: Request) {
  const origin = req.headers.get("origin") || "";
  const allow = ALLOWED.includes(origin) ? origin : ALLOWED[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
  };
}

export function ok(req: Request, body: any, status = 200) {
  return NextResponse.json(
    { ...body, durable: durable(), ts: new Date().toISOString() },
    { status, headers: corsHeaders(req) }
  );
}

export function preflight(req: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

/* ---------------- limits (per instance; a fence, not a vault) ---------------- */
const g = globalThis as any;
function buckets() {
  if (!g.__hubRate) g.__hubRate = { day: "", perIp: new Map<string, number>(), tokens: 0 };
  const today = new Date().toISOString().slice(0, 10);
  if (g.__hubRate.day !== today) {
    g.__hubRate = { day: today, perIp: new Map(), tokens: 0 };
  }
  return g.__hubRate as { day: string; perIp: Map<string, number>; tokens: number };
}

export function rateLimit(req: Request, kind: string, maxPerDay: number): string | null {
  if (process.env.DEMO_DISABLED === "1") return "Demo temporarily disabled by the owner.";
  const ip = (req.headers.get("x-forwarded-for") || "anon").split(",")[0].trim();
  const b = buckets();
  const key = kind + ":" + ip;
  const n = (b.perIp.get(key) || 0) + 1;
  b.perIp.set(key, n);
  if (n > maxPerDay) return `Daily demo limit reached for this network (${maxPerDay}/${kind}/day). Try again tomorrow.`;
  return null;
}

export function tokenBudgetLeft(): number {
  const cap = parseInt(process.env.HUB_DAILY_TOKENS || "300000", 10);
  return cap - buckets().tokens;
}
export function spendTokens(n: number) {
  buckets().tokens += n;
  // shared ledger too (fire-and-forget) so N instances share one budget (#11)
  db.counter("tok:" + buckets().day, n).catch(() => {});
}

/* #11: shared, instance-spanning limit for the model-spending routes.
   In-memory fast path PLUS the durable counter when a DB is wired. */
export async function sharedLimit(req: Request, kind: string, maxPerDay: number): Promise<string | null> {
  const local = rateLimit(req, kind, maxPerDay);
  if (local) return local;
  const ip = (req.headers.get("x-forwarded-for") || "anon").split(",")[0].trim();
  try {
    const n = await db.counter(`${buckets().day}:${kind}:${ip}`, 1);
    if (n > maxPerDay) return `Daily demo limit reached for this network (${maxPerDay}/${kind}/day).`;
  } catch {}
  return null;
}

export async function sharedTokenGate(estimate: number): Promise<string | null> {
  const cap = parseInt(process.env.HUB_DAILY_TOKENS || "300000", 10);
  if (tokenBudgetLeft() <= 0) return "Daily model-token budget for the public demo is spent — back tomorrow.";
  try {
    const n = await db.counter("tok:" + buckets().day, estimate);
    if (n > cap) return "Daily model-token budget for the public demo is spent — back tomorrow.";
  } catch {}
  return null;
}

/* #14: scrub free text before storing or prompting */
export function clean(s: unknown, n: number): string {
  return String(s ?? "").replace(/[<>\u0000-\u001f]/g, "").slice(0, n);
}
