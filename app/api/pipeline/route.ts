import { db } from "@/lib/db";
import { ok, preflight } from "@/lib/api";

export const runtime = "nodejs";

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function GET(req: Request) {
  const runs = await db.list("pipeline_runs", 14);
  return ok(req, { runs });
}
