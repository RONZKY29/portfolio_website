"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

const TIMELINE = [
  {
    n: "01", tag: "Executive Support · IamGaeyelle Care & Consulting", years: "Oct–Nov 2026",
    title: "Executive Assistant",
    points: [
      "High-level executive support — calendar, inbox, client communications — while quietly automating the back office.",
      "Self-updating trackers and templated workflows that cut routine admin time; systems the team runs without me.",
      "The goal of a great assistant is making the role smaller.",
    ],
  },
  {
    n: "02", tag: "Data & AI · Flagship Growth", years: "Jun–Oct 2026",
    title: "Data & AI Analyst",
    points: [
      "Built the data & automation backbone for an e-commerce growth agency: Amazon, Walmart, TikTok Shop, Shopify & Meta.",
      "Direct API integrations (no wrapper libraries) pulling daily sales, traffic, ads, inventory and refunds on cloud schedulers.",
      "Delivered as live dashboards, Google Sheets, Slack reports and AI-queryable (MCP) tools the whole team could use.",
    ],
  },
  {
    n: "03", tag: "Web3 · JSIV Investments", years: "Jun 2025–Jun 2026",
    title: "Web3 Developer",
    points: [
      "Built and maintained web3 tooling for an investment firm: on-chain data feeds across chains.",
      "Wallet and transaction monitoring with automated cross-chain reporting.",
    ],
  },
  {
    n: "04", tag: "Sales · Global Miranda Miner Group", years: "Aug 2021–Jun 2026",
    title: "Executive Sales Specialist",
    points: [
      "Nearly five years owning executive sales pipelines end to end — prospecting, follow-up sequences, closing support.",
      "Learned which parts of sales deserve a human and which deserve a system — that insight became the career: I build the automations I wished I'd had.",
    ],
  },
  {
    n: "05", tag: "CRM & Data · Helios Consulting", years: "Jun 2023–Apr 2024",
    title: "CRM Specialist",
    points: [
      "SQL and data analysis over healthcare claims — surfacing trends and discrepancies for accurate processing (US, remote).",
      "AI-assisted tools and programmatic automation to streamline reporting, data validation and operational efficiency.",
    ],
  },
  {
    n: "06", tag: "Automation · Northwind Group", years: "Jan 2022–May 2023",
    title: "Automation Engineer",
    points: [
      "Designed full-stack web applications and AI-powered workflow automations with ML and data analytics (US, remote).",
      "Developed blockchain-based applications and smart contracts for secure, transparent data management.",
    ],
  },
  {
    n: "07", tag: "CX & Sales · TTEC Digital", years: "Jan 2021–Aug 2022",
    title: "Automation Specialist",
    points: [
      "Supported sales and customer engagement — product information, order processing, service solutions.",
      "Drove satisfaction and retention through needs-based selling and proactive support.",
    ],
  },
];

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
      </motion.button>
      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Drag or click pass to flip · @ronzky29
      </p>
    </div>
  );
}

export default function About() {
  const [idx, setIdx] = useState(1); // spotlight the Data & AI role by default
  const t = TIMELINE[idx];
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <div className="grid items-center gap-14 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">08 / About & Career Highlights</p>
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
            Engineering &amp; Career Highlights
          </p>
          <span className="font-mono text-[11px] text-muted opacity-60">7 roles · 2021 — 2026</span>
        </div>
        <div className="relative mb-2">
          <span aria-hidden className="absolute left-[7%] right-[7%] top-[5px] hidden h-px bg-paper2 lg:block" />
          <div role="tablist" aria-label="Career timeline" className="relative grid grid-cols-2 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
            {TIMELINE.map((x, i) => (
              <button
                key={x.n}
                onClick={() => setIdx(i)}
                role="tab"
                id={`career-tab-${i}`}
                aria-selected={i === idx}
                aria-controls="career-panel"
                className="group flex flex-col items-center gap-2 px-2 text-center"
              >
                <span
                  aria-hidden
                  className={`relative z-10 h-[11px] w-[11px] rounded-full border-2 transition ${
                    i === idx
                      ? "scale-125 border-accent bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.7)]"
                      : "border-muted bg-bg group-hover:border-navy"
                  }`}
                />
                <span className={`font-mono text-[10px] tracking-wider ${i === idx ? "text-navy" : "text-muted"}`}>{x.years}</span>
                <span className={`text-[12px] leading-tight transition ${i === idx ? "font-semibold text-ink" : "text-muted group-hover:text-ink"}`}>
                  {x.title}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{x.tag.split("·")[1]?.trim() ?? ""}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        id="career-panel"
        role="tabpanel"
        aria-labelledby={`career-tab-${idx}`}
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
