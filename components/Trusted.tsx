"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

/* Principles constellation: the card is the nucleus, the six principles
   orbit it with faint connectors — the same network language as the tech
   stack. One pill per row band, alternating sides: collision-free by
   construction. lx/ly are each connector's endpoint in the 100x100 space. */
const NOTES: { t: string; r: number; side: "l" | "r"; off: string; y: string; lx: number; ly: number }[] = [
  { t: "Smooth motion & craft", r: -6, side: "l", off: "6%", y: "2%", lx: 20, ly: 8 },
  { t: "Pipelines that never sleep", r: 4, side: "r", off: "4%", y: "9%", lx: 80, ly: 15 },
  { t: "Security-first architecture", r: -3, side: "l", off: "1%", y: "21%", lx: 15, ly: 26 },
  { t: "Detail-oriented delivery", r: 5, side: "r", off: "1%", y: "69%", lx: 84, ly: 74 },
  { t: "Clean & intuitive systems", r: -5, side: "l", off: "7%", y: "81%", lx: 21, ly: 86 },
  { t: "Reports that write themselves", r: 3, side: "r", off: "3%", y: "88%", lx: 79, ly: 93 },
];

export default function Trusted() {
  const [hov, setHov] = useState<number | null>(null);
  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-14 text-4xl font-bold text-navy md:text-5xl">
          <TextReveal>How I work —</TextReveal> <span className="serif-accent">verify it yourself</span>
        </h2>
      </Reveal>
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative h-96 max-sm:flex max-sm:h-auto max-sm:flex-wrap max-sm:justify-center max-sm:gap-2" onMouseLeave={() => setHov(null)}>
            <svg aria-hidden className="absolute inset-0 h-full w-full max-sm:hidden" viewBox="0 0 100 100" preserveAspectRatio="none">
              {NOTES.map((n, i) => (
                <line
                  key={n.t}
                  x1="50" y1="50" x2={n.lx} y2={n.ly}
                  vectorEffect="non-scaling-stroke"
                  stroke={hov === i ? "rgb(var(--accent) / 0.7)" : "rgb(var(--accent) / 0.16)"}
                  strokeWidth={hov === i ? 1.5 : 1}
                  strokeDasharray="3 4"
                  className={`principle-line transition-all duration-300 ${hov !== null && hov !== i ? "opacity-40" : ""}`}
                />
              ))}
            </svg>
            {NOTES.map((n, i) => (
              <motion.span
                key={n.t}
                drag
                dragMomentum={false}
                whileHover={{ scale: 1.06, rotate: 0 }}
                initial={{ opacity: 0, y: 14, rotate: n.r }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onMouseEnter={() => setHov(i)}
                className="absolute cursor-grab whitespace-nowrap rounded-full border border-paper2 bg-surface px-3.5 py-1.5 text-[12px] text-ink shadow-md shadow-black/20 transition-colors hover:border-accent/60 active:cursor-grabbing max-sm:!static max-sm:!transform-none"
                style={n.side === "l" ? { left: n.off, top: n.y, rotate: `${n.r}deg` } : { right: n.off, top: n.y, rotate: `${n.r}deg` }}
              >
                <motion.span
                  className="block"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: "easeInOut" }}
                >
                  {n.t}
                </motion.span>
              </motion.span>
            ))}
            <div className="absolute left-1/2 top-1/2 w-56 -translate-x-1/2 -translate-y-1/2 rounded-xl max-sm:static max-sm:order-last max-sm:mt-4 max-sm:translate-x-0 max-sm:translate-y-0 border border-paper2 bg-gradient-to-b from-surface to-blue-tint p-6 text-center shadow-xl shadow-black/20 ring-1 ring-accent/10">
              <p className="serif text-lg italic text-navy">Operating principles</p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.25em] text-muted">6 principles · my words</p>
            </div>
            <p className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted max-sm:hidden">
              Six principles in orbit · drag them
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Production work · stated as fact, not testimonial
          </p>
          <p className="serif text-2xl italic leading-relaxed text-navy md:text-[27px]">
            Independent automation partner to an e-commerce growth agency, June to December 2026 —
            daily multi-brand pipelines across Amazon, Walmart, TikTok Shop,
            Shopify &amp; Meta, delivered as dashboards, Sheets, Slack reports
            and AI-queryable tools.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div>
              <p className="text-sm font-semibold text-ink">Flagship Growth · independent engagement · Jun–Dec 2026</p>
              <p className="text-xs text-muted">The one real client system here — everything else is labeled: working replicas plus real agent infrastructure, running on synthetic data.</p>
            </div>
            <a href="#work" className="ml-auto rounded-full border border-paper2 px-4 py-1.5 font-mono text-[10.5px] text-muted transition hover:border-muted hover:text-ink">
              see the case study →
            </a>
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Field notes — lessons the systems taught me</p>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Lagging data must say so", "Marketplace sales data arrives ~48 hours late. A report that shows zero for a lag day instead of \u201cnot final\u201d erodes trust in every other number it prints.", "from the production backbone"],
            ["APIs have bad days", "Report endpoints throttle under repeat requests. Unattended pipelines retry after a cool-down and treat a FATAL response as weather, not a crash.", "from the daily pull schedulers"],
            ["Deliver where ops live", "Teams run on spreadsheets. Upserts, never overwrites \u2014 the report that clobbers a teammate\u2019s notes gets switched off by Friday.", "from the Sheets delivery layer"],
          ].map(([t, body, src]) => (
            <div key={t} className="rounded-2xl border border-paper2 bg-surface p-5">
              <p className="mb-2 text-[13.5px] font-semibold text-ink">{t}</p>
              <p className="text-[12.5px] leading-relaxed text-muted">{body}</p>
              <a href="#work" className="mt-3 block font-mono text-[10px] uppercase tracking-wider text-muted underline decoration-paper2 underline-offset-2 transition hover:text-ink">{src} →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
