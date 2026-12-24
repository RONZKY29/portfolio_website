import { AGENTS, executeRun, startRun } from "@/lib/agents";
import { provider } from "@/lib/llm";
import { db, durable } from "@/lib/db";
import { clean, corsHeaders, ok, preflight, sharedLimit, sharedTokenGate } from "@/lib/api";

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
  if (body.stream === true) {
    // The caller owns this stream. No global list polling or matching by agent name.
    // Existing JSON callers remain supported.
    const encoder = new TextEncoder();
    let disconnected = false;
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        const emit = (event: object) => {
          if (disconnected) return;
          try { controller.enqueue(encoder.encode(JSON.stringify(event) + "\n")); }
          catch { disconnected = true; }
        };
        void (async () => {
          try {
            const current = await db.get("runs", id);
            emit({ type: "started", run: { id, agent: def.name, status: "running", mode: current?.mode || "tool-sandbox", created: current?.created || new Date().toISOString(), steps: [], result: "" }, durable: durable() });
            await executeRun(id, def, task, (step) => {
              // Only execution events; intermediate model text and raw arguments
              // are not needed for the public portfolio visualization.
              const publicStep = step.type === "tool"
                ? { type: "tool", tool: step.tool, ms: step.ms, at: step.at }
                : step.type === "error"
                  ? { type: "error", detail: "Execution error; see the final status.", at: step.at }
                  : { type: "note", detail: step.type === "thought" ? "Model response received" : "Scripted sandbox plan selected", at: step.at };
              emit({ type: "step", id, step: publicStep });
            });
            const stored = await db.get("runs", id);
            if (!stored) throw new Error("run not found");
            emit({ type: "complete", id, status: stored.status, result: stored.status === "error" ? "Execution failed. Please try again later." : stored.result, approveToken });
          } catch {
            emit({ type: "error", id, error: "Execution could not be completed. Please try again later." });
          } finally {
            if (!disconnected) try { controller.close(); } catch {}
          }
        })();
      },
      cancel() { disconnected = true; },
    });
    return new Response(stream, {
      headers: { ...corsHeaders(req), "Content-Type": "application/x-ndjson; charset=utf-8", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store, no-transform" },
    });
  }
  await executeRun(id, def, task); // existing JSON response
  const run = await db.get("runs", id);
  return ok(req, { run, approveToken });
}
