/* DataDesk live mode: genuine model-based tool selection. The model picks
   which of the three data tools to call, calls really execute against the
   shared world, and the grounded answer returns with the full tool trace.
   Server cache (6h) reports hits honestly. No key → the front end keeps
   its local deterministic engine and says so. */

import { TOOLS } from "@/lib/agents";
import { db, logEvent } from "@/lib/db";
import { ok, preflight, sharedLimit, sharedTokenGate, spendTokens } from "@/lib/api";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = process.env.HUB_MODEL || "claude-haiku-5-5";
const DD_TOOLS = ["query_sales", "query_ads", "query_inventory"];

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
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
  const messages: any[] = [{ role: "user", content: q }];
  const trace: any[] = [];
  let answer = "";
  let lastStop = "";
  const t0 = Date.now();

  for (let step = 0; step < 4; step++) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: AbortSignal.timeout(20000),
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 2048,
        system:
          "You are DataDesk, answering questions about WalkWell Footcare (synthetic sandbox business data; the tools genuinely execute). Ground every number in a tool result — never invent figures. Be concise: 2-4 sentences, lead with the number. If the question is outside sales/ads/inventory, say what you CAN answer.",
        messages,
        tools,
      }),
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 200);
      return ok(req, { error: `model error ${res.status}: ${detail}` }, 502);
    }
    const data = await res.json();
    lastStop = data.stop_reason;
    spendTokens((data.usage?.input_tokens ?? 0) + (data.usage?.output_tokens ?? 0));
    const toolUses = (data.content || []).filter((c: any) => c.type === "tool_use");
    const texts = (data.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text);
    if (data.stop_reason !== "tool_use" || !toolUses.length) {
      answer = texts.join("\n");
      break;
    }
    messages.push({ role: "assistant", content: data.content });
    const results: any[] = [];
    for (const tu of toolUses) {
      const ts = Date.now();
      const out = await TOOLS[tu.name].run(tu.input);
      trace.push({ tool: tu.name, args: tu.input, ms: Date.now() - ts });
      results.push({ type: "tool_result", tool_use_id: tu.id, content: JSON.stringify(out).slice(0, 4000) });
    }
    messages.push({ role: "user", content: results });
  }

  if (!answer.trim() || lastStop === "max_tokens") {
    // #6: never cache (or present) an empty/truncated answer as success
    return ok(req, { error: "the model did not finish cleanly — ask again", trace }, 502);
  }
  const payload = { mode: "live-model", answer, trace, ms: Date.now() - t0, cached: false };
  db.cacheSet(cacheKey, payload);
  await logEvent("datadesk", "question_answered", { q, tools: trace.map((t) => t.tool) });
  return ok(req, payload);
}
