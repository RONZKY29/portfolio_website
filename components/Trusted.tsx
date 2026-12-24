"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

const NOTES = [
  { t: "Smooth motion & craft", r: -8, x: "8%", y: "4%" },
  { t: "Pipelines that never sleep", r: 5, x: "46%", y: "0%" },
  { t: "Security-first architecture", r: -4, x: "2%", y: "34%" },
  { t: "Detail-oriented delivery", r: 7, x: "52%", y: "28%" },
  { t: "Clean & intuitive systems", r: -6, x: "14%", y: "58%" },
  { t: "Reports that write themselves", r: 4, x: "48%", y: "56%" },
];

export default function Trusted() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-14 text-4xl font-bold text-navy md:text-5xl">
          <TextReveal>Trusted by</TextReveal> <span className="serif-accent">clients, teams &amp; operators</span>
        </h2>
      </Reveal>
      <div className="grid items-center gap-14 md:grid-cols-2">
        <Reveal>
          <div className="relative h-72">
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
                className="absolute cursor-grab rounded-full border border-paper2 bg-surface px-4 py-2 text-[12.5px] text-ink shadow-md shadow-black/20 active:cursor-grabbing"
                style={{ left: n.x, top: n.y, rotate: `${n.r}deg` }}
              >
                {n.t}
              </motion.span>
            ))}
            <div className="absolute bottom-0 left-1/2 w-56 -translate-x-1/2 rounded-xl border border-paper2 bg-gradient-to-b from-[#1b1b1b] to-[#0a0a0a] p-6 text-center shadow-2xl shadow-black/40">
              <p className="serif text-lg italic text-white">Trust &amp; Feedback</p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.25em] text-white/40">6 Perspectives</p>
            </div>
            <p className="absolute -bottom-8 left-1/2 w-max -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Drag the floating notes
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            ❝ Production Partner · Automation &amp; Data
          </p>
          <p className="serif text-2xl italic leading-relaxed text-navy md:text-[27px]">
            From daily API pipelines to AI-queryable reporting, Ronric turns manual
            operations into systems that simply run. He bridges business intent and
            engineering execution without friction.
          </p>
          <div className="mt-7 flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-paper2 bg-surface font-mono text-xs text-muted">
              FG
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">E-commerce agency engagement</p>
              <p className="text-xs text-muted">Multi-brand data & automation · 2026</p>
            </div>
            <span className="ml-auto font-mono text-[10.5px] text-muted">⛉ Verifiable work</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
