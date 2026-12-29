"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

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

export default function Offer() {
  const [faq, setFaq] = useState(-1);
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

      {/* engagements */}
      <div className="mb-14 grid gap-5 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div className={`flex h-full flex-col rounded-2xl border bg-surface p-6 transition duration-300 hover:-translate-y-1 ${p.featured ? "border-accent shadow-[0_0_30px_rgb(var(--accent)/0.15)] hover:shadow-[0_0_46px_rgb(var(--accent)/0.24)]" : "border-paper2 hover:border-muted hover:shadow-xl hover:shadow-black/20"}`}>
              <div className="mb-1 flex min-h-8 flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className={`whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.25em] ${p.featured ? "text-accent" : "text-muted"}`}>{p.tag}</span>
                <span className="ml-auto text-right font-mono text-[10.5px] text-muted">{p.duration}</span>
              </div>
              <h3 className="serif mb-4 text-2xl italic text-navy">{p.name}</h3>
              <ul className="mb-6 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink/75">
                    <span aria-hidden className="text-accent">—</span> {pt}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openInquiry(p.type)}
                className={`mt-auto inline-flex min-h-[44px] items-center justify-center rounded-full border px-5 py-2.5 text-[13.5px] font-semibold transition ${p.featured ? "border-transparent bg-navy text-bg hover:opacity-85" : "border-paper2 text-ink hover:border-muted"}`}
              >
                {p.featured ? "Get the free audit →" : "Start the conversation →"}
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      {/* process */}
      <Reveal>
        <div className="mb-14 grid gap-4 rounded-2xl border border-paper2 bg-surface p-6 md:grid-cols-3 md:p-8">
          {STEPS.map(([n, t, d], si) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: si * 0.14, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex gap-4">
              <span className="serif text-3xl italic text-accent">{n}</span>
              <div>
                <p className="text-[14.5px] font-semibold text-ink">{t}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
              </div>
            </motion.div>
          ))}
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
                <motion.span aria-hidden animate={{ rotate: faq === qi ? 45 : 0 }} transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }} className="text-muted">+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {faq === qi && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="overflow-hidden"
                  >
                    <p className="mt-2.5 max-w-3xl pb-1 text-[13.5px] leading-relaxed text-ink/70">{a}</p>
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
