/* DataDesk live mode: genuine model-based tool selection. The model picks
   which of the three data tools to call, calls really execute against the
   shared world, and the grounded answer returns with the full tool trace.
   Server cache (6h) reports hits honestly. No key → the front end keeps
   its local deterministic engine and says so. */

import { TOOLS } from "@/lib/agents";
import { db, logEvent } from "@/lib/db";
import { ok, preflight, sharedLimit, sharedTokenGate, spendTokens } from "@/lib/api";
import { makeConvo, provider, pushToolResults, step } from "@/lib/llm";

export const runtime = "nodejs";
export const maxDuration = 30;

const DD_TOOLS = ["query_sales", "query_ads", "query_inventory"];

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function POST(req: Request) {
  const prov = provider();
  if (!prov) {
    return ok(req, { mode: "local", error: "no model key on the hub — use the local engine" }, 503);
  }
  const limited = await sharedLimit(req, "datadesk", 25);
  if (limited) return ok(req, { error: limited }, 429);
  const gate = await sharedTokenGate(2500);
  if (gate) return ok(req, { error: gate }, 429);
  let body: any = {};
  try {
    body = await req.json();
  } catch {}
  const q = String(body.question || "").slice(0, 300).trim();
  if (!q) return ok(req, { error: "empty question" }, 400);

  const cacheKey = "dd:" + q.toLowerCase().replace(/\s+/g, " ");
  const hit = db.cacheGet(cacheKey, 6 * 3600e3);
  if (hit) {
    await logEvent("datadesk", "question_cached", { q });
    return ok(req, { ...hit, cached: true });
  }

  const tools = DD_TOOLS.map((n) => ({
    name: n,
    description: TOOLS[n].description,
    input_schema: TOOLS[n].input_schema,
  }));
  const convo = makeConvo(q);
  const trace: any[] = [];
  let answer = "";
  let lastStop = "";
  const t0 = Date.now();

  try {
    for (let n = 0; n < 4; n++) {
      const out = await step(convo, {
        system:
          "You are DataDesk, answering questions about WalkWell Footcare (synthetic sandbox business data; the tools genuinely execute). Ground every number in a tool result — never invent figures. Be concise: 2-4 sentences, lead with the number. If the question is outside sales/ads/inventory, say what you CAN answer.",
        tools,
        maxTokens: 2048,
      });
      lastStop = out.stop;
      spendTokens(out.usage.input + out.usage.output);
      if (out.stop !== "tool") {
        answer = out.texts.join("\n");
        break;
      }
      const results: { id: string; content: string }[] = [];
      for (const tu of out.toolUses) {
        const ts = Date.now();
        const toolOut = await TOOLS[tu.name].run(tu.input);
        trace.push({ tool: tu.name, args: tu.input, ms: Date.now() - ts });
        results.push({ id: tu.id, content: JSON.stringify(toolOut).slice(0, 4000) });
      }
      pushToolResults(convo, results);
    }
  } catch (e: any) {
    return ok(req, { error: `model error: ${String(e?.message || e).slice(0, 200)}` }, 502);
  }

  if (!answer.trim() || lastStop === "length") {
    // #6: never cache (or present) an empty/truncated answer as success
    return ok(req, { error: "the model did not finish cleanly — ask again", trace }, 502);
  }
  const payload = { mode: `live-${prov.name}`, answer, trace, ms: Date.now() - t0, cached: false };
  db.cacheSet(cacheKey, payload);
  await logEvent("datadesk", "question_answered", { q, tools: trace.map((t) => t.tool) });
  return ok(req, payload);
}
