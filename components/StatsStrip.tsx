"use client";

import Reveal from "./Reveal";

const stats = [
  { n: "01", value: "15+", label: "Businesses automated", sub: "e-commerce, CRM, ops & reporting" },
  { n: "02", value: "09", label: "Live deployments", sub: "Brandboard, FlowOps, ReportForge, DataDesk…" },
  { n: "03", value: "06", label: "Industries served", sub: "from marketplaces to real estate & web3" },
  { n: "04", value: "24/7", label: "Systems on watch", sub: "pipelines that wake themselves on schedule" },
];

export default function StatsStrip() {
  return (
    <section id="highlights" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-paper2 to-paper2" />
          <span className="rounded-full border border-paper2 bg-surface px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            04 · Highlights
          </span>
        </div>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.12}>
            <div className="rounded-2xl border border-paper2 bg-surface p-6 transition hover:-translate-y-1">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                {s.n} · Highlight
              </p>
              <p className="serif mb-3 text-5xl text-navy" style={{ fontStyle: "italic" }}>{s.value}</p>
              <p className="text-sm font-semibold text-ink">{s.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{s.sub}</p>
              <span className="mt-4 block h-px w-8 bg-muted/50" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
