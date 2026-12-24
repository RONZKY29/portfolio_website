"use client";

import Reveal from "./Reveal";

type Study = {
  n: string;
  meta: string;
  title: string;
  desc: string;
  tech: string[];
  href: string;
  grad: string;
  badge: string;
};

const STUDIES: Study[] = [
  {
    n: "01", meta: "Full-Stack & Data Engineer · Agency Analytics · 2026",
    title: "Brandboard",
    desc: "A complete Amazon brand dashboard with freshness rules, role-based client views, SQP branded-search logic, settlements and agent health — the agency back office, automated.",
    tech: ["SP-API", "Ads API", "Role-based views", "SQP", "Settlements"],
    href: "https://ronzky29.github.io/brandboard/",
    grad: "from-indigo-600 to-violet-800", badge: "Live Production ↗",
  },
  {
    n: "02", meta: "CRM Automation Engineer · Speed-to-Lead · 2026",
    title: "FlowOps Command Center",
    desc: "Leads scored, routed and texted in under a minute; SLA breach alarms re-route to the next rep; win-back sequences rescue the 40% that go quiet — with revenue protected counted live.",
    tech: ["Lead scoring", "Round-robin routing", "SLA engine", "Win-back"],
    href: "https://ronzky29.github.io/flowops/",
    grad: "from-orange-600 to-red-800", badge: "Live ↗",
  },
  {
    n: "03", meta: "Automation Engineer · Reporting · 2026",
    title: "ReportForge",
    desc: "Watch a Monday-morning brand report write itself in 15 seconds — pulls, WoW deltas, narrative and insights assembled by pipeline, then emailed, Slacked or downloaded.",
    tech: ["Self-writing reports", "WoW deltas", "Slack/Email delivery"],
    href: "https://ronzky29.github.io/reportforge/",
    grad: "from-emerald-600 to-teal-800", badge: "Live ↗",
  },
  {
    n: "04", meta: "MCP / AI Engineer · Chat-queryable Data · 2026",
    title: "DataDesk",
    desc: "Ask your business anything in plain English and watch the MCP tool calls answer from live data — with a smart cache that makes repeat questions instant and free.",
    tech: ["MCP server", "AI tool calls", "Smart caching"],
    href: "https://ronzky29.github.io/datadesk/",
    grad: "from-violet-600 to-purple-900", badge: "Live ↗",
  },
  {
    n: "05", meta: "E-commerce Ops Engineer · Self-running Store · 2026",
    title: "Basecamp Outfitters",
    desc: "A storefront that runs itself: live KPIs, stock draining with real orders, and purchase orders that fire automatically the moment cover runs low.",
    tech: ["Live inventory", "Auto purchase orders", "KPI dashboard"],
    href: "https://ronzky29.github.io/basecamp-outfitters/",
    grad: "from-green-700 to-lime-900", badge: "Live ↗",
  },
  {
    n: "06", meta: "Data & AI Analyst · Production · Flagship Growth",
    title: "Multi-channel Data Backbone",
    desc: "Direct marketplace & ads API integrations — Amazon, Walmart, TikTok Shop, Shopify, Meta — pulling daily sales, inventory and refunds into dashboards, Sheets and AI tools.",
    tech: ["Python", "SP-API", "GitHub Actions", "MCP", "Google Sheets"],
    href: "https://insights.flagshipgrowth.com",
    grad: "from-blue-700 to-indigo-900", badge: "In production ↗",
  },
];

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">02 / Selected Work</p>
        <h2 className="mb-4 text-4xl font-bold text-navy md:text-5xl">
          Selected <span className="serif-accent">case studies</span>
        </h2>
        <p className="mb-12 max-w-xl text-sm text-muted">
          Every build below is live — click through and use it. Each one is a working
          sample of a system I ship for real businesses.
        </p>
      </Reveal>

      <div className="grid gap-7 md:grid-cols-2">
        {STUDIES.map((s, i) => (
          <Reveal key={s.n} delay={(i % 2) * 0.12}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full overflow-hidden rounded-2xl border border-paper2 bg-surface transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/30"
            >
              {/* preview block */}
              <div className={`relative h-44 bg-gradient-to-br ${s.grad}`}>
                <span className="absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                  {s.n} · {s.meta.split("·")[1]?.trim()}
                </span>
                <span className="serif absolute bottom-4 left-4 text-3xl text-white" style={{ fontStyle: "italic" }}>
                  {s.title}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-black/40 px-3 py-1 font-mono text-[10px] text-white backdrop-blur">
                  {s.badge}
                </span>
                <span className="absolute inset-0 hidden items-center justify-center bg-black/35 opacity-0 transition group-hover:flex group-hover:opacity-100">
                  <span className="rounded-full border border-white/60 px-5 py-2 font-mono text-[11px] uppercase tracking-widest text-white">
                    Inspect live build ↗
                  </span>
                </span>
              </div>
              <div className="p-6">
                <p className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.15em] text-muted">{s.meta}</p>
                <h3 className="serif mb-3 text-2xl text-navy" style={{ fontStyle: "italic" }}>{s.title}</h3>
                <p className="mb-5 text-[13.5px] leading-relaxed text-muted">{s.desc}</p>
                <p className="font-mono text-[11px] text-muted">
                  {s.tech.join("  ·  ")}
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
