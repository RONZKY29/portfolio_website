"use client";

import { motion } from "framer-motion";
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
          <span className="relative h-px flex-1 overflow-visible bg-paper2/50">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-transparent via-navy to-navy"
              style={{ boxShadow: "0 0 12px rgb(var(--heading) / 0.6)" }}
            />
          </span>
          <span className="rounded-full border border-paper2 bg-surface px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            04 · Highlights
          </span>
        </div>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 26, filter: "brightness(0.4)" }}
            whileInView={{ opacity: 1, y: 0, filter: "brightness(1)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.5 + i * 0.16, duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="rounded-2xl border border-paper2 bg-surface p-6 transition hover:-translate-y-1">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                {s.n} · Highlight
              </p>
              <p className="serif mb-3 text-5xl text-navy" style={{ fontStyle: "italic" }}>{s.value}</p>
              <p className="text-sm font-semibold text-ink">{s.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{s.sub}</p>
              <span className="mt-4 block h-px w-8 bg-muted/50" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
