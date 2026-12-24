import { AGENTS, executeRun, startRun } from "@/lib/agents";
import { provider } from "@/lib/llm";
import { db } from "@/lib/db";
import { clean, ok, preflight, sharedLimit, sharedTokenGate } from "@/lib/api";

export const runtime = "nodejs";
export const maxDuration = 60;

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function POST(req: Request) {
  const limited = await sharedLimit(req, "ops", 12);
  if (limited) return ok(req, { error: limited }, 429);
  let body: any = {};
  try {
    body = await req.json();
  } catch {}
  const def = AGENTS.find((a) => a.id === body.agent);
  if (!def) return ok(req, { error: "unknown agent" }, 400);
  if (provider()) {
    const gate = await sharedTokenGate(6000);
    if (gate) return ok(req, { error: gate + " (sandbox mode still works once the budget resets)" }, 429);
  }
  const task = body.task && String(body.task).trim() ? clean(body.task, 500) : def.mission;
  const { id, approveToken } = await startRun(def.id, task);
  await executeRun(id, def, task); // completes within this request; steps stream to storage as they happen
  const run = await db.get("runs", id);
  return ok(req, { run, approveToken });
}
