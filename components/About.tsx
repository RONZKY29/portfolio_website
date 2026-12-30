"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import Icon from "./Icon";

/* §9A — the badge as a physical object: pointer tilt (±8°), two-axis
   spring drag with snap-back, flip on click/drag, identity on the front. */
function FlipBadge() {
  const [flip, setFlip] = useState(false);
  const reduce = useReducedMotion();
  const tx = useMotionValue(0.5);
  const ty = useMotionValue(0.5);
  const sx = useSpring(tx, { stiffness: 180, damping: 20 });
  const sy = useSpring(ty, { stiffness: 180, damping: 20 });
  const rotX = useTransform(sy, [0, 1], [8, -8]);
  const rotY = useTransform(sx, [0, 1], [-8, 8]);
  return (
    <div className="mx-auto w-60" style={{ perspective: 1000 }}>
      <motion.div
        style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          tx.set((e.clientX - r.left) / r.width);
          ty.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { tx.set(0.5); ty.set(0.5); }}
      >
      <motion.button
        type="button"
        aria-pressed={flip}
        onClick={() => setFlip(!flip)}
        drag={!reduce}
        dragSnapToOrigin
        dragElastic={0.32}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragTransition={{ bounceStiffness: 420, bounceDamping: 24 }}
        onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) setFlip(f => !f); }}
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative block h-80 w-full cursor-pointer appearance-none border-0 bg-transparent p-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-paper2 bg-gradient-to-b from-[#161616] to-[#060606] shadow-2xl shadow-black/40"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span aria-hidden className="badge-sheen pointer-events-none absolute inset-0 rounded-2xl" />
          <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">Access pass</span>
          <span aria-hidden className="absolute right-5 top-5 h-2 w-2 rounded-full bg-good shadow-[0_0_8px_rgb(22_163_74/0.8)]" />
          <span className="serif text-5xl italic text-white">RM</span>
          <span className="mt-3 text-[15px] font-semibold tracking-tight text-white">Ronric Manguiat</span>
          <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.25em] text-white/60">Automation &amp; AI Systems Engineer</span>
          <span aria-hidden className="mt-4 h-px w-16 bg-white/15" />
          <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.3em] text-white/45">PH · GMT+8 · est. 2026</span>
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
      </motion.div>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Drag or click pass to flip · @ronzky29
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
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
            <a href="/Ronric-Manguiat-Resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-full border border-paper2 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent">
              View Resume ↗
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
