"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

const ROWS = [
  {
    n: "01", a: "APIs &", b: "Pipelines",
    chips: "SP-API · REST · GraphQL · GitHub Actions · Python",
    desc: "Direct marketplace and ads integrations with no wrapper libraries — scheduled runners, throttle-aware retries, re-pull windows and failure alerts, landing clean datasets daily.",
    deliver: ["Amazon SP-API / Walmart / Shopify pulls", "Settlement & refund reconciliation", "Google Sheets + dashboard delivery"],
    proof: { label: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com", year: "2026" },
  },
  {
    n: "02", a: "AI, MCP &", b: "Agents",
    chips: "MCP Servers · Claude / LLM apps · Smart caching",
    desc: "Business data turned into tools AI assistants can call mid-conversation — ask in plain English, get answers from live systems, with caching that makes repeats free.",
    deliver: ["Custom MCP servers over any API", "Chat-queryable analytics", "AI report generation"],
    proof: { label: "DataDesk — ask your business anything", href: "https://ronzky29.github.io/datadesk/", year: "2026" },
  },
  {
    n: "03", a: "CRM &", b: "Ops Automation",
    chips: "HubSpot · GoHighLevel · Salesforce · Zapier · Make · n8n",
    desc: "Lead scoring, routing, SLA alarms and win-back sequences — CRMs that work the team instead of the other way around, with every action logged.",
    deliver: ["Speed-to-lead engines", "Cross-tool workflow sync", "Executive ops support systems"],
    proof: { label: "FlowOps — CRM command center", href: "https://ronzky29.github.io/flowops/", year: "2026" },
  },
  {
    n: "04", a: "Reporting &", b: "Dashboards",
    chips: "Self-writing reports · WoW deltas · Role-based views",
    desc: "Reporting engines that assemble the weekly story of a business without a human touching a spreadsheet — delivered to inbox and Slack on schedule.",
    deliver: ["Automated weekly brand reports", "Client-safe dashboard views", "Stockout cross-referencing"],
    proof: { label: "ReportForge — reports that write themselves", href: "https://ronzky29.github.io/reportforge/", year: "2026" },
  },
];

export default function Skills() {
  const [open, setOpen] = useState(0);
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">03 / Expertise &amp; Stack</p>
            <h2 className="text-4xl font-bold text-navy md:text-5xl">
              <TextReveal>How I bring systems to</TextReveal> <span className="serif-accent">life</span>
            </h2>
          </div>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type: "Automation Audit" } }))}
            className="rounded-full border border-paper2 bg-surface px-5 py-2.5 text-sm text-ink transition hover:border-muted"
          >
            Get a free audit ↗
          </button>
        </div>
      </Reveal>

      <div className="divide-y divide-paper2 border-y border-paper2">
        {ROWS.map((r, i) => {
          const isOpen = open === i;
          return (
            <div key={r.n}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`expertise-panel-${r.n}`}
                className={`flex w-full flex-wrap items-center gap-4 py-6 text-left ${isOpen ? "row-sweep" : ""}`}
              >
                <span className="font-mono text-[11px] text-muted">{r.n}</span>
                <span className="text-2xl font-semibold text-navy md:text-3xl">
                  {r.a} <span className="serif-accent font-medium">{r.b}</span>
                </span>
                <span className="ml-auto hidden font-mono text-[11px] text-muted md:block">{r.chips}</span>
                <span aria-hidden className={`flex h-9 w-9 items-center justify-center rounded-full border border-paper2 text-lg text-ink transition ${isOpen ? "rotate-45 bg-navy text-bg" : ""}`}>
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div id={`expertise-panel-${r.n}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-8 md:grid-cols-5">
                      <div className="md:col-span-3">
                        <p className="mb-5 max-w-lg text-[14px] leading-relaxed text-muted">{r.desc}</p>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Core deliverables</p>
                        <div className="flex flex-wrap gap-x-8 gap-y-2">
                          {r.deliver.map((d) => (
                            <span key={d} className="text-[13px] text-ink">— {d}</span>
                          ))}
                        </div>
                      </div>
                      <a
                        href={r.proof.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 self-start rounded-2xl border border-paper2 bg-surface p-4 transition hover:border-muted md:col-span-2"
                      >
                        <span className="flex h-14 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-[#26262e] to-[#0d0d12] font-mono text-[9px] uppercase tracking-widest text-white/60">
                          Proof
                        </span>
                        <span>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Featured proof · {r.proof.year}</span>
                          <span className="serif block text-[17px] italic text-navy">{r.proof.label}</span>
                          <span className="font-mono text-[10.5px] text-muted group-hover:text-navy">Inspect live ↗</span>
                        </span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
