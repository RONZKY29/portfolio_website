"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import { DUR, EASE } from "../lib/motion";

const ROWS = [
  {
    n: "01", a: "APIs &", b: "Pipelines",
    chips: "SP-API · REST · GraphQL · GitHub Actions · Python",
    desc: "Direct marketplace and ads integrations with no wrapper libraries — scheduled runners, throttle-aware retries, re-pull windows and failure alerts, landing clean datasets daily.",
    deliver: ["Amazon SP-API / Walmart / Shopify pulls", "Settlement & refund reconciliation", "Google Sheets + dashboard delivery"],
    proof: { label: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com", year: "2026", img: "backbone" },
  },
  {
    n: "02", a: "AI, MCP &", b: "Agents",
    chips: "MCP Servers · Claude / LLM apps · Smart caching",
    desc: "Business data turned into tools AI assistants can call mid-conversation — ask in plain English, get answers from live systems, with caching that makes repeats free.",
    deliver: ["Custom MCP servers over any API", "Chat-queryable analytics", "AI report generation"],
    proof: { label: "DataDesk — ask your business anything", href: "https://ronzky29.github.io/datadesk/", year: "2026", img: "datadesk" },
  },
  {
    n: "03", a: "CRM &", b: "Ops Automation",
    chips: "HubSpot · GoHighLevel · Salesforce · Zapier · Make · n8n",
    desc: "Lead scoring, routing, SLA alarms and win-back sequences — CRMs that work the team instead of the other way around, with every action logged.",
    deliver: ["Speed-to-lead engines", "Cross-tool workflow sync", "Executive ops support systems"],
    proof: { label: "FlowOps — CRM command center", href: "https://ronzky29.github.io/flowops/", year: "2026", img: "flowops" },
  },
  {
    n: "04", a: "Reporting &", b: "Dashboards",
    chips: "Self-writing reports · WoW deltas · Role-based views",
    desc: "Reporting engines that assemble the weekly story of a business without a human touching a spreadsheet — delivered to inbox and Slack on schedule.",
    deliver: ["Automated weekly brand reports", "Client-safe dashboard views", "Stockout cross-referencing"],
    proof: { label: "ReportForge — reports that write themselves", href: "https://ronzky29.github.io/reportforge/", year: "2026", img: "reportforge" },
  },
];

export default function Skills() {
  const [open, setOpen] = useState(0);
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-6 py-20">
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
            <div key={r.n} className="group/row relative">
              {/* §6B — directional light sweep + bottom border illumination on hover/focus */}
              <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
                <span className="absolute inset-y-0 w-1/3 -translate-x-[150%] bg-gradient-to-r from-transparent via-accent/[0.07] to-transparent transition-transform duration-700 ease-out group-hover/row:translate-x-[320%] group-focus-within/row:translate-x-[320%]" />
              </span>
              <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent/40 transition-transform duration-500 ease-out group-hover/row:scale-x-100 group-focus-within/row:scale-x-100" />

              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`expertise-panel-${r.n}`}
                className="relative flex w-full items-center gap-4 py-6 text-left md:flex-wrap"
              >
                <span className="shrink-0 font-mono text-[11px] text-muted">{r.n}</span>
                <span className="min-w-0 flex-1 text-2xl font-semibold text-navy md:text-3xl">
                  {r.a} <span className="serif-accent font-medium">{r.b}</span>
                </span>

                {/* compact evidence thumbnail — fades in on hover/focus, space reserved so nothing shifts */}
                <span aria-hidden className="relative ml-auto hidden h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-paper2 opacity-0 transition-all duration-300 ease-out group-hover/row:opacity-100 group-focus-within/row:opacity-100 lg:block lg:translate-y-1 lg:group-hover/row:translate-y-0 lg:group-focus-within/row:translate-y-0">
                  <Image src={`/screens/${r.proof.img}-1.jpg`} alt="" fill sizes="80px" className="object-cover object-top" />
                </span>

                <span className="hidden font-mono text-[11px] text-muted md:block">{r.chips}</span>
                <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-200 ${isOpen ? "rotate-45 border-navy bg-navy text-bg" : "border-paper2 text-ink group-hover/row:border-accent/50 group-hover/row:text-navy"}`}>
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div id={`expertise-panel-${r.n}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: DUR.accordion, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-8 md:grid-cols-5">
                      <div className="md:col-span-3">
                        <p className="mb-5 max-w-lg text-[14px] leading-relaxed text-muted">{r.desc}</p>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Core deliverables</p>
                        <div className="flex flex-wrap gap-x-8 gap-y-2">
                          {r.deliver.map((d, k) => (
                            <motion.span
                              key={d}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.12 + k * 0.06, duration: 0.3, ease: EASE }}
                              className="text-[13px] text-ink"
                            >
                              — {d}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                      {/* §6D — evidence card with the real build's screenshot */}
                      <a
                        href={r.proof.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 self-start rounded-2xl border border-paper2 bg-surface p-4 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-black/20 md:col-span-2"
                      >
                        <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-paper2">
                          <Image src={`/screens/${r.proof.img}-1.jpg`} alt={`${r.proof.label} — interface`} fill sizes="80px" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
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
