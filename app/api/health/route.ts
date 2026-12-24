import { db } from "@/lib/db";
import { ok, preflight, rateLimit } from "@/lib/api";
import { runHealth } from "@/lib/health";

export const runtime = "nodejs";
export const maxDuration = 30;

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function GET(req: Request) {
  const limited = rateLimit(req, "health", 60);
  if (limited) return ok(req, { error: limited }, 429);
  const cached = db.cacheGet("health", 10 * 60e3);
  if (cached) return ok(req, { rows: cached, cached: true });
  const rows = await runHealth();
  db.cacheSet("health", rows);
  return ok(req, { rows, cached: false });
}
