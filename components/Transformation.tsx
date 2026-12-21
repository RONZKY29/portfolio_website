"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const PHASES = [
  {
    n: "01",
    glow: "36, 71, 255",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M4 19c4-9 6 1 9-6 2-4 4-3 7-9" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="4" cy="19" r="2.2" fill="white" />
        <circle cx="13" cy="13" r="2.2" fill="white" opacity="0.85" />
        <circle cx="20" cy="4" r="2.2" fill="white" />
      </svg>
    ),
    title: "Map the business",
    body:
      "Before anything is automated, every workflow is walked end to end — who does what, where data lives, where hours leak. Transformation starts with a true map, not assumptions.",
    guard: "Guardrail: nothing changes until the current flow is documented",
  },
  {
    n: "02",
    glow: "70, 99, 255",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="1.6" fill="white" />
        <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
    title: "Automate the repetitive",
    body:
      "The manual, the copy-pasted, the twice-a-day — replaced with pipelines, integrations and reports that run themselves on schedule, with retries, logs and alerts built in.",
    guard: "Guardrail: every job logs its runs and alerts on failure",
  },
  {
    n: "03",
    glow: "139, 124, 255",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="6" y="6" width="12" height="12" rx="2.5" stroke="white" strokeWidth="1.9" />
        <rect x="10" y="10" width="4" height="4" rx="1" fill="white" />
        <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
    title: "Layer in AI & MCP",
    body:
      "AI goes where it earns its keep: data you can question in plain English, reports that write themselves, agents that watch what humans used to babysit — never AI for AI's sake.",
    guard: "Guardrail: AI output is checked against source data before anyone acts on it",
  },
  {
    n: "04",
    glow: "61, 220, 132",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5c3 2.4 4.4 6.3 3.2 11H8.8C7.6 8.8 9 4.9 12 2.5z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8.8 13.5 5.5 16.8l3-.4M15.2 13.5l3.3 3.3-3-.4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="9" r="1.6" fill="white" />
        <path d="M12 16.5s1.6 2 0 5c-1.6-3 0-5 0-5z" fill="white" opacity="0.9" />
      </svg>
    ),
    title: "Adopt emerging tech",
    body:
      "New channels, new rails, new tooling — adopted deliberately, behind the proven workflow. The business moves forward without betting the operation on a trend.",
    guard: "Guardrail: the old path stays live until the new one beats it",
  },
];

const STEP = 1.15; // seconds per phase in the auto-played sequence

export default function Transformation() {
  const seqRef = useRef<HTMLDivElement>(null);
  const inView = useInView(seqRef, { once: true, margin: "-120px" });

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

      <div className="relative" ref={seqRef}>
        {/* connecting line: draws itself segment by segment, then flows */}
        <div className="absolute left-0 right-0 top-8 hidden lg:block">
          <style>{`
            @keyframes dashFlow { to { stroke-dashoffset: -26; } }
            @keyframes pulseRun { 0% { left: 0%; opacity: 0; } 8% { opacity: 1; } 92% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
            @keyframes orbBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
            .orb-float { animation: orbBob 4s ease-in-out infinite; }
            @media (prefers-reduced-motion: reduce) { .orb-float, .pulse-dot { animation: none !important; } }
          `}</style>
          <svg className="h-[4px] w-full" preserveAspectRatio="none" viewBox="0 0 100 4">
            <line x1="0" y1="2" x2="100" y2="2" stroke="rgb(var(--line))" strokeWidth="2" />
            {/* the drawing stroke */}
            <motion.line
              x1="0" y1="2" x2="100" y2="2"
              stroke="url(#connGrad)" strokeWidth="2.4"
              strokeDasharray="100"
              initial={{ strokeDashoffset: 100 }}
              animate={inView ? { strokeDashoffset: 0 } : {}}
              transition={{ duration: STEP * 3, delay: STEP * 0.5, ease: "linear" }}
              style={{ filter: "drop-shadow(0 0 4px rgba(139,124,255,0.8))" }}
            />
            <defs>
              <linearGradient id="connGrad" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2447FF" />
                <stop offset="50%" stopColor="#8B7CFF" />
                <stop offset="100%" stopColor="#3DDC84" />
              </linearGradient>
            </defs>
          </svg>
          {/* after the draw completes: flowing dashes + traveling pulses */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: STEP * 3.6, duration: 0.6 }}
            className="absolute inset-0"
          >
            <svg className="h-[4px] w-full" preserveAspectRatio="none" viewBox="0 0 100 4">
              <line
                x1="0" y1="2" x2="100" y2="2"
                stroke="url(#connGrad)" strokeWidth="2"
                strokeDasharray="7 6"
                style={{ animation: "dashFlow 1.2s linear infinite" }}
              />
            </svg>
            <span
              className="pulse-dot absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-lime"
              style={{ animation: "pulseRun 3.2s linear infinite", boxShadow: "0 0 10px #D6FF3F" }}
            />
            <span
              className="pulse-dot absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-blue-soft"
              style={{ animation: "pulseRun 3.2s linear 1.6s infinite", boxShadow: "0 0 10px #8FA6FF" }}
            />
          </motion.div>
        </div>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((p, i) => (
            <div key={p.n} className="relative">
                <motion.div
                  initial={{ scale: 0, rotate: -90 }}
                  animate={inView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: i * STEP, type: "spring", stiffness: 220, damping: 14 }}
                  className="orb-float relative z-10 mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full"
                  style={{
                    animationDelay: `${i * 0.6}s`,
                    background: `radial-gradient(circle at 30% 26%, rgba(255,255,255,0.75), rgba(255,255,255,0.1) 28%, transparent 50%), radial-gradient(circle at 50% 58%, color-mix(in srgb, rgb(${p.glow}), white 10%), color-mix(in srgb, rgb(${p.glow}), black 42%))`,
                    border: "1px solid rgba(255,255,255,0.3)",
                    boxShadow: `inset 0 -10px 16px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.45), 0 14px 28px rgb(var(--heading) / 0.3), 0 0 26px rgba(${p.glow},0.5)`,
                  }}
                >
                  {p.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * STEP + 0.3, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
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
                </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
