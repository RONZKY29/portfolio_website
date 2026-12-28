"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon, { type IconName } from "./Icon";
import Reveal from "./Reveal";
import RepoProof from "./RepoProof";

const CATS = ["All", "Data & Pipelines", "AI & MCP", "CRM & Ops"] as const;

const FIELDS: { icon: IconName; f: string; d: string; tag: string; img: string; flow: string[]; how: string }[] = [
  { icon: "cart", f: "E-commerce & marketplaces", d: "15+ brands — daily sales, ads & inventory pipelines via an agency engagement", tag: "names under NDA", img: "conf-brands",
    flow: ["Marketplace APIs", "Cloud scheduler", "Normalize & reconcile", "Dashboards · Sheets · Slack"],
    how: "Every morning, raw sales, ads, inventory and refund data is pulled straight from each marketplace's API — no exports — reconciled into one model, then delivered where each team already works." },
  { icon: "shield", f: "Healthcare & care services", d: "the executive back office: trackers, registrations, client coordination", tag: "anonymized", img: "conf-care",
    flow: ["Client intake", "Self-updating trackers", "Templated follow-ups", "Executive digest"],
    how: "Applications and registrations land in trackers that keep themselves current; templated workflows handle routine follow-ups; leadership reads one digest instead of a pile of threads." },
  { icon: "briefcase", f: "Consulting firms", d: "engagement workflows, client-delivery coordination and SOPs", tag: "anonymized", img: "conf-consult",
    flow: ["Engagement intake", "Delivery checklists", "Client follow-ups", "Leadership digest"],
    how: "Each engagement runs on a documented rhythm — intake, delivery checklists, follow-ups and a weekly digest — so nothing depends on one person's memory." },
  { icon: "clock", f: "Financial & investment ops", d: "operational monitoring and automated cross-chain reporting", tag: "anonymized · operations only", img: "conf-invest",
    flow: ["Wallets & chains", "Automated monitors", "Threshold alerts", "Cross-chain report"],
    how: "Monitors watch transactions across chains around the clock, flag anything that crosses a threshold, and compile the recurring report that used to be assembled by hand." },
  { icon: "zap", f: "Trading & Web3 systems", d: "automated trading bots and tooling across stocks, crypto and forex", tag: "tooling only · no advice, no performance claims", img: "conf-trading",
    flow: ["Market data feeds", "Strategy rules", "Guarded execution", "Risk limits & logs"],
    how: "Bots ingest market data, apply the owner's strategy rules, execute with hard risk limits, and log every action for review. Strategies and outcomes belong to the client; nothing here is financial advice." },
  { icon: "home", f: "Real estate", d: "lead intake, follow-up and listing coordination workflows", tag: "anonymized", img: "conf-realestate",
    flow: ["Lead intake", "Follow-up sequences", "Listing coordination", "Status reporting"],
    how: "Inquiries land in one intake, follow-up sequences keep every lead warm, and listing status stays visible without anyone chasing updates." },
  { icon: "scale", f: "Law & professional services", d: "client intake, document tracking and deadline workflows", tag: "anonymized", img: "conf-law",
    flow: ["Client intake", "Document checklist", "Deadline guard", "Matter status"],
    how: "Intake is structured, required documents are tracked to a checklist, and deadline workflows escalate before anything slips — matter status readable at a glance." },
  { icon: "mail", f: "Customer experience & sales", d: "pipeline and service workflows at scale", tag: "anonymized", img: "conf-cx",
    flow: ["Lead & ticket queue", "Routing rules", "SLA timers", "Win-back sequences"],
    how: "Work lands in a queue, routing rules assign the right owner, SLA timers escalate before a promise breaks, and lapsed contacts enter win-back automatically." },
  { icon: "refresh", f: "BPO & outsourced operations", d: "service and order workflows at volume", tag: "anonymized", img: "conf-bpo",
    flow: ["Order & service queue", "Process scripts", "Quality checkpoints", "Shift reporting"],
    how: "High-volume service work runs on structured queues, scripted processes and quality checkpoints — consistency at a scale where memory fails." },
  { icon: "play", f: "Agencies — Flagship Growth", d: "the production data backbone featured on this page", tag: "named, as stated in Trust", img: "backbone-1",
    flow: ["5 sales channels", "Daily pipelines", "Postgres marts", "Reports · dashboards · MCP"],
    how: "The one you can inspect in full — the featured case study above, with a sanitized architecture view and live health checks on this page." },
];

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
  const [ind, setInd] = useState(0);
  useEffect(() => {
    FIELDS.forEach((f) => { const i = new window.Image(); i.src = `/screens/${f.img}.jpg`; });
  }, []);
  const shown = CREDS.filter((c: any) => cat === "All" || c.cat === cat);
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 pb-28 pt-4">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Credentials &amp; proof</p>
        <h2 className="mb-6 text-2xl font-bold text-navy md:text-3xl">
          Verified <span className="serif-accent">work</span> &amp; trust
        </h2>
      </Reveal>
      {/* cross-industry experience explorer: stable rail + dedicated showcase panel */}
      <Reveal>
        <div className="mb-8">
          <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">Cross-industry experience · client work confidential, stated plainly</p>
          <h3 className="mb-2 text-xl font-bold text-navy md:text-2xl">
            Cross-industry experience. <span className="serif-accent">Real operational impact.</span>
          </h3>
          <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted">
            Select an industry to explore how automation, intelligent systems and operational
            expertise apply to its workflows — recreated previews, never real client systems.
          </p>
        </div>
      </Reveal>

      <Reveal className="mb-6">
        <div className="grid items-start gap-5 lg:grid-cols-[290px_1fr]">
          {/* stable industry rail */}
          <div role="tablist" aria-label="Industries" className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
            {FIELDS.map((e, i) => (
              <button
                key={e.f}
                role="tab"
                id={`ind-tab-${i}`}
                aria-selected={ind === i}
                aria-controls="ind-panel"
                onClick={() => setInd(i)}
                className={`group relative flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200 ${ind === i ? "border-accent/50 text-ink" : "border-paper2 text-muted hover:border-muted hover:text-ink"}`}
              >
                {ind === i && (
                  <motion.span layoutId="ind-active" aria-hidden className="absolute inset-0 rounded-xl bg-accent/10" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${ind === i ? "bg-accent/15 text-accent" : "bg-blue-tint text-muted group-hover:text-accent"}`}>
                  <Icon name={e.icon} size={13} />
                </span>
                <span className="relative z-10 text-[12.5px] font-medium leading-tight">{e.f}</span>
              </button>
            ))}
          </div>

          {/* dedicated showcase panel — fixed footprint, only content crossfades */}
          <div id="ind-panel" role="tabpanel" aria-labelledby={`ind-tab-${ind}`} className="relative min-h-[560px] overflow-hidden rounded-2xl border border-paper2 bg-surface p-5 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={ind}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Workflow showcase · {FIELDS[ind].f}</p>
                  <span className="rounded-full border border-paper2 px-3 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-muted">{FIELDS[ind].tag}</span>
                </div>
                <p className="mb-4 text-[14px] font-semibold text-ink">{FIELDS[ind].d}</p>

                <motion.span
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="relative mb-5 block h-56 overflow-hidden rounded-xl border border-paper2 md:h-[340px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/screens/${FIELDS[ind].img}.jpg`} alt={`Recreated preview — ${FIELDS[ind].f}`} className="h-full w-full object-cover object-top" />
                </motion.span>

                {/* sequential node illumination */}
                <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {FIELDS[ind].flow.map((st, k) => (
                    <motion.div
                      key={st}
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.25 + k * 0.22, duration: 0.35 }}
                      className="relative rounded-xl border border-paper2 bg-bg px-3 py-2.5"
                    >
                      <motion.span
                        aria-hidden
                        initial={{ backgroundColor: "rgb(var(--blue-tint))", color: "rgb(var(--muted))" }}
                        animate={{ backgroundColor: "rgb(var(--accent) / 0.18)", color: "rgb(var(--accent))" }}
                        transition={{ delay: 0.3 + k * 0.22, duration: 0.3 }}
                        className="mb-1.5 flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px]"
                      >
                        {k + 1}
                      </motion.span>
                      <span className="block text-[11.5px] font-medium leading-snug text-ink/90">{st}</span>
                      {k < FIELDS[ind].flow.length - 1 && (
                        <motion.span
                          aria-hidden
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.45 + k * 0.22 }}
                          className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-accent/70 sm:block"
                        >→</motion.span>
                      )}
                    </motion.div>
                  ))}
                </div>

                <p className="text-[12.5px] leading-relaxed text-muted">{FIELDS[ind].how}</p>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
                  illustrative workflow · recreated preview · confidential client data excluded
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-4 font-mono text-[10.5px] text-muted">
          15+ brands + engagements across ten industries ≈ the 20+ automated on the hero · the public evidence is below, code and all
        </p>
      </Reveal>

      <Reveal>
        <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">The proof I can make public — open builds, source included</p>
        <div className="mb-6 flex flex-wrap items-center gap-2">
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
