"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

const TIMELINE = [
  {
    n: "01", tag: "Data & AI · Flagship Growth", years: "2026",
    title: "Data & AI Analyst",
    points: [
      "Built the multi-channel data backbone: Amazon, Walmart, TikTok Shop, Shopify & Meta pipelines on daily schedules.",
      "Shipped MCP servers so live business data answers plain-English questions in chat.",
      "Automated weekly brand reports with WoW deltas, per-product breakdowns and stockout cross-references.",
    ],
  },
  {
    n: "02", tag: "Web3 · JSIV Investments", years: "2025 — 2026",
    title: "Web3 Developer",
    points: [
      "Integrated RPC nodes and price oracles for live portfolio and market data.",
      "Built on-chain monitoring and alerting with automated treasury reporting.",
    ],
  },
  {
    n: "03", tag: "Executive Support · IamGaeyelle", years: "2026",
    title: "Executive Assistant",
    points: [
      "High-level executive support — while automating the back office out of the job.",
      "Self-updating trackers, templated workflows, SOPs that survive handover.",
    ],
  },
  {
    n: "04", tag: "Sales · Global Miranda Miner Group", years: "2021 — 2026",
    title: "Executive Sales Specialist",
    points: [
      "Five years of executive pipelines, follow-up cadences and closing support.",
      "Learned which parts of a business deserve a human — and which deserve a system.",
    ],
  },
];

function FlipBadge() {
  const [flip, setFlip] = useState(false);
  return (
    <div className="mx-auto w-60" style={{ perspective: 1000 }}>
      <motion.div
        onClick={() => setFlip(!flip)}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) setFlip(f => !f); }}
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-80 w-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-paper2 bg-gradient-to-b from-[#161616] to-[#060606] shadow-2xl shadow-black/40"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="serif text-6xl italic text-white">RM</span>
          <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">est. 2026</span>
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
          <div className="space-y-1 font-mono text-[10.5px] text-muted">
            <p>CLEARANCE · FULL-STACK AUTOMATION</p>
            <p>CHANNELS · AMZ / WMT / SHOP / META</p>
            <p>STATUS · AVAILABLE FOR PROJECTS</p>
          </div>
        </div>
      </motion.div>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Drag or click pass to flip · @ronzky29
      </p>
    </div>
  );
}

export default function About() {
  const [idx, setIdx] = useState(0);
  const t = TIMELINE[idx];
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-center gap-14 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">05 / About & Career Highlights</p>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-navy md:text-5xl">
            <TextReveal>Crafting systems with</TextReveal> <span className="serif-accent">clarity &amp; motion</span>
          </h2>
          <p className="mb-7 max-w-lg text-[15px] leading-relaxed text-muted">
            I&apos;m Ronric Manguiat (@ronzky29), a Computer Engineer turned business
            transformation specialist. Across agencies and solo builds, I design and
            engineer automation backbones, AI-queryable data systems, CRM machines,
            and the executive workflows that hold them together.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/Ronric-Manguiat-Resume.pdf" download className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-bg transition hover:opacity-85">
              📄 Download Resume (PDF)
            </a>
            <span className="rounded-full border border-paper2 bg-surface px-5 py-2.5 font-mono text-xs text-muted">
              ✉ ronricmanguiat29@gmail.com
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

      {/* timeline */}
      <Reveal>
        <div className="mb-8 mt-24 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            Education, Engineering &amp; Career Highlights
          </p>
          <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
            {TIMELINE.map((x, i) => (
              <button
                key={x.n}
                onClick={() => setIdx(i)}
                className={`rounded-full px-3 py-1 transition ${i === idx ? "bg-navy text-bg" : "hover:text-ink"}`}
              >
                {x.n}
              </button>
            ))}
            <span className="ml-2 opacity-60">2021 — 2026</span>
          </div>
        </div>
      </Reveal>
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-paper2 bg-surface p-8"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">⟡ {t.tag}</p>
          <p className="font-mono text-[11px] text-muted">{t.years}</p>
        </div>
        <h3 className="serif mb-5 text-3xl italic text-navy">{t.title}</h3>
        <ul className="space-y-2.5">
          {t.points.map((p) => (
            <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-muted">
              <span className="text-muted">—</span> {p}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
