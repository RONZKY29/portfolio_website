import { db } from "@/lib/db";
import { AGENTS } from "@/lib/agents";
import { ok, preflight } from "@/lib/api";
import { provider } from "@/lib/llm";

export const runtime = "nodejs";

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  const strip = (r: any) => {
    if (!r) return r;
    const { approve_token, ...rest } = r;
    return rest;
  };
  if (id) {
    const run = await db.get("runs", id);
    return ok(req, { run: strip(run) });
  }
  const runs = (await db.list("runs", 30)).map(strip);
  const memory: Record<string, any[]> = {};
  for (const a of AGENTS) memory[a.id] = await db.memGet(a.id);
  return ok(req, {
    runs,
    memory,
    agents: AGENTS.map((a) => ({ id: a.id, name: a.name, icon: a.icon, mission: a.mission, tools: a.tools, needsApproval: !!a.needsApproval })),
    liveModel: !!provider(),
    provider: provider()?.name ?? null,
  });
}
