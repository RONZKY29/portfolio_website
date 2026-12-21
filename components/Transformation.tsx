"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const PHASES = [
  {
    n: "01",
    glow: "36, 71, 255",
    icon: "🗺️",
    title: "Map the business",
    body:
      "Before anything is automated, every workflow is walked end to end — who does what, where data lives, where hours leak. Transformation starts with a true map, not assumptions.",
    guard: "Guardrail: nothing changes until the current flow is documented",
  },
  {
    n: "02",
    glow: "70, 99, 255",
    icon: "⚙️",
    title: "Automate the repetitive",
    body:
      "The manual, the copy-pasted, the twice-a-day — replaced with pipelines, integrations and reports that run themselves on schedule, with retries, logs and alerts built in.",
    guard: "Guardrail: every job logs its runs and alerts on failure",
  },
  {
    n: "03",
    glow: "139, 124, 255",
    icon: "🤖",
    title: "Layer in AI & MCP",
    body:
      "AI goes where it earns its keep: data you can question in plain English, reports that write themselves, agents that watch what humans used to babysit — never AI for AI's sake.",
    guard: "Guardrail: AI output is checked against source data before anyone acts on it",
  },
  {
    n: "04",
    glow: "61, 220, 132",
    icon: "🚀",
    title: "Adopt emerging tech",
    body:
      "New channels, new rails, new tooling — adopted deliberately, behind the proven workflow. The business moves forward without betting the operation on a trend.",
    guard: "Guardrail: the old path stays live until the new one beats it",
  },
];

export default function Transformation() {
  return (
    <section id="transformation" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-muted">02. The method</h2>
        <h3 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          Whole-business <span className="serif-accent text-accent-light">transformation</span>
        </h3>
        <p className="mb-14 max-w-2xl text-muted">
          Not a tool bolted onto one department — a staged rebuild of how the business runs,
          where every stage ships with a quality guardrail so the workflow never degrades.
        </p>
      </Reveal>

      <div className="relative">
        {/* connecting line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute left-0 right-0 top-7 hidden h-[2px] origin-left bg-gradient-to-r from-accent via-[#8b7cff] to-good lg:block"
        />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.15}>
              <div className="relative">
                <div
                  className="relative z-10 mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-paper2 bg-surface text-2xl"
                  style={{ boxShadow: `0 0 22px rgba(${p.glow},0.4)` }}
                >
                  {p.icon}
                </div>
                <TiltCard glow={p.glow} className="h-full">
                  <div className="flex h-full flex-col p-6">
                    <p className="mb-1 font-mono text-[11px] tracking-[0.25em]" style={{ color: `rgb(${p.glow})` }}>
                      PHASE {p.n}
                    </p>
                    <h4 className="mb-3 text-lg font-semibold text-navy">{p.title}</h4>
                    <p className="flex-1 text-[13.5px] leading-relaxed text-muted">{p.body}</p>
                    <p
                      className="mt-5 rounded-xl border px-3 py-2 text-[11.5px] font-medium leading-snug"
                      style={{
                        borderColor: `rgba(${p.glow},0.35)`,
                        background: `rgba(${p.glow},0.07)`,
                        color: `rgb(${p.glow})`,
                      }}
                    >
                      🛡️ {p.guard}
                    </p>
                  </div>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
