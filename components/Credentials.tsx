"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
          <div className="grid gap-3 md:grid-cols-2">
            {[
              ["15+ marketplace brands", "daily sales, ads & inventory pipelines, run through an agency engagement", "names under NDA"],
              ["A care & consulting firm", "the executive back office: trackers, workflows, client coordination", "anonymized"],
              ["An investment firm", "operational monitoring and automated cross-chain reporting", "anonymized"],
              ["A global CX & sales provider", "pipeline and service workflows at scale", "anonymized"],
              ["Flagship Growth — agency", "the production data backbone featured on this page", "named, as stated in Trust"],
            ].map(([t, d, tag]) => (
              <div key={t} className="flex items-start gap-3 rounded-xl border border-paper2 bg-bg px-4 py-3">
                <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-semibold text-ink">{t}</span>
                  <span className="block text-[12.5px] leading-snug text-muted">{d}</span>
                  <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-wider text-muted/80">{tag}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-paper2 pt-3 font-mono text-[10.5px] text-muted">
            15+ brands + 5 organizations ≈ the 20+ automated on the hero · what CAN be shown is below, code and all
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
