import { db, logEvent } from "@/lib/db";
import { clean, ok, preflight, rateLimit } from "@/lib/api";

export const runtime = "nodejs";

export function OPTIONS(req: Request) {
  return preflight(req);
}

export async function GET(req: Request) {
  const leads = await db.list("leads", 25);
  return ok(req, { leads });
}

export async function POST(req: Request) {
  const limited = rateLimit(req, "leads", 30);
  if (limited) return ok(req, { error: limited }, 429);
  let body: any = {};
  try {
    body = await req.json();
  } catch {}
  const lead = {
    id: "lead_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    data: {
      name: clean(body.name || "Anonymous", 60),
      service: clean(body.service, 80),
      score: Math.min(99, Math.max(0, +body.score || 0)),
      source: clean(body.source || "flowops-demo", 40),
    },
  };
  await db.insert("leads", lead);
  await logEvent("flowops", "lead_captured", lead.data);
  return ok(req, { lead });
}
