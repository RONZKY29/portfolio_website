"use client";

import Reveal from "./Reveal";

const CREDS = [
  { n: "01", org: "Flagship Growth", title: "Production SP-API Pipelines", desc: "Daily multi-brand sales, inventory & refunds — running in production since 2026.", href: "https://insights.flagshipgrowth.com" },
  { n: "02", org: "Open build", title: "MCP Server Engineering", desc: "Live business data exposed as AI-callable tools, demonstrated in DataDesk.", href: "https://ronzky29.github.io/datadesk/" },
  { n: "03", org: "Open build", title: "Dashboard Architecture", desc: "Freshness rules, role-based views and data checks — the Brandboard spec, implemented.", href: "https://ronzky29.github.io/brandboard/" },
  { n: "04", org: "Open build", title: "CRM Automation Systems", desc: "Scoring, routing, SLA and win-back engines — FlowOps, live and interactive.", href: "https://ronzky29.github.io/flowops/" },
  { n: "05", org: "Open build", title: "Automated Reporting", desc: "Reports that write themselves in seconds — ReportForge, watch it run.", href: "https://ronzky29.github.io/reportforge/" },
  { n: "06", org: "GitHub", title: "Public Source", desc: "Every demo in this portfolio ships with its code public on GitHub.", href: "https://github.com/RONZKY29" },
];

export default function Credentials() {
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">06 / Credentials & Proof</p>
        <h2 className="mb-12 text-4xl font-bold text-navy md:text-5xl">
          Proof you can <span className="serif-accent">click</span>
        </h2>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CREDS.map((c, i) => (
          <Reveal key={c.n} delay={(i % 3) * 0.1}>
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
                <span>Automation &amp; AI</span>
                <span className="transition group-hover:translate-x-1 group-hover:text-navy">Inspect ↗</span>
              </p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
