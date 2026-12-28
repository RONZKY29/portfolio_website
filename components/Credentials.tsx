"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon, { type IconName } from "./Icon";
import Reveal from "./Reveal";
import RepoProof from "./RepoProof";

const CATS = ["All", "Data & Pipelines", "AI & MCP", "CRM & Ops"] as const;

const CREDS = [
  { n: "01", cat: "Data & Pipelines", org: "Flagship Growth", title: "Production SP-API Pipelines", desc: "Daily multi-brand sales, inventory & refunds — running in production since 2026.", href: "https://insights.flagshipgrowth.com" },
  { n: "02", cat: "AI & MCP", org: "Open build", title: "MCP Server Engineering", desc: "Live business data exposed as AI-callable tools, demonstrated in DataDesk.", href: "https://ronzky29.github.io/datadesk/" },
  { n: "03", cat: "Data & Pipelines", org: "Open build", title: "Dashboard Architecture", desc: "Freshness rules, role-based views and data checks — the Brandboard spec, implemented.", href: "https://ronzky29.github.io/brandboard/" },
  { n: "04", cat: "CRM & Ops", org: "Open build", title: "CRM Automation Systems", desc: "Scoring, routing, SLA and win-back engines — FlowOps, live and interactive.", href: "https://ronzky29.github.io/flowops/" },
  { n: "05", cat: "Data & Pipelines", org: "Open build", title: "Automated Reporting", desc: "Reports that write themselves in seconds — ReportForge, watch it run.", href: "https://ronzky29.github.io/reportforge/" },
  { n: "06", cat: "AI & MCP", org: "GitHub", title: "Public Source", desc: "Every demo in this portfolio ships with its code public on GitHub.", href: "https://github.com/RONZKY29" },
];

export default function Credentials() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [field, setField] = useState<number | null>(null);
  const shown = CREDS.filter((c: any) => cat === "All" || c.cat === cat);
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 pb-28 pt-4">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Credentials &amp; proof</p>
        <h2 className="mb-6 text-2xl font-bold text-navy md:text-3xl">
          Verified <span className="serif-accent">work</span> &amp; trust
        </h2>
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] transition ${cat === c ? "bg-navy font-semibold text-bg" : "border border-paper2 text-muted hover:text-ink"}`}
            >
              {c}{c === "All" ? ` ${CREDS.length}` : ""}
            </button>
          ))}
          <span className="ml-auto font-mono text-[11px] text-muted">
            {String(shown.length).padStart(2, "0")} / {CREDS.length} shown
          </span>
        </div>
      </Reveal>
      {/* the 20+ accounted for, honestly: confidential work stays confidential */}
      <Reveal>
        <div className="mb-10 rounded-2xl border border-paper2 bg-surface p-6 md:p-7">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">Where the 20+ businesses live</p>
            <p className="font-mono text-[10.5px] text-muted">client work is confidential — stated plainly, never shown</p>
          </div>
          <motion.div
            className="grid items-start gap-3 md:grid-cols-2"
            initial="hide"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          >
            {([
              { icon: "cart", f: "E-commerce & marketplaces", d: "15+ brands — daily sales, ads & inventory pipelines via an agency engagement", tag: "names under NDA", img: "conf-brands",
                how: "Every morning, raw sales, ads, inventory and refund data is pulled straight from each marketplace's API — no exports — reconciled into one model, then delivered where each team already works." },
              { icon: "shield", f: "Healthcare & care services", d: "the executive back office: trackers, registrations, client coordination", tag: "anonymized", img: "conf-care",
                how: "Applications and registrations land in trackers that keep themselves current; templated workflows handle routine follow-ups; leadership reads one digest instead of a pile of threads." },
              { icon: "briefcase", f: "Consulting firms", d: "engagement workflows, client-delivery coordination and SOPs", tag: "anonymized", img: "conf-consult",
                flow: ["Engagement intake", "Delivery checklists", "Client follow-ups", "Leadership digest"],
                how: "Each engagement runs on a documented rhythm — intake, delivery checklists, follow-ups and a weekly digest — so nothing depends on one person's memory." },
              { icon: "clock", f: "Financial & investment ops", d: "operational monitoring and automated cross-chain reporting", tag: "anonymized · operations only", img: "conf-invest",
                how: "Monitors watch transactions across chains around the clock, flag anything that crosses a threshold, and compile the recurring report that used to be assembled by hand." },
              { icon: "zap", f: "Trading & Web3 systems", d: "automated trading bots and tooling across stocks, crypto and forex", tag: "anonymized · tooling only, no advice, no performance claims", img: "conf-trading",
                flow: ["Market data feeds", "Strategy rules", "Order execution", "Risk limits & logs"],
                how: "Bots ingest market data, apply the owner's strategy rules, execute with hard risk limits, and log every action for review. Built as tooling — strategies and outcomes belong to the client, and nothing here is financial advice." },
              { icon: "home", f: "Real estate", d: "lead intake, follow-up and listing coordination workflows", tag: "anonymized", img: "conf-realestate",
                flow: ["Lead intake", "Follow-up sequences", "Listing coordination", "Status reporting"],
                how: "Inquiries land in one intake, follow-up sequences keep every lead warm, and listing status stays visible without anyone chasing updates." },
              { icon: "scale", f: "Law & professional services", d: "client intake, document tracking and deadline workflows", tag: "anonymized", img: "conf-law",
                flow: ["Client intake", "Document checklist", "Deadline tracking", "Matter status"],
                how: "Intake is structured, required documents are tracked to a checklist, and deadline workflows escalate before anything slips — matter status readable at a glance." },
              { icon: "mail", f: "Customer experience & sales", d: "pipeline and service workflows at scale", tag: "anonymized", img: "conf-cx",
                how: "Work lands in a queue, routing rules assign the right owner, SLA timers escalate before a promise breaks, and lapsed contacts enter win-back automatically." },
              { icon: "refresh", f: "BPO & outsourced operations", d: "service and order workflows at volume", tag: "anonymized", img: "conf-bpo",
                flow: ["Order & service queue", "Process scripts", "Quality checkpoints", "Shift reporting"],
                how: "High-volume service work runs on structured queues, scripted processes and quality checkpoints — consistency at a scale where memory fails." },
              { icon: "play", f: "Agencies — Flagship Growth", d: "the production data backbone featured on this page", tag: "named, as stated in Trust", img: "backbone-1",
                how: "The one you can inspect in full — the featured case study above, with a sanitized architecture view and live health checks on this page." },
            ] as { icon: IconName; f: string; d: string; tag: string; img?: string; flow?: string[]; how: string; span?: boolean }[]).map((e, i) => (
              <motion.div
                key={e.f}
                variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] } } }}
                className={`min-w-0 ${e.span ? "md:col-span-2" : ""}`}
              >
                <div className={`group rounded-xl border bg-bg transition-colors duration-300 ${field === i ? "border-accent/50" : "border-paper2 hover:border-muted"}`}>
                  <button
                    onClick={() => setField(field === i ? null : i)}
                    aria-expanded={field === i}
                    className="flex w-full items-start gap-3 px-4 py-3 text-left"
                  >
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${field === i ? "bg-accent/15 text-accent" : "bg-blue-tint text-muted group-hover:text-accent"}`}>
                      <Icon name={e.icon} size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-semibold text-ink">{e.f}</span>
                      <span className="block text-[12.5px] leading-snug text-muted">{e.d}</span>
                      <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-wider text-muted/80">{e.tag}</span>
                    </span>
                    <motion.span aria-hidden animate={{ rotate: field === i ? 45 : 0 }} transition={{ duration: 0.25 }} className="mt-1 font-mono text-[12px] text-muted">
                      ＋
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {field === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-paper2 px-4 py-3.5">
                          {e.img && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.985 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.4, delay: 0.1 }}
                              className={`relative mb-3 block overflow-hidden rounded-lg border border-paper2 ${e.span ? "h-56 md:h-72" : "h-44 md:h-52"}`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={`/screens/${e.img}.jpg`} alt={`Recreated preview — ${e.f}`} loading="lazy" className="h-full w-full object-cover object-top" />
                            </motion.span>
                          )}
                          {e.flow && (
                            <div className="mb-3 flex flex-wrap items-center gap-1.5">
                              {e.flow.map((st, k) => (
                                <motion.span key={st} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.07 }} className="flex items-center gap-1.5">
                                  <span className="whitespace-nowrap rounded-full border border-accent/30 bg-accent/5 px-2.5 py-1 font-mono text-[9.5px] text-ink/80">{st}</span>
                                  {k < (e.flow?.length ?? 0) - 1 && <span aria-hidden className="text-accent/60">→</span>}
                                </motion.span>
                              ))}
                            </div>
                          )}
                          <p className="text-[12.5px] leading-relaxed text-muted">{e.how}</p>
                          <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
                            recreated workflow preview · the real system stays confidential
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <p className="mt-4 border-t border-paper2 pt-3 font-mono text-[10.5px] text-muted">
            15+ brands across nine industries + the named engagement ≈ the 20+ automated on the hero · what CAN be shown is below, code and all
          </p>
        </div>
        <p className="mb-6 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">The proof I can make public — open builds, source included</p>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c: any, i: number) => (
          <motion.div key={c.n} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i % 3) * 0.06 }}>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-paper2 bg-surface p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/25"
            >
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                {c.n} · {c.org}
              </p>
              <h3 className="serif mb-2 text-xl italic text-navy">{c.title}</h3>
              <p className="flex-1 text-[13px] leading-relaxed text-muted">{c.desc}</p>
              <p className="mt-6 flex items-center justify-between border-t border-paper2 pt-4 font-mono text-[10.5px] uppercase tracking-widest text-muted">
                <span>{c.cat}</span>
                <span className="transition group-hover:translate-x-1 group-hover:text-navy">Inspect ↗</span>
              </p>
            </a>
          </motion.div>
        ))}
      </div>
      <RepoProof />
    </section>
  );
}
