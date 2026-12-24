"use client";

import Reveal from "./Reveal";

/* The commercial layer: what hiring actually looks like. Every claim here is
   true today — fixed-fee first steps, client-owned code, weekly live demos.
   No invented prices: numbers are quoted per proposal. */

const openInquiry = (type: string) => {
  window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

const PLANS = [
  {
    name: "Automation Audit",
    tag: "Start here",
    duration: "1 week · fixed fee",
    type: "Automation Audit",
    featured: true,
    points: [
      "A map of where your team's hours actually go — tools, handoffs, copy-paste",
      "An ROI-ranked list of what to automate first, second, third",
      "A concrete build plan for the top item, priced and scoped",
    ],
  },
  {
    name: "Pilot Build",
    tag: "Prove it",
    duration: "2–3 weeks · fixed fee",
    type: "Business Automation",
    featured: false,
    points: [
      "One workflow shipped end to end — like the live builds on this page",
      "Weekly live demos: you watch it run, like the Lab above",
      "Docs + runbook, code delivered in your repositories",
    ],
  },
  {
    name: "Automation Partner",
    tag: "Scale it",
    duration: "Monthly · build & run",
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
  ["02", "Scoped proposal in 2 business days", "Fixed price, timeline, and exactly what ships."],
  ["03", "Build in the open", "Weekly live demos of working software — never a slide deck."],
];

const SAFE = [
  ["Fixed-fee first steps", "No retainer until something has shipped and you've seen it run."],
  ["You own everything", "Code lands in your repositories, with docs and runbooks included."],
  ["Weekly working demos", "Progress is shown as running software, the same way this site proves itself."],
  ["Honest by design", "Live vs demo, real vs synthetic — labeled on every surface, here and in your build."],
];

const FAQ = [
  ["How do we start?", "With the fixed-fee Automation Audit: one week, a map of your manual hours, and an ROI-ranked build list. If nothing's worth automating, the audit says so."],
  ["What does it cost?", "Audits and pilots are a fixed price quoted in your proposal within two business days of the brief; the Partner engagement is a flat monthly retainer — no hourly meters, no surprises. The audit is the lowest-risk way to get a number."],
  ["Who owns the code?", "You do. Everything ships to your repositories with documentation and runbooks — no lock-in, no black boxes."],
  ["How does remote + timezone work?", "I'm in the Philippines (GMT+8) and work worldwide — async by default, with scheduled overlap for demos and decisions. Everything important lands in writing."],
  ["What happens after handover?", "Docs and runbooks mean your team can run it. If you'd rather not, the Partner engagement keeps me building and maintaining it."],
  ["How small can we start?", "One workflow. The Pilot exists precisely so you can risk two weeks, not a quarter."],
];

export default function Offer() {
  return (
    <section id="offer" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">10 / Working together</p>
        <h2 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          Three ways to <span className="serif-accent">start</span>
        </h2>
        <p className="mb-12 max-w-2xl text-[15.5px] leading-relaxed text-ink/80">
          Everything above runs live — here&apos;s how it becomes yours. Fixed prices, quoted
          in your proposal within two business days; the audit is the lowest-risk first step.
        </p>
      </Reveal>

      {/* engagements */}
      <div className="mb-14 grid gap-5 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div className={`flex h-full flex-col rounded-2xl border bg-surface p-6 transition duration-300 hover:-translate-y-1 ${p.featured ? "border-accent shadow-[0_0_30px_rgb(var(--accent)/0.15)] hover:shadow-[0_0_46px_rgb(var(--accent)/0.24)]" : "border-paper2 hover:border-muted hover:shadow-xl hover:shadow-black/20"}`}>
              <div className="mb-1 flex items-center justify-between">
                <span className={`font-mono text-[10px] uppercase tracking-[0.25em] ${p.featured ? "text-accent" : "text-muted"}`}>{p.tag}</span>
                <span className="font-mono text-[10.5px] text-muted">{p.duration}</span>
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
                className={`mt-auto rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition ${p.featured ? "bg-navy text-bg hover:opacity-85" : "border border-paper2 text-ink hover:border-muted"}`}
              >
                {p.featured ? "Get the audit →" : "Start here →"}
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      {/* process */}
      <Reveal>
        <div className="mb-14 grid gap-4 rounded-2xl border border-paper2 bg-surface p-6 md:grid-cols-3 md:p-8">
          {STEPS.map(([n, t, d]) => (
            <div key={n} className="flex gap-4">
              <span className="serif text-3xl italic text-accent">{n}</span>
              <div>
                <p className="text-[14.5px] font-semibold text-ink">{t}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
              </div>
            </div>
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
          {FAQ.map(([q, a]) => (
            <details key={q} className="group px-6 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2.5 max-w-3xl text-[13.5px] leading-relaxed text-ink/70">{a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
