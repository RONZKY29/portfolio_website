"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import useModalA11y from "./useModalA11y";

type Study = {
  n: string;
  meta: string;
  title: string;
  desc: string;
  tech: string[];
  href: string;
  grad: string;
  badge: string;
  challenge: string;
  solution: string;
  screens: string[];
  img: string;
};

const STUDIES: Study[] = [
  {
    n: "01", meta: "Full-Stack & Data Engineer · Agency Analytics · 2026",
    title: "Brandboard",
    desc: "A complete Amazon brand dashboard with freshness rules, role-based client views, SQP branded-search logic, settlements and agent health — the agency back office, automated.",
    tech: ["SP-API", "Ads API", "Role-based views", "SQP", "Settlements"],
    href: "https://ronzky29.github.io/brandboard/", img: "brandboard",
    grad: "from-indigo-600 to-violet-800", badge: "Interactive demo",
    challenge: "Agencies juggle five dashboards per brand, numbers restate for 48 hours, and clients see internal chaos.",
    solution: "One dashboard with freshness rules (no partial days, not-final flags), role-based client views, SQP branded-search logic and settlement reconciliation.",
    screens: ["Overview · channels, KPIs & December goal", "Products · searchable per-ASIN table", "Agents · status & health"],
  },
  {
    n: "02", meta: "CRM Automation Engineer · Speed-to-Lead · 2026",
    title: "FlowOps Command Center",
    desc: "A speed-to-lead simulator with scored leads, round-robin routing, SLA breach alarms, win-back sequences and tracked demo revenue.",
    tech: ["Lead scoring", "Round-robin routing", "SLA engine", "Win-back"],
    href: "https://ronzky29.github.io/flowops/", img: "flowops",
    grad: "from-orange-600 to-red-800", badge: "Interactive demo",
    challenge: "Slow lead response and inconsistent follow-up can lose opportunities before a rep ever connects.",
    solution: "Leads scored on arrival, routed round-robin (hot → senior), simulated first SMS, SLA breach re-routing and automated win-backs, with demo revenue tracked.",
    screens: ["Speed-to-lead · live inbox & SLA stats", "Routing — who gets it · pipeline", "Automation log · first touch in 53s"],
  },
  {
    n: "03", meta: "Automation Engineer · Reporting · 2026",
    title: "ReportForge",
    desc: "Generate a weekly brand report from shared demo data — pulls, WoW deltas, narrative and insights assembled by pipeline, with download and delivery options.",
    tech: ["Self-writing reports", "WoW deltas", "Slack/Email delivery"],
    href: "https://ronzky29.github.io/reportforge/", img: "reportforge",
    grad: "from-emerald-600 to-teal-800", badge: "Interactive demo",
    challenge: "An analyst loses half a day every week assembling the same report by hand.",
    solution: "A pipeline pulls the demo data, computes WoW deltas, writes the narrative and insights, and prepares delivery or download.",
    screens: ["The engine · pipeline ready", "Generating · steps ticking live", "The report · written & delivered"],
  },
  {
    n: "04", meta: "MCP / AI Engineer · Chat-queryable Data · 2026",
    title: "DataDesk",
    desc: "Ask questions in plain English and inspect the tool calls against the shared synthetic dataset, with a cache for repeat questions.",
    tech: ["MCP server", "AI tool calls", "Smart caching"],
    href: "https://ronzky29.github.io/datadesk/", img: "datadesk",
    grad: "from-violet-600 to-purple-900", badge: "Interactive demo",
    challenge: "Answering 'how did we do last week?' means opening three dashboards and exporting a CSV.",
    solution: "Business data is exposed through AI-callable tools — ask in plain English, watch tool calls run, and repeat questions hit a smart cache.",
    screens: ["Chat · ask your business anything", "Tool calls · answered from live data", "Compare · smart cache, $0 repeats"],
  },
  {
    n: "05", meta: "AI Agent Engineer · Real Executions · 2026",
    title: "OpsPilot AI",
    desc: "An agent operations command center: specialized agents call tools, save memory when configured and queue outreach behind human approval gates — every step logged, every deliverable downloadable.",
    tech: ["Claude tool-use loop", "Approval gates", "Agent memory", "Vercel Cron", "Shared data layer"],
    href: "/opspilot", img: "opspilot",
    grad: "from-violet-700 to-fuchsia-900", badge: "Agent sandbox / live model",
    challenge: "AI demos usually fake the interesting part — the plan, the tool calls, the state. Operators need agents whose every execution is real, inspectable and gated.",
    solution: "A real tool-execution loop (model-planned when a key is present, scripted-plan sandbox otherwise — always labeled), run history and memory (durable storage when configured), approval checkpoints for outreach, a daily cron doing scheduled work, and a cross-app event bus.",
    screens: ["Command center · roster & live console", "A run · real tool calls landing", "Approval queue · human in the loop"],
  },
  {
    n: "06", meta: "Data & AI Analyst · Production · Flagship Growth",
    title: "Multi-channel Data Backbone",
    desc: "Direct marketplace & ads API integrations — Amazon, Walmart, TikTok Shop, Shopify, Meta — pulling daily sales, inventory and refunds into dashboards, Sheets and AI tools.",
    tech: ["Python", "SP-API", "GitHub Actions", "MCP", "Google Sheets"],
    href: "https://insights.flagshipgrowth.com", img: "backbone",
    grad: "from-blue-700 to-indigo-900", badge: "Production case study",
    challenge: "Multiple brands across five channels, each with its own lagging, throttled, restating API.",
    solution: "Direct integrations (no wrappers) on scheduled runners with retries, re-pull windows and alerting — clean datasets landing in dashboards, Sheets and AI tools daily.",
    screens: ["Pipeline map · sources to decisions", "Daily schedule · runs itself", "Delivery · Sheets, reports & MCP chat"],
  },
];

function CaseModal({ s, onClose }: { s: Study; onClose: () => void }) {
  const [slide, setSlide] = useState(0);
  const [full, setFull] = useState(false);
  useModalA11y(true, full ? () => setFull(false) : onClose, full ? "case-light" : "case-panel");
  return (
    <motion.div
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={s.title}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        onClick={(e) => e.stopPropagation()}
        id="case-panel"
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.12] bg-[#0D1420] p-5 sm:p-8 shadow-2xl shadow-black/60"
      >
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/65">{s.n} · {s.meta}</p>
        <h3 className="serif mb-1 mt-2 text-4xl italic text-white">{s.title}</h3>
        <p className="mb-5 text-[13px] text-white/75">{s.desc}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          <a href={s.href} target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-white px-4 py-1.5 text-[12.5px] font-semibold text-black transition hover:opacity-85">
            ⧉ Open Live Build ↗
          </a>
          <span className="rounded-full border border-white/15 px-4 py-1.5 font-mono text-[11px] text-white/75">{s.badge}</span>
          <button onClick={onClose} data-autofocus aria-label="Close case study" className="ml-auto rounded-full border border-white/15 px-4 py-1.5 text-[12.5px] text-white/60 hover:text-white">✕ Close</button>
        </div>

        {/* screens carousel — real captures */}
        <div aria-live="polite" aria-atomic="true" className="relative aspect-video overflow-hidden rounded-xl border border-white/15 bg-[#0D1420]">
          {s.screens.map((_, k) => (
            <button type="button" key={k} onClick={() => setFull(true)} aria-label={`Enlarge ${s.screens[k]}`} tabIndex={k === slide ? 0 : -1} aria-hidden={k !== slide} className={`absolute inset-0 w-full cursor-zoom-in transition-opacity duration-300 ${k === slide ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <Image
                src={`/screens/${s.img}-${k + 1}.jpg`}
                alt={k === slide ? `${s.title} — ${s.screens[k]}` : ""}
                fill sizes="(max-width: 768px) 100vw, 672px"
                quality={88} loading="eager"
                className="object-contain object-center"
              />
            </button>
          ))}
          <button onClick={() => setSlide((slide + s.screens.length - 1) % s.screens.length)} aria-label="Previous screen"
            className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/80">‹</button>
          <button onClick={() => setSlide((slide + 1) % s.screens.length)} aria-label="Next screen"
            className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur hover:bg-black/80">›</button>
          <span className="pointer-events-none absolute bottom-2 left-2 right-2 rounded-md bg-black/75 px-3 py-1 font-mono text-[10px] text-white backdrop-blur sm:bottom-3 sm:left-3 sm:right-auto">
            {s.screens[slide]} · click to enlarge
          </span>
          <span className="absolute right-4 top-3 rounded bg-black/50 px-2 py-0.5 font-mono text-[10px] text-white/90">{slide + 1} / {s.screens.length}</span>
        </div>
        <div className="mt-3 flex gap-2">
          {s.screens.map((sc, i) => (
            <button key={sc} onClick={() => setSlide(i)}
              className={`relative h-12 flex-1 overflow-hidden rounded-md border transition ${i === slide ? "border-white" : "border-white/15 opacity-60 hover:opacity-100"}`} aria-label={sc}>
              <Image src={`/screens/${s.img}-${i + 1}.jpg`} alt="" fill sizes="220px" loading="eager" className="object-cover object-top" />
            </button>
          ))}
        </div>

        {full && (
          <div id="case-light" className="fixed inset-0 z-[220] flex items-center justify-center bg-black/95 p-4" onClick={() => setFull(false)} role="dialog" aria-modal="true" aria-label={`${s.title} — full screen image`}>
            <Image src={`/screens/${s.img}-${slide + 1}.jpg`} alt={`${s.title} — ${s.screens[slide]}`} fill sizes="100vw" quality={92} className="object-contain p-6" />
            <button aria-label="Close full image" data-autofocus onClick={() => setFull(false)}
              className="absolute right-5 top-4 z-10 rounded-full border border-white/30 bg-black/50 px-3.5 py-1.5 text-sm text-white">✕</button>
          </div>
        )}

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-white/65">The challenge</p>
            <p className="text-[13.5px] leading-relaxed text-white/70">{s.challenge}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-white/65">The solution</p>
            <p className="text-[13.5px] leading-relaxed text-white/70">{s.solution}</p>
          </div>
        </div>
        <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-white/65">{s.tech.join("  ·  ")}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [openStudy, setOpenStudy] = useState<Study | null>(null);
  const featured = STUDIES.find(s => s.img === "opspilot")!;
  const rest = STUDIES.filter(s => s !== featured);
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-eyebrow">Selected work</p>
            <h2 className="text-4xl font-bold text-navy md:text-5xl">
              <TextReveal>Systems built</TextReveal> <span className="serif-accent">to work.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Explore five working demonstrations with synthetic business data, and my multi-channel production data-engineering case study.
          </p>
        </div>
      </Reveal>
      <Reveal>
        <article className="project-feature">
          <div className="feature-copy">
            <span className="section-eyebrow">Featured · Agent orchestration</span>
            <h3 className="serif text-4xl italic text-navy md:text-5xl">{featured.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{featured.desc}</p>
            <div className="flex flex-wrap gap-2">
              {featured.tech.map(t => <span key={t} className="project-tag">{t}</span>)}
            </div>
            <div className="mt-2 flex flex-wrap gap-3">
              <button className="signal-primary" onClick={() => setOpenStudy(featured)}>Inspect case study ↗</button>
              <a href="#lab" className="signal-secondary">Try the Lab →</a>
            </div>
          </div>
          <button onClick={() => setOpenStudy(featured)} aria-label="View OpsPilot AI case study" className="project-feature-visual group">
            <div className="project-window-bar"><span/><span/><span/><b>opspilot / command center</b></div>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image src="/screens/opspilot-1.jpg" alt="OpsPilot AI command center screenshot" fill sizes="(max-width: 768px) 100vw, 680px" className="project-preview-image object-cover object-top" />
              <Image src="/screens/opspilot-2.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 680px" className="project-preview-alt object-cover object-top" />
            </div>
            <span className="project-preview-note">Product preview <span aria-hidden>↗</span></span>
          </button>
        </article>
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((s) => (
          <article key={s.n} className="project-card group">
            <button onClick={() => setOpenStudy(s)} className="block h-full w-full text-left" aria-label={`Inspect ${s.title} case study`}>
              <div className="project-card-media">
                <div className="project-window-bar"><span/><span/><span/><b>{s.img}</b></div>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src={`/screens/${s.img}-1.jpg`} alt="" fill sizes="(max-width: 768px) 100vw, 560px" className="project-preview-image object-cover object-top" />
                  <Image src={`/screens/${s.img}-2.jpg`} alt="" fill sizes="(max-width: 768px) 100vw, 560px" className="project-preview-alt object-cover object-top" />
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="project-badge">{s.badge}</span>
                  <span aria-hidden className="project-card-arrow">↗</span>
                </div>
                <h3 className="serif mb-2 text-3xl italic text-navy">{s.title}</h3>
                <p className="mb-3 text-[12px] font-medium text-muted">{s.meta}</p>
                <p className="mb-5 text-[14px] leading-relaxed text-muted">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5">{s.tech.map(t => <span key={t} className="project-tag">{t}</span>)}</div>
              </div>
            </button>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {openStudy && <CaseModal s={openStudy} onClose={() => setOpenStudy(null)} />}
      </AnimatePresence>
    </section>
  );
}
