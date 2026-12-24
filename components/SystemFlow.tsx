"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

/* End-to-end automation architecture: the pipeline every build follows.
   Click a stage to expand how it's engineered and which live builds use it. */

type Stage = {
  n: string;
  name: string;
  glyph: string;
  blurb: string;
  detail: string;
  tech: string[];
  builds: { title: string; href: string }[];
};

const STAGES: Stage[] = [
  {
    n: "01", name: "Data Sources", glyph: "⛁",
    blurb: "Amazon · Walmart · TikTok Shop · Shopify · Meta · CRMs",
    detail:
      "Every system starts at the raw truth: marketplace APIs, store backends, ad platforms and CRMs. No exports, no copy-paste — the source systems are wired in directly.",
    tech: ["Amazon SP-API", "Walmart API", "Shopify", "Meta", "HubSpot / GHL"],
    builds: [
      { title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com" },
      { title: "FlowOps", href: "https://ronzky29.github.io/flowops/" },
    ],
  },
  {
    n: "02", name: "API Integrations", glyph: "⇄",
    blurb: "Raw REST clients · OAuth/LWA refresh · throttle-aware retries",
    detail:
      "Wrapper-free API clients with automatic token refresh, rate-limit backoff and day-window batching — built to survive flaky endpoints and run unattended.",
    tech: ["Python", "REST", "OAuth 2.0 / LWA", "Retry & backoff"],
    builds: [
      { title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com" },
    ],
  },
  {
    n: "03", name: "Processing", glyph: "⚙",
    blurb: "Normalize · validate · dedupe · reconcile",
    detail:
      "Raw payloads become clean, typed records: currency and date normalization, duplicate-report reconciliation, and validation gates that quarantine bad data instead of publishing it.",
    tech: ["Python", "Typed schemas", "Data checks"],
    builds: [
      { title: "Brandboard", href: "https://ronzky29.github.io/brandboard/" },
      { title: "ReportForge", href: "https://ronzky29.github.io/reportforge/" },
    ],
  },
  {
    n: "04", name: "Central Storage", glyph: "▣",
    blurb: "Postgres marts · idempotent upserts · history kept",
    detail:
      "One queryable home per business: reporting marts with idempotent upserts, so re-runs never duplicate and history never disappears. The single source every surface reads from.",
    tech: ["PostgreSQL", "Upsert pipelines", "File lake"],
    builds: [
      { title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com" },
    ],
  },
  {
    n: "05", name: "AI & Automation", glyph: "✳",
    blurb: "MCP servers · agents · scheduled jobs",
    detail:
      "The data becomes conversational and self-acting: MCP servers expose it to AI assistants as tools, scheduled agents write the reports, and automations fire on the numbers.",
    tech: ["MCP", "Claude / LLM apps", "GitHub Actions cron"],
    builds: [
      { title: "DataDesk", href: "https://ronzky29.github.io/datadesk/" },
      { title: "ReportForge", href: "https://ronzky29.github.io/reportforge/" },
    ],
  },
  {
    n: "06", name: "Insights & Delivery", glyph: "◳",
    blurb: "Dashboards · weekly reports · chat answers · Sheets",
    detail:
      "Where the business actually lives: dashboards, Sheets that update themselves, weekly reports that write themselves, and plain-English answers in chat. Decisions, not CSVs.",
    tech: ["Next.js dashboards", "Google Sheets API", "Email / Slack"],
    builds: [
      { title: "Brandboard", href: "https://ronzky29.github.io/brandboard/" },
      { title: "Basecamp Outfitters", href: "https://ronzky29.github.io/basecamp-outfitters/" },
    ],
  },
];

export default function SystemFlow() {
  const [open, setOpen] = useState(0);
  const s = STAGES[open];
  return (
    <section id="architecture" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">05 / System Architecture</p>
        <h2 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          One pipeline, <span className="serif-accent">end to end</span>
        </h2>
        <p className="mb-12 max-w-2xl text-[14.5px] leading-relaxed text-muted">
          Every build follows the same architecture — from raw source APIs to the
          dashboards and AI answers a business runs on. Tap a stage to see how it&apos;s
          engineered and which live builds use it.
        </p>
      </Reveal>

      {/* flow strip */}
      <div className="mb-10 grid grid-cols-2 gap-y-6 md:grid-cols-6 md:gap-y-0">
        {STAGES.map((st, i) => (
          <div key={st.n} className="relative flex flex-col items-stretch">
            <motion.button
              onClick={() => setOpen(i)}
              aria-expanded={open === i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative z-10 mx-1.5 flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
                open === i
                  ? "border-navy bg-navy text-bg shadow-lg"
                  : "border-paper2 bg-surface hover:-translate-y-0.5 hover:border-muted"
              }`}
            >
              <span className={`text-xl ${open === i ? "" : "text-navy"}`}>{st.glyph}</span>
              <span className="text-[12px] font-semibold leading-tight">{st.name}</span>
              <span className={`font-mono text-[9px] uppercase tracking-wider ${open === i ? "opacity-70" : "text-muted"}`}>
                {st.n}
              </span>
            </motion.button>
            {i < STAGES.length - 1 && (
              <span className="flow-dash absolute left-[55%] right-[-45%] top-1/2 z-0 hidden h-[2px] md:block" aria-hidden />
            )}
          </div>
        ))}
      </div>

      {/* detail panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={open}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="grid gap-8 rounded-2xl border border-paper2 bg-surface p-8 md:grid-cols-5"
        >
          <div className="md:col-span-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              Stage {s.n} · {s.blurb}
            </p>
            <h3 className="serif mb-4 text-3xl italic text-navy">{s.name}</h3>
            <p className="text-[14px] leading-relaxed text-muted">{s.detail}</p>
          </div>
          <div className="md:col-span-2">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Engineered with</p>
            <div className="mb-5 flex flex-wrap gap-2">
              {s.tech.map((t) => (
                <span key={t} className="rounded-full border border-paper2 px-3 py-1 font-mono text-[10.5px] text-muted">
                  {t}
                </span>
              ))}
            </div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Live in</p>
            <div className="space-y-2">
              {s.builds.map((b) => (
                <a
                  key={b.title}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-paper2 px-4 py-2.5 text-[13px] text-ink transition hover:border-muted"
                >
                  <span className="serif italic">{b.title}</span>
                  <span className="text-muted transition group-hover:translate-x-0.5 group-hover:text-navy">↗</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
