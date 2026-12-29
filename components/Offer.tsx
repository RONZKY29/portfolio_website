"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { DUR, EASE } from "../lib/motion";

/* The commercial layer: what hiring actually looks like. Every claim here is
   true today — fixed-fee first steps, client-owned code, weekly live demos.
   Starting prices are floors; the exact figure always lands in the written proposal. */

const openInquiry = (type: string) => {
  window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

const PLANS = [
  {
    name: "Automation Audit",
    tag: "Start here · Free",
    duration: "Free · written, 2 business days",
    type: "Automation Audit",
    featured: true,
    points: [
      "Send the 60-second brief below — no call required",
      "A written read of your 3 biggest automation opportunities, ROI-ranked",
      "What I'd build first, why, and what it would take",
    ],
  },
  {
    name: "Pilot Build",
    tag: "Prove it",
    duration: "From $1,000 · 2–3 weeks · fixed fee",
    type: "Business Automation",
    featured: false,
    points: [
      "Starts with a deep-dive: your systems mapped, the build scoped and priced",
      "One workflow shipped end to end — like the live builds on this page",
      "Weekly live demos, docs + runbook, code delivered in your repositories",
    ],
  },
  {
    name: "Automation Partner",
    tag: "Scale it",
    duration: "From $1,500/mo · build & run",
    type: "Business Automation",
    featured: false,
    points: [
      "A standing build roadmap: pipelines, reports, CRM, agents",
      "Monitoring and upkeep of everything already shipped",
      "Executive support with systems included, where useful",
    ],
  },
];

const STEPS = [
  ["01", "Send the brief", "60 seconds in the form below — what eats your team's hours."],
  ["02", "Scoped proposal in 2 business days", "Exact fixed price, timeline, and exactly what ships."],
  ["03", "Build in the open", "Weekly live demos of working software — never a slide deck."],
];

const SAFE = [
  ["Fixed-fee first steps", "No retainer until something has shipped and you've seen it run."],
  ["You own everything", "Code lands in your repositories, with docs and runbooks included."],
  ["Weekly working demos", "Progress is shown as running software, the same way this site proves itself."],
  ["Honest by design", "Live vs demo, real vs synthetic — labeled on every surface, here and in your build."],
];

const FAQ = [
  ["How do we start?", "With the free Automation Audit: send the 60-second brief, and within two business days you get a written read of your biggest automation opportunities, ROI-ranked. If nothing's worth automating, the audit says so."],
  ["What does it cost?", "The audit is free. Pilot builds start at $1,000 fixed-fee, and the Partner engagement starts at $1,500/month flat — the exact figure lands in your written proposal within two business days. No hourly meters, no surprises."],
  ["Who owns the code?", "You do. Everything ships to your repositories with documentation and runbooks — no lock-in, no black boxes."],
  ["How does remote + timezone work?", "I'm in the Philippines (GMT+8) and work worldwide — async by default, with scheduled overlap for demos and decisions. Everything important lands in writing."],
  ["What happens after handover?", "Docs and runbooks mean your team can run it. If you'd rather not, the Partner engagement keeps me building and maintaining it."],
  ["How small can we start?", "One workflow. The Pilot exists precisely so you can risk two weeks, not a quarter."],
  ["Why no client logos or testimonials?", "Straight answer: one production engagement to date (stated plainly below), with the rest of the track record built inside agencies and employers. In place of borrowed quotes, everything here is verifiable — public code on GitHub, live systems you can run yourself, and a reference available on request."],
];

/* §07 — one restrained vignette per engagement, inside a reserved band.
   They tick only while the cards are on screen. */

function useTick(steps: number, ms: number, on: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setI((v) => (v + 1) % steps), ms);
    return () => clearInterval(t);
  }, [steps, ms, on]);
  return i;
}

function ScanViz({ on }: { on: boolean }) {
  const t = useTick(5, 850, on);
  return (
    <div className="relative h-full w-full overflow-hidden px-4">
      <div className="flex h-full flex-col justify-center gap-2">
        {[62, 44, 54].map((wd, k) => (
          <div key={k} className="flex items-center gap-2">
            <span className={`h-1.5 rounded-full transition-colors duration-300 ${t > k ? "bg-accent/60" : "bg-paper2"}`} style={{ width: `${wd}%` }} />
            <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${t > k ? "bg-good" : "bg-paper2"}`} />
          </div>
        ))}
      </div>
      {on && (
        <motion.span
          aria-hidden
          className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-accent/25 to-transparent"
          animate={{ left: ["-12%", "104%"] }}
          transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.5 }}
        />
      )}
      <span className="absolute right-3 top-2 font-mono text-[9px] uppercase tracking-wider text-muted">diagnostic</span>
    </div>
  );
}

function AssembleViz({ on }: { on: boolean }) {
  const t = useTick(6, 720, on);
  const labels = ["in", "fn", "db", "ok"];
  return (
    <div className="relative flex h-full w-full items-center px-5">
      <div className="flex w-full items-center">
        {labels.map((l, k) => (
          <div key={l} className={`flex items-center ${k < labels.length - 1 ? "flex-1" : ""}`}>
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-[9px] transition-all duration-300 ${t >= k + 1 ? "border-accent/60 bg-accent/10 text-ink" : "border-paper2 text-muted"}`}>{l}</span>
            {k < labels.length - 1 && (
              <span className="relative mx-1.5 h-px flex-1 overflow-hidden bg-paper2">
                <motion.span className="absolute inset-0 origin-left bg-accent/70" initial={false} animate={{ scaleX: t >= k + 2 ? 1 : 0 }} transition={{ duration: 0.45, ease: "easeOut" }} />
              </span>
            )}
          </div>
        ))}
      </div>
      <span className="absolute right-3 top-2 font-mono text-[9px] uppercase tracking-wider text-muted">assembly</span>
    </div>
  );
}

function NetworkViz({ on }: { on: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {on &&
        [0, 1].map((k) => (
          <motion.span
            key={k}
            aria-hidden
            className="absolute h-7 w-7 rounded-full border border-accent/50"
            animate={{ scale: [1, 2.7], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, ease: "easeOut", repeat: Infinity, delay: k * 1.3 }}
          />
        ))}
      <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.8)]" />
      {[[-48, -9], [46, -13], [-30, 13], [36, 15]].map(([x, y], k) => (
        <motion.span
          key={k}
          aria-hidden
          className="absolute h-1.5 w-1.5 rounded-full bg-ink/60"
          style={{ marginLeft: x, marginTop: y }}
          animate={on ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.4 }}
          transition={{ duration: 2.3, repeat: Infinity, delay: k * 0.45 }}
        />
      ))}
      <span className="absolute right-3 top-2 font-mono text-[9px] uppercase tracking-wider text-muted">network</span>
    </div>
  );
}

const VIZ = [ScanViz, AssembleViz, NetworkViz];

export default function Offer() {
  const [faq, setFaq] = useState(-1);
  const reduce = useReducedMotion();
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsOn = useInView(cardsRef, { margin: "-10% 0px" });
  const pathRef = useRef<HTMLDivElement>(null);
  const pathOn = useInView(pathRef, { margin: "-15% 0px" });
  return (
    <section id="offer" className="mx-auto max-w-6xl px-6 py-16">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">07 / Working together</p>
        <h2 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          Three ways to <span className="serif-accent">start</span>
        </h2>
        <p className="mb-12 max-w-2xl text-[15.5px] leading-relaxed text-ink/80">
          Everything above runs live — here&apos;s how it becomes yours. The audit is free
          and written; pilots start at $1,000 fixed-fee and the partner retainer at $1,500/month — exact figures in your proposal within two business days.
        </p>
      </Reveal>

      {/* engagements — each with its own restrained vignette */}
      <div ref={cardsRef} className="mb-14 grid gap-5 md:grid-cols-3">
        {PLANS.map((p, i) => {
          const Viz = VIZ[i];
          return (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--px", `${((e.clientX - r.left) / r.width) * 100}%`);
                  e.currentTarget.style.setProperty("--py", `${((e.clientY - r.top) / r.height) * 100}%`);
                }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface p-6 transition duration-300 hover:-translate-y-1 ${p.featured ? "border-accent shadow-[0_0_30px_rgb(var(--accent)/0.15)] hover:shadow-[0_0_46px_rgb(var(--accent)/0.24)]" : "border-paper2 hover:border-accent/40 hover:shadow-xl hover:shadow-black/20"}`}
              >
                {/* cursor-reactive illumination */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(240px circle at var(--px,50%) var(--py,50%), rgb(var(--accent)/0.1), transparent 70%)" }}
                />
                <div className="relative mb-1 flex min-h-12 flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className={`whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.25em] ${p.featured ? "text-accent" : "text-muted"}`}>{p.tag}</span>
                  <span className="ml-auto text-right font-mono text-[10.5px] text-muted">{p.duration}</span>
                </div>
                <h3 className="serif relative mb-3 text-2xl italic text-navy">{p.name}</h3>
                <div className="relative mb-5 h-14 overflow-hidden rounded-xl border border-paper2 bg-blue-tint/30">
                  <Viz on={cardsOn && !reduce} />
                </div>
                <ul className="relative mb-6 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink/75">
                      <span aria-hidden className="text-accent">—</span> {pt}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openInquiry(p.type)}
                  className={`relative mt-auto inline-flex min-h-[44px] items-center justify-center rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition ${p.featured ? "border-transparent bg-navy text-bg hover:opacity-85" : "border-paper2 text-ink hover:border-muted"}`}
                >
                  {p.featured ? "Get the free audit →" : "Start the conversation →"}
                </button>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* process — an animated, connected pathway */}
      <Reveal>
        <div ref={pathRef} className="mb-14 rounded-2xl border border-paper2 bg-surface p-6 md:p-8">
          <div className="relative grid gap-8 md:grid-cols-3">
            {/* vertical connector (mobile) */}
            <span aria-hidden className="absolute bottom-3 left-5 top-3 w-px bg-paper2 md:hidden" />
            <motion.span
              aria-hidden
              className="absolute bottom-3 left-5 top-3 w-px origin-top bg-accent/60 md:hidden"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, ease: EASE }}
            />
            {/* horizontal connector (desktop) */}
            <span aria-hidden className="absolute left-2 right-2 top-5 hidden h-px bg-paper2 md:block" />
            <motion.span
              aria-hidden
              className="absolute left-2 right-2 top-5 hidden h-px origin-left bg-accent/60 md:block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, ease: EASE }}
            />
            {/* a quiet data signal travelling the path */}
            {pathOn && !reduce && (
              <motion.span
                aria-hidden
                className="absolute top-5 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.9)] md:block"
                animate={{ left: ["1%", "97%"], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 3.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
              />
            )}
            {STEPS.map(([n, t, d], si) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.12 + si * 0.28, duration: 0.5, ease: EASE }}
                className="relative flex gap-4"
              >
                <motion.span
                  initial={false}
                  whileInView={{ borderColor: "rgb(var(--accent) / 0.6)", color: "rgb(var(--accent))" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: 0.35 + si * 0.33, duration: 0.4 }}
                  className="serif z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper2 bg-surface text-lg italic text-muted"
                >
                  {n}
                </motion.span>
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* why it's safe */}
      <Reveal>
        <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.3em] text-muted">Why this is a safe bet</p>
        <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SAFE.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-paper2 bg-surface p-5">
              <p className="mb-1.5 text-[13.5px] font-semibold text-ink">⛉ {t}</p>
              <p className="text-[12.5px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.3em] text-muted">What you&apos;ll want to know</p>
        <div className="divide-y divide-paper2 rounded-2xl border border-paper2 bg-surface">
          {FAQ.map(([q, a], qi) => (
            <div key={q} className="px-6 py-4">
              <button
                onClick={() => setFaq(faq === qi ? -1 : qi)}
                aria-expanded={faq === qi}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[14.5px] font-semibold text-ink"
              >
                {q}
                <motion.span aria-hidden animate={{ rotate: faq === qi ? 45 : 0 }} transition={{ duration: 0.25, ease: EASE }} className="text-muted">+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {faq === qi && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: DUR.accordion, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <motion.p
                      initial={{ y: 6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1, transition: { delay: 0.08, duration: 0.28, ease: EASE } }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      className="mt-2.5 max-w-3xl pb-1 text-[13.5px] leading-relaxed text-ink/70"
                    >
                      {a}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
