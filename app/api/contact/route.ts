import { NextResponse } from "next/server";
import { db, logEvent } from "@/lib/db";
import { SITE_HOST } from "@/lib/site";

export const runtime = "nodejs";

/* Per-instance rate limiting: light protection against bursts, not a
   guarantee across serverless instances. Honeypot catches dumb bots. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const esc = (v: unknown) =>
  String(v ?? "")
    .slice(0, 2000)
    .replace(/[<>&]/g, (c) => (({ "<": "&lt;", ">": "&gt;", "&": "&amp;" } as Record<string, string>)[c]!));

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const { name, email, company, type, timeline, budget, brief, website } = body ?? {};

  // Honeypot: real users never see this field; pretend success for bots.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const emailOk = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!String(name ?? "").trim() || !emailOk || String(brief ?? "").trim().length < 10) {
    return NextResponse.json(
      { error: "Please fill your name, a valid email, and a brief of at least 10 characters." },
      { status: 400 }
    );
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return NextResponse.json(
      { error: "Too many inquiries from this network — try again later or email me directly." },
      { status: 429 }
    );
  }
  recent.push(now);
  hits.set(ip, recent);

  // persistent record + rules-based categorization (always, even before email is configured)
  const txt = `${type} ${brief}`.toLowerCase();
  const category = /mcp|\bai\b|agent|llm|claude|gpt/.test(txt) ? "ai-systems"
    : /crm|lead|outreach|sales|hubspot|gohighlevel/.test(txt) ? "crm-automation"
    : /report|dashboard|analytic|kpi|sheet/.test(txt) ? "reporting"
    : /assistant|executive|calendar|inbox|sop/.test(txt) ? "executive-support"
    : "business-automation";
  try {
    await db.insert("inquiries", {
      id: "inq_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      data: { name: String(name).slice(0, 60), email: String(email).slice(0, 120), company: String(company ?? "").slice(0, 80), type, timeline, budget, brief: String(brief).slice(0, 1200) },
      category,
    });
    await logEvent("contact", "inquiry_received", { category, type });
  } catch {}

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ configured: false, stored: true, category, error: "Email service not configured yet." }, { status: 503 });
  }

  const row = (k: string, v: unknown) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:.08em;vertical-align:top">${k}</td><td style="padding:6px 0;color:#171717;font-size:14px">${esc(v)}</td></tr>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio Inquiry <onboarding@resend.dev>",
      to: ["ronricmanguiat29@gmail.com"],
      reply_to: email,
      subject: `Portfolio inquiry — ${esc(type)} — ${esc(name)}`,
      html: `<div style="font-family:-apple-system,Helvetica,Arial,sans-serif;max-width:560px">
        <h2 style="font-size:18px;color:#171717;margin:0 0 4px">New portfolio inquiry</h2>
        <p style="color:#888;font-size:12px;margin:0 0 18px">via ${SITE_HOST}</p>
        <table style="border-collapse:collapse">
          ${row("Name", name)}
          ${row("Email", email)}
          ${row("Company", company || "—")}
          ${row("Project type", type)}
          ${row("Timeline", timeline)}
          ${row("Budget", budget)}
        </table>
        <p style="color:#888;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin:18px 0 6px">Brief</p>
        <p style="color:#171717;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(brief)}</p>
      </div>`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("resend error", res.status, detail.slice(0, 300));
    return NextResponse.json({ error: "Could not send right now — email me directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, category });
}
