"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

/* One note per row, alternating sides: no two pills can ever share a row,
   so no column width can make them collide. The card owns the bottom zone. */
const NOTES: { t: string; r: number; side: "l" | "r"; off: string; y: string }[] = [
  { t: "Smooth motion & craft", r: -8, side: "l", off: "2%", y: "0%" },
  { t: "Pipelines that never sleep", r: 5, side: "r", off: "2%", y: "10%" },
  { t: "Security-first architecture", r: -4, side: "l", off: "0%", y: "21%" },
  { t: "Detail-oriented delivery", r: 7, side: "r", off: "0%", y: "31%" },
  { t: "Clean & intuitive systems", r: -6, side: "l", off: "3%", y: "42%" },
  { t: "Reports that write themselves", r: 4, side: "r", off: "1%", y: "52%" },
];

export default function Trusted() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-14 text-4xl font-bold text-navy md:text-5xl">
          <TextReveal>How I work —</TextReveal> <span className="serif-accent">verify it yourself</span>
        </h2>
      </Reveal>
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative h-96 max-sm:flex max-sm:h-auto max-sm:flex-wrap max-sm:justify-center max-sm:gap-2">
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
                className="absolute cursor-grab whitespace-nowrap rounded-full border border-paper2 bg-surface px-3.5 py-1.5 text-[12px] text-ink shadow-md shadow-black/20 active:cursor-grabbing max-sm:!static max-sm:!transform-none"
                style={n.side === "l" ? { left: n.off, top: n.y, rotate: `${n.r}deg` } : { right: n.off, top: n.y, rotate: `${n.r}deg` }}
              >
                {n.t}
              </motion.span>
            ))}
            <div className="absolute bottom-0 left-1/2 w-56 -translate-x-1/2 rounded-xl max-sm:static max-sm:order-last max-sm:mt-4 max-sm:translate-x-0 border border-paper2 bg-gradient-to-b from-[#1b1b1b] to-[#0a0a0a] p-6 text-center shadow-2xl shadow-black/40">
              <p className="serif text-lg italic text-white">Operating principles</p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.25em] text-white/40">6 principles · my words</p>
            </div>
            <p className="absolute -bottom-8 left-1/2 w-max -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted max-sm:hidden">
              Drag the floating notes
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Production work · stated as fact, not testimonial
          </p>
          <p className="serif text-2xl italic leading-relaxed text-navy md:text-[27px]">
            Production partner to an e-commerce growth agency, June to October 2026 —
            daily multi-brand pipelines across Amazon, Walmart, TikTok Shop,
            Shopify &amp; Meta, delivered as dashboards, Sheets, Slack reports
            and AI-queryable tools.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div>
              <p className="text-sm font-semibold text-ink">Flagship Growth engagement · Jun–Oct 2026</p>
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
