/* Multi-provider model adapter for the hub's tool loops.
   One key, any of these, in priority order:
     ANTHROPIC_API_KEY  → Anthropic Messages API (native tool_use)
     GROQ_API_KEY       → Groq free tier, OpenAI-compatible (tool calling)
     GEMINI_API_KEY     → Google AI Studio free tier, OpenAI-compatible endpoint
     LLM_API_KEY + LLM_BASE_URL → any other OpenAI-compatible host
   HUB_MODEL overrides the model id for whichever provider is active.
   The provider's name travels on every run — modes are never anonymous. */

export type ToolSpec = { name: string; description: string; input_schema: any };
export type ToolUse = { id: string; name: string; input: any };
export type StepOut = {
  stop: "tool" | "end" | "length";
  texts: string[];
  toolUses: ToolUse[];
  usage: { input: number; output: number };
};

type Provider = {
  kind: "anthropic" | "openai";
  name: string;
  key: string;
  base: string;
  model: string;
};

export function provider(): Provider | null {
  const m = process.env.HUB_MODEL;
  if (process.env.ANTHROPIC_API_KEY)
    return { kind: "anthropic", name: "anthropic", key: process.env.ANTHROPIC_API_KEY, base: "https://api.anthropic.com", model: m || "claude-haiku-5-5" };
  if (process.env.GROQ_API_KEY)
    return { kind: "openai", name: "groq", key: process.env.GROQ_API_KEY, base: "https://api.groq.com/openai/v1", model: m || "llama-3.3-70b-versatile" };
  if (process.env.GEMINI_API_KEY)
    return { kind: "openai", name: "gemini", key: process.env.GEMINI_API_KEY, base: "https://generativelanguage.googleapis.com/v1beta/openai", model: m || "gemini-2.0-flash" };
  if (process.env.LLM_API_KEY && process.env.LLM_BASE_URL)
    return { kind: "openai", name: "custom", key: process.env.LLM_API_KEY, base: process.env.LLM_BASE_URL.replace(/\/$/, ""), model: m || "default" };
  return null;
}

/* Conversation state is provider-native and opaque to callers. */
export type Convo = { p: Provider; messages: any[] };

export function makeConvo(userText: string): Convo {
  const p = provider();
  if (!p) throw new Error("no model provider configured");
  return { p, messages: [{ role: "user", content: userText }] };
}

export async function step(convo: Convo, opts: { system: string; tools: ToolSpec[]; maxTokens: number }): Promise<StepOut> {
  return convo.p.kind === "anthropic" ? stepAnthropic(convo, opts) : stepOpenAI(convo, opts);
}

export function pushToolResults(convo: Convo, results: { id: string; content: string }[]) {
  if (convo.p.kind === "anthropic") {
    convo.messages.push({
      role: "user",
      content: results.map((r) => ({ type: "tool_result", tool_use_id: r.id, content: r.content })),
    });
  } else {
    for (const r of results) {
      convo.messages.push({ role: "tool", tool_call_id: r.id, content: r.content });
    }
  }
}

/* ---------------- Anthropic native ---------------- */
async function stepAnthropic(convo: Convo, o: { system: string; tools: ToolSpec[]; maxTokens: number }): Promise<StepOut> {
  const res = await fetch(convo.p.base + "/v1/messages", {
    method: "POST",
    signal: AbortSignal.timeout(20000),
    headers: {
      "x-api-key": convo.p.key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: convo.p.model,
      max_tokens: o.maxTokens,
      system: o.system,
      messages: convo.messages,
      tools: o.tools.length ? o.tools : undefined,
    }),
  });
  if (!res.ok) throw new Error(`anthropic ${res.status}: ${(await res.text()).slice(0, 240)}`);
  const data = await res.json();
  const toolUses: ToolUse[] = (data.content || [])
    .filter((c: any) => c.type === "tool_use")
    .map((c: any) => ({ id: c.id, name: c.name, input: c.input ?? {} }));
  const texts = (data.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text);
  if (data.stop_reason === "tool_use" && toolUses.length) convo.messages.push({ role: "assistant", content: data.content });
  return {
    stop: data.stop_reason === "max_tokens" ? "length" : data.stop_reason === "tool_use" && toolUses.length ? "tool" : "end",
    texts,
    toolUses,
    usage: { input: data.usage?.input_tokens ?? 0, output: data.usage?.output_tokens ?? 0 },
  };
}

/* ---------------- OpenAI-compatible (Groq, Gemini, custom) ---------------- */
async function stepOpenAI(convo: Convo, o: { system: string; tools: ToolSpec[]; maxTokens: number }): Promise<StepOut> {
  const msgs = [{ role: "system", content: o.system }, ...convo.messages];
  const res = await fetch(convo.p.base + "/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(20000),
    headers: {
      authorization: `Bearer ${convo.p.key}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: convo.p.model,
      max_tokens: o.maxTokens,
      messages: msgs,
      tools: o.tools.length
        ? o.tools.map((t) => ({
            type: "function",
            function: { name: t.name, description: t.description, parameters: t.input_schema },
          }))
        : undefined,
    }),
  });
  if (!res.ok) throw new Error(`${convo.p.name} ${res.status}: ${(await res.text()).slice(0, 240)}`);
  const data = await res.json();
  const msg = data.choices?.[0]?.message ?? {};
  const finish = data.choices?.[0]?.finish_reason ?? "stop";
  const toolUses: ToolUse[] = (msg.tool_calls || []).map((tc: any) => {
    let input: any = {};
    try {
      input = tc.function?.arguments ? JSON.parse(tc.function.arguments) : {};
    } catch {
      input = {};
    }
    return { id: tc.id, name: tc.function?.name, input };
  });
  if (toolUses.length) convo.messages.push(msg);
  return {
    stop: finish === "length" ? "length" : toolUses.length ? "tool" : "end",
    texts: msg.content ? [msg.content] : [],
    toolUses,
    usage: { input: data.usage?.prompt_tokens ?? 0, output: data.usage?.completion_tokens ?? 0 },
  };
}
