import { db } from "@/lib/db";
import { ok, preflight } from "@/lib/api";

export const runtime = "nodejs";

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function GET(req: Request) {
  const events = await db.list("events", 30);
  return ok(req, { events });
}
