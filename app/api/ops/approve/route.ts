import { db, logEvent } from "@/lib/db";
import { ok, preflight, rateLimit } from "@/lib/api";

export const runtime = "nodejs";

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function POST(req: Request) {
  const limited = rateLimit(req, "approve", 40);
  if (limited) return ok(req, { error: limited }, 429);
  let body: any = {};
  try {
    body = await req.json();
  } catch {}
  const run = body.id ? await db.get("runs", body.id) : null;
  if (!run) return ok(req, { error: "run not found" }, 404);
  if (run.status !== "awaiting-approval") return ok(req, { error: "run is not awaiting approval" }, 409);
  if (!body.token || body.token !== run.approve_token) {
    return ok(req, { error: "approval is restricted to the session that delegated this run" }, 403);
  }
  const approve = !!body.approve;
  await db.update("runs", run.id, { approved: approve, status: approve ? "done" : "rejected" });
  await logEvent("opspilot", approve ? "run_approved" : "run_rejected", { id: run.id, agent: run.agent });
  return ok(req, { id: run.id, approved: approve });
}
