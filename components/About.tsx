"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import Icon from "./Icon";

function FlipBadge() {
  const [flip, setFlip] = useState(false);
  return (
    <div className="mx-auto w-60" style={{ perspective: 1000 }}>
      <motion.button
        type="button"
        aria-pressed={flip}
        onClick={() => setFlip(!flip)}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) setFlip(f => !f); }}
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative block h-80 w-full cursor-pointer appearance-none border-0 bg-transparent p-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-paper2 bg-gradient-to-b from-[#161616] to-[#060606] shadow-2xl shadow-black/40"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span aria-hidden className="badge-sheen pointer-events-none absolute inset-0 rounded-2xl" />
          <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          <span className="serif text-6xl italic text-white">RM</span>
          <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">Automation &amp; AI Systems</span>
          <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">est. 2026</span>
        </div>
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-paper2 bg-surface p-6"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Access badge</p>
            <p className="serif mt-2 text-2xl italic text-navy">Ronric Manguiat</p>
            <p className="mt-1 text-xs text-muted">Automation Engineer · PH</p>
          </div>
          <div className="space-y-1.5 font-mono text-[11.5px] text-muted">
            <p>CLEARANCE · FULL-STACK AUTOMATION</p>
            <p>CHANNELS · AMZ / WMT / SHOP / META</p>
            <p>STATUS · AVAILABLE FOR PROJECTS</p>
          </div>
        </div>
      </motion.button>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Drag or click pass to flip · @ronzky29
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-center gap-14 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">06 / About</p>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-navy md:text-5xl">
            <TextReveal>Crafting systems with</TextReveal> <span className="serif-accent">clarity &amp; motion</span>
          </h2>
          <p className="mb-7 max-w-lg text-[15px] leading-relaxed text-muted">
            I&apos;m Ronric Manguiat (@ronzky29), a Computer Engineer turned business
            transformation specialist. Across agencies and solo builds, I design and
            engineer automation backbones, AI-queryable data systems, CRM machines,
            and the executive workflows that hold them together.
          </p>
          <p className="mb-7 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Systems shipped for 20+ businesses · 10 industries · since 2021
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/Ronric-Manguiat-Resume.pdf" download className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-bg transition hover:opacity-85">
              <Icon name="doc" size={14} /> Download Resume (PDF)
            </a>
            <span className="rounded-full border border-paper2 bg-surface px-5 py-2.5 font-mono text-xs text-muted">
              <Icon name="mail" size={13} /> ronricmanguiat29@gmail.com
            </span>
            <a href="#contact" className="rounded-full border border-paper2 px-5 py-2.5 text-sm text-muted transition hover:text-ink">
              Inquire ↗
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="md:col-span-2">
          <FlipBadge />
        </Reveal>
      </div>
    </section>
  );
}
