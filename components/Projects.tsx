"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

type Study = {
  n: string;
  meta: string;
  title: string;
  desc: string;
  tech: string[];
  href: string;
  grad: string;
  badge: string;
  challenge: string;
  solution: string;
  screens: string[];
};

const STUDIES: Study[] = [
  {
    n: "01", meta: "Full-Stack & Data Engineer · Agency Analytics · 2026",
    title: "Brandboard",
    desc: "A complete Amazon brand dashboard with freshness rules, role-based client views, SQP branded-search logic, settlements and agent health — the agency back office, automated.",
    tech: ["SP-API", "Ads API", "Role-based views", "SQP", "Settlements"],
    href: "https://ronzky29.github.io/brandboard/",
    grad: "from-indigo-600 to-violet-800", badge: "Live Production ↗",
    challenge: "Agencies juggle five dashboards per brand, numbers restate for 48 hours, and clients see internal chaos.",
    solution: "One dashboard with freshness rules (no partial days, not-final flags), role-based client views, SQP branded-search logic and settlement reconciliation.",
    screens: ["Overview · Today strip & KPI tiles", "Products · searchable per-ASIN table", "Agents · status & health"],
  },
  {
    n: "02", meta: "CRM Automation Engineer · Speed-to-Lead · 2026",
    title: "FlowOps Command Center",
    desc: "Leads scored, routed and texted in under a minute; SLA breach alarms re-route to the next rep; win-back sequences rescue the 40% that go quiet — with revenue protected counted live.",
    tech: ["Lead scoring", "Round-robin routing", "SLA engine", "Win-back"],
    href: "https://ronzky29.github.io/flowops/",
    grad: "from-orange-600 to-red-800", badge: "Live ↗",
    challenge: "78% of customers buy from whoever answers first — the average business takes 47 minutes.",
    solution: "Leads scored on arrival, routed round-robin (hot → senior), first SMS in ~40 seconds, SLA breach re-routing and automated win-backs, with revenue protected counted live.",
    screens: ["Live lead inbox · scoring", "Routing board · reps & load", "ROI strip · revenue protected"],
  },
  {
    n: "03", meta: "Automation Engineer · Reporting · 2026",
    title: "ReportForge",
    desc: "Watch a Monday-morning brand report write itself in 15 seconds — pulls, WoW deltas, narrative and insights assembled by pipeline, then emailed, Slacked or downloaded.",
    tech: ["Self-writing reports", "WoW deltas", "Slack/Email delivery"],
    href: "https://ronzky29.github.io/reportforge/",
    grad: "from-emerald-600 to-teal-800", badge: "Live ↗",
    challenge: "An analyst loses half a day every week assembling the same report by hand.",
    solution: "A pipeline pulls the data, computes WoW deltas, writes the narrative and insights, and delivers by email or Slack — 8.4 seconds instead of 3.5 hours.",
    screens: ["Build pipeline · steps ticking", "The report · writing itself", "Deliver · email, Slack, download"],
  },
  {
    n: "04", meta: "MCP / AI Engineer · Chat-queryable Data · 2026",
    title: "DataDesk",
    desc: "Ask your business anything in plain English and watch the MCP tool calls answer from live data — with a smart cache that makes repeat questions instant and free.",
    tech: ["MCP server", "AI tool calls", "Smart caching"],
    href: "https://ronzky29.github.io/datadesk/",
    grad: "from-violet-600 to-purple-900", badge: "Live ↗",
    challenge: "Answering 'how did we do last week?' means opening three dashboards and exporting a CSV.",
    solution: "An MCP server exposes live business data as AI-callable tools — ask in plain English, watch the tool calls run, and repeat questions hit a smart cache for free.",
    screens: ["Chat · visible MCP tool calls", "Cache hits · $0 and 0ms", "Session stats · cost avoided"],
  },
  {
    n: "05", meta: "E-commerce Ops Engineer · Self-running Store · 2026",
    title: "Basecamp Outfitters",
    desc: "A storefront that runs itself: live KPIs, stock draining with real orders, and purchase orders that fire automatically the moment cover runs low.",
    tech: ["Live inventory", "Auto purchase orders", "KPI dashboard"],
    href: "https://ronzky29.github.io/basecamp-outfitters/",
    grad: "from-green-700 to-lime-900", badge: "Live ↗",
    challenge: "Stockouts are found after they happen — when revenue is already gone.",
    solution: "Inventory drains with real orders, cover is computed from live velocity, and purchase orders fire themselves before the stockout — visible on a live KPI dashboard.",
    screens: ["Storefront · live stock badges", "Auto-PO · restock pipeline", "KPIs · revenue & cover"],
  },
  {
    n: "06", meta: "Data & AI Analyst · Production · Flagship Growth",
    title: "Multi-channel Data Backbone",
    desc: "Direct marketplace & ads API integrations — Amazon, Walmart, TikTok Shop, Shopify, Meta — pulling daily sales, inventory and refunds into dashboards, Sheets and AI tools.",
    tech: ["Python", "SP-API", "GitHub Actions", "MCP", "Google Sheets"],
    href: "https://insights.flagshipgrowth.com",
    grad: "from-blue-700 to-indigo-900", badge: "In production ↗",
    challenge: "Multiple brands across five channels, each with its own lagging, throttled, restating API.",
    solution: "Direct integrations (no wrappers) on scheduled runners with retries, re-pull windows and alerting — clean datasets landing in dashboards, Sheets and AI tools daily.",
    screens: ["Pipelines · daily scheduled pulls", "Sheets & dashboards · delivery", "MCP tools · chat answers"],
  },
];

function CaseModal({ s, onClose }: { s: Study; onClose: () => void }) {
  const [slide, setSlide] = useState(0);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#101014] p-8 shadow-2xl shadow-black/60"
      >
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">{s.n} · {s.meta}</p>
        <h3 className="serif mb-1 mt-2 text-4xl italic text-white">{s.title}</h3>
        <p className="mb-5 text-[13px] text-white/50">{s.desc}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          <a href={s.href} target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-white px-4 py-1.5 text-[12.5px] font-semibold text-black transition hover:opacity-85">
            ⧉ Open Live Build ↗
          </a>
          <span className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11px] text-white/50">{s.badge}</span>
          <button onClick={onClose} className="ml-auto rounded-full border border-white/15 px-4 py-1.5 text-[12.5px] text-white/60 hover:text-white">✕ Close</button>
        </div>

        {/* screens carousel */}
        <div className={`relative flex h-52 items-end overflow-hidden rounded-xl bg-gradient-to-br ${s.grad} p-5`}>
          <button onClick={() => setSlide((slide + s.screens.length - 1) % s.screens.length)}
            className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white">‹</button>
          <button onClick={() => setSlide((slide + 1) % s.screens.length)}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white">›</button>
          <motion.p key={slide} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="serif text-2xl italic text-white">
            {s.screens[slide]}
          </motion.p>
          <span className="absolute right-4 top-3 font-mono text-[10px] text-white/70">{slide + 1} / {s.screens.length}</span>
        </div>
        <div className="mt-3 flex gap-2">
          {s.screens.map((sc, i) => (
            <button key={sc} onClick={() => setSlide(i)}
              className={`h-1.5 flex-1 rounded-full transition ${i === slide ? "bg-white" : "bg-white/20"}`} aria-label={sc} />
          ))}
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-white/40">The challenge</p>
            <p className="text-[13.5px] leading-relaxed text-white/70">{s.challenge}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-white/40">The solution</p>
            <p className="text-[13.5px] leading-relaxed text-white/70">{s.solution}</p>
          </div>
        </div>
        <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-white/40">{s.tech.join("  ·  ")}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [openStudy, setOpenStudy] = useState<Study | null>(null);
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">02 / Selected Work</p>
        <h2 className="mb-4 text-4xl font-bold text-navy md:text-5xl">
          <TextReveal>Selected</TextReveal> <span className="serif-accent">case studies</span>
        </h2>
        <p className="mb-12 max-w-xl text-sm text-muted">
          Every build below is live — click through and use it. Each one is a working
          sample of a system I ship for real businesses.
        </p>
      </Reveal>

      <div className="grid gap-7 md:grid-cols-2">
        {STUDIES.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30, filter: "brightness(0.45)" }}
            whileInView={{ opacity: 1, y: 0, filter: "brightness(1)" }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ delay: (i % 2) * 0.15, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <button
              onClick={() => setOpenStudy(s)}
              className="group block h-full w-full overflow-hidden rounded-2xl border border-paper2 bg-surface text-left transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/30"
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
                    ⌕ Inspect case study &amp; code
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
            </button>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {openStudy && <CaseModal s={openStudy} onClose={() => setOpenStudy(null)} />}
      </AnimatePresence>
    </section>
  );
}
