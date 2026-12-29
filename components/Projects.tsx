"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Portal from "./Portal";
import Icon from "./Icon";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import useModalA11y from "./useModalA11y";
import { EASE } from "../lib/motion";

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
  stat?: string;
  statLabel?: string;
  model?: string;
  hook: string;
  repo?: string;
};

const STUDIES: Study[] = [
  {
    n: "01", meta: "Independent Contractor · Production · Flagship Growth",
    title: "Multi-channel Data Backbone",
    hook: "Five channels in. One truth out.",
    desc: "Direct marketplace & ads API integrations — Amazon, Walmart, TikTok Shop, Shopify, Meta — pulling daily sales, inventory and refunds into dashboards, Sheets and AI tools.",
    tech: ["Python", "SP-API", "GitHub Actions", "MCP", "Google Sheets"],
    href: "https://insights.flagshipgrowth.com", img: "backbone", stat: "5→1", statLabel: "channels into one truth",
    model: "In production: five sales channels reconciled into one morning number, daily, unattended — the manual version of this is someone's entire morning.",
    grad: "from-blue-700 to-indigo-900", badge: "In production · client work",
    challenge: "Multiple brands across five channels, each with its own lagging, throttled, restating API.",
    solution: "Direct integrations (no wrappers) on scheduled runners with retries, re-pull windows and alerting — clean datasets landing in dashboards, Sheets and AI tools daily.",
    screens: ["Pipeline map · sources to decisions", "Daily schedule · runs itself", "Delivery · Sheets, reports & MCP chat"],
  },
  {
    n: "02", meta: "Full-Stack & Data Engineer · Agency Analytics · 2026",
    title: "Brandboard",
    hook: "Every channel. One clear view.", repo: "https://github.com/RONZKY29/brandboard",
    desc: "A complete Amazon brand dashboard with freshness rules, role-based client views, SQP branded-search logic, settlements and agent health — the agency back office, automated.",
    tech: ["SP-API", "Ads API", "Role-based views", "SQP", "Settlements"],
    href: "https://ronzky29.github.io/brandboard/", img: "brandboard", stat: "03", statLabel: "views: owner · manager · client",
    grad: "from-indigo-600 to-violet-800", badge: "Live replica ↗",
    challenge: "Agencies juggle five dashboards per brand, numbers restate for 48 hours, and clients see internal chaos.",
    solution: "One dashboard with freshness rules (no partial days, not-final flags), role-based client views, SQP branded-search logic and settlement reconciliation.",
    screens: ["Overview · channels, KPIs & December goal", "Products · searchable per-ASIN table", "Agents · status & health"],
  },
  {
    n: "03", meta: "CRM Automation Engineer · Speed-to-Lead · 2026",
    title: "FlowOps Command Center",
    hook: "The robot answers in 40 seconds.", repo: "https://github.com/RONZKY29/flowops",
    desc: "Leads scored, routed and texted in under a minute; SLA breach alarms re-route to the next rep; win-back sequences rescue the 40% that go quiet — with revenue protected counted live.",
    tech: ["Lead scoring", "Round-robin routing", "SLA engine", "Win-back"],
    href: "https://ronzky29.github.io/flowops/", img: "flowops", stat: "<50s", statLabel: "first SMS on a new lead · simulated live",
    model: "Replying in under a minute instead of hours is the difference between a conversation and a cold lead. The demo counts protected revenue live; the free audit models it on your lead flow.",
    grad: "from-orange-600 to-red-800", badge: "Live replica ↗",
    challenge: "78% of customers buy from whoever answers first — the average business takes 47 minutes.",
    solution: "Leads scored on arrival, routed round-robin (hot → senior), first SMS in 20–50 seconds, SLA breach re-routing and automated win-backs, with revenue protected counted live.",
    screens: ["Speed-to-lead · live inbox & SLA stats", "Routing — who gets it · pipeline", "Automation log · every first touch inside a minute"],
  },
  {
    n: "04", meta: "Automation Engineer · Reporting · 2026",
    title: "ReportForge",
    hook: "Nobody wrote this report. It wrote itself.", repo: "https://github.com/RONZKY29/reportforge",
    desc: "Watch a Monday-morning brand report write itself in about eight seconds — pulls, WoW deltas, narrative and insights assembled by pipeline, then emailed, Slacked or downloaded.",
    tech: ["Self-writing reports", "WoW deltas", "Slack/Email delivery"],
    href: "https://ronzky29.github.io/reportforge/", img: "reportforge", stat: "~8s", statLabel: "Monday report, written · measured",
    model: "A 2-hour Monday report, automated, returns ≈100 analyst hours a year per brand (2h × 52 weeks). Your numbers will differ — the free audit does this math on your actual workflows.",
    grad: "from-emerald-600 to-teal-800", badge: "Live replica ↗",
    challenge: "An analyst loses half a day every week assembling the same report by hand.",
    solution: "A pipeline pulls the data, computes WoW deltas, writes the narrative and insights, and delivers by email or Slack — about eight seconds instead of 3.5 hours.",
    screens: ["The engine · pipeline ready", "Generating · steps ticking live", "The report · written & delivered"],
  },
  {
    n: "05", meta: "AI Agent Engineer · Real Executions · 2026",
    title: "OpsPilot AI",
    hook: "Real agents. Real approvals. Real deliverables.", repo: "https://github.com/RONZKY29/portfolio_website",
    desc: "An agent operations command center: specialized agents genuinely plan, call tools, persist memory and queue outreach behind human approval gates — every step logged, every deliverable downloadable.",
    tech: ["Claude tool-use loop", "Approval gates", "Agent memory", "Vercel Cron", "Shared data layer"],
    href: "/opspilot", img: "opspilot", stat: "05", statLabel: "real agents on one console",
    grad: "from-violet-700 to-fuchsia-900", badge: "Live · real agents ↗",
    challenge: "AI demos usually fake the interesting part — the plan, the tool calls, the state. Operators need agents whose every execution is real, inspectable and gated.",
    solution: "A real tool-execution loop (model-planned when a key is present, scripted-plan sandbox otherwise — always labeled), persistent run history and memory, approval checkpoints for outreach, a daily cron doing scheduled work, and a cross-app event bus.",
    screens: ["Command center · roster & live console", "A run · real tool calls landing", "Approval queue · human in the loop"],
  },
  {
    n: "06", meta: "MCP / AI Engineer · Chat-queryable Data · 2026",
    title: "DataDesk",
    hook: "No dashboard. No SQL. Just ask.", repo: "https://github.com/RONZKY29/datadesk",
    desc: "Ask your business anything in plain English and watch the MCP tool calls answer from live data — with a smart cache that makes repeat questions instant and free.",
    tech: ["MCP server", "AI tool calls", "Smart caching"],
    href: "https://ronzky29.github.io/datadesk/", img: "datadesk", stat: "0 SQL", statLabel: "plain-English answers, tools visible",
    grad: "from-violet-600 to-purple-900", badge: "Live replica ↗",
    challenge: "Answering 'how did we do last week?' means opening three dashboards and exporting a CSV.",
    solution: "An MCP server exposes live business data as AI-callable tools — ask in plain English, watch the tool calls run, and repeat questions hit a smart cache for free.",
    screens: ["Chat · ask your business anything", "Tool calls · answered from live data", "Compare · smart cache, $0 repeats"],
  },
  {
    n: "07", meta: "Automation Engineer · Scheduling · 2026",
    title: "BookFlow",
    hook: "Bookings that rescue themselves.", repo: "https://github.com/RONZKY29/bookflow",
    desc: "Book a slot and watch the machine take over: instant confirmation, reminders at T-24h and T-2h, and a rescue sequence that rebooks no-shows automatically. The pattern ships in GoHighLevel, Calendly + Zapier, or a custom build.",
    tech: ["GoHighLevel", "Calendly + Zapier", "SMS reminders", "No-show rescue"],
    href: "https://ronzky29.github.io/bookflow/", img: "bookflow", stat: "6%", statLabel: "no-show rate · illustrative, was 18%",
    model: "Reminder sequences typically cut no-shows by half or more; for a business doing 40 appointments a week, that's hours of staff chasing gone. The free audit models it on your calendar.",
    grad: "from-teal-600 to-emerald-800", badge: "Live replica ↗",
    challenge: "No-shows eat 15–20% of appointment businesses' calendars, and staff burn hours confirming by hand.",
    solution: "One booking triggers the whole chain — confirmation, two timed reminders with one-tap reschedule, attendance tracking, and an automatic rescue offer when someone misses.",
    screens: ["Book a slot · live form", "Timeline · reminders firing", "No-show · rescued & rebooked"],
  },
  {
    n: "08", meta: "Automation Engineer · Cash Flow · 2026",
    title: "DueChaser",
    hook: "Invoices that chase themselves.", repo: "https://github.com/RONZKY29/duechaser",
    desc: "A daily sweep checks the ledger: friendly nudge at day 3, firm reminder at day 7, call task at day 14 — and the moment a payment lands, the sequence stops. Works with QuickBooks, Xero or Stripe via Zapier, Make or n8n.",
    tech: ["QuickBooks / Stripe", "Zapier / Make / n8n", "Escalation logic"],
    href: "https://ronzky29.github.io/duechaser/", img: "duechaser", stat: "24d", statLabel: "days sales outstanding · illustrative, was 41",
    model: "Getting paid two weeks sooner is working capital, not revenue — but for most small businesses it feels like a raise. The free audit maps your receivables flow first.",
    grad: "from-amber-600 to-orange-800", badge: "Live replica ↗",
    challenge: "Owners hate chasing money, so invoices age — and the awkward 'please ignore if already paid' email makes it worse.",
    solution: "Payment-aware escalation: tone-tested reminders at day 3, 7 and 14, a human call task only when automation runs out, and instant stop on payment with a thank-you receipt.",
    screens: ["Ledger · aging invoices", "Sweep · sequences firing", "Paid · sequence stops itself"],
  },
  {
    n: "09", meta: "AI Engineer · Lead Capture · 2026",
    title: "FrontDesk",
    hook: "A receptionist that never sleeps.", repo: "https://github.com/RONZKY29/frontdesk",
    desc: "A website chat receptionist that answers from the business's own knowledge base, captures the lead mid-conversation and books the appointment — then hands a tidy record to GoHighLevel, HubSpot or any CRM.",
    tech: ["AI chat widget", "Knowledge base", "GoHighLevel / HubSpot handoff"],
    href: "https://ronzky29.github.io/frontdesk/", img: "frontdesk", stat: "24/7", statLabel: "inquiries answered · leads captured in-chat",
    model: "After-hours inquiries are usually voicemail — and most never call back. A receptionist that answers, captures and books at 11pm converts traffic a business already paid for.",
    grad: "from-violet-600 to-purple-800", badge: "Live replica ↗",
    challenge: "Visitors ask questions at night and on weekends; by morning they've booked with whoever answered.",
    solution: "A scripted-path demo of the production pattern: an LLM grounded in the business's real docs answers questions, captures name and email in-chat, books against live availability, and pushes the lead plus transcript to the CRM.",
    screens: ["The widget · installed on a client site", "The conversation · answer, capture, book", "The handoff · lead lands in the CRM"],
  },
];

const INQUIRY_TYPE: Record<string, string> = {
  Brandboard: "Dashboard & Reporting",
  "FlowOps Command Center": "CRM System",
  ReportForge: "Business Automation",
  DataDesk: "AI / MCP Build",
  "OpsPilot AI": "AI / MCP Build",
  BookFlow: "Business Automation",
  DueChaser: "Business Automation",
  FrontDesk: "AI / MCP Build",
  "Multi-channel Data Backbone": "Business Automation",
};

function CaseModal({ s, onClose }: { s: Study; onClose: () => void }) {
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(0);
  const [full, setFull] = useState(false);
  const touchX = useRef<number | null>(null);
  useModalA11y(true, full ? () => setFull(false) : onClose, full ? "case-light" : "case-panel");
  const go = (d: number) => { setDir(d); setSlide((v) => (v + d + s.screens.length) % s.screens.length); };
  const jump = (i: number) => { setDir(i > slide ? 1 : -1); setSlide(i); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.screens.length]);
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
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-paper2 bg-surface p-8 shadow-2xl shadow-black/30"
      >
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{s.n} · {s.meta}</p>
        <h3 className="serif mb-1 mt-2 text-4xl italic text-navy">{s.title}</h3>
        <p className="mb-5 text-[13px] text-muted">{s.desc}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          <a href={s.href} target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-navy px-4 py-1.5 text-[12.5px] font-semibold text-bg transition hover:opacity-85">
            <Icon name="external" size={12} /> {s.repo ? "Open Live Build" : "Production site — client login"}
          </a>
          {s.repo && (
            <a href={s.repo} target="_blank" rel="noopener noreferrer"
              className="rounded-full border border-paper2 px-4 py-1.5 text-[12.5px] text-ink/80 transition hover:border-muted hover:text-navy">
              <Icon name="external" size={11} /> View source
            </a>
          )}
          <span className="rounded-full border border-paper2 px-4 py-1.5 font-mono text-[11px] text-muted">{s.badge}</span>
          <button onClick={onClose} data-autofocus aria-label="Close case study" className="ml-auto rounded-full border border-paper2 px-4 py-1.5 text-[12.5px] text-muted hover:text-navy"><Icon name="close" size={11} /> Close</button>
        </div>

        {/* screens carousel — real captures; direction-aware, keyboard & swipe */}
        <motion.div
          layoutId={`case-visual-${s.n}`}
          transition={{ layout: { duration: 0.36, ease: [0.21, 0.47, 0.32, 0.98] } }}
          style={{ borderRadius: 12 }}
          aria-live="polite" aria-atomic="true"
          className="relative h-64 overflow-hidden rounded-xl border border-white/10 bg-black/40 md:h-80"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 42) go(dx < 0 ? 1 : -1);
          }}
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={slide}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: d > 0 ? "16%" : d < 0 ? "-16%" : 0, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d > 0 ? "-12%" : "12%", opacity: 0 }),
              }}
              initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.32, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="absolute inset-0"
            >
              <Image
                src={`/screens/${s.img}-${slide + 1}.jpg`}
                alt={`${s.title} — ${s.screens[slide]}`}
                fill sizes="(max-width: 768px) 100vw, 672px"
                quality={88}
                className="cursor-zoom-in object-cover object-top"
                onClick={() => setFull(true)}
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-3 right-3 z-10 flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous screen"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80">‹</button>
            <button onClick={() => go(1)} aria-label="Next screen"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80">›</button>
          </div>
          <span className="absolute bottom-3 left-3 max-w-[calc(100%-7rem)] truncate rounded-full bg-black/60 px-3 py-1 font-mono text-[10.5px] text-white backdrop-blur">
            {s.screens[slide]} · click to enlarge
          </span>
          <span className="absolute right-4 top-3 rounded bg-black/50 px-2 py-0.5 font-mono text-[10px] text-white/90">{slide + 1} / {s.screens.length}</span>
        </motion.div>
        <div className="mt-3 flex gap-2">
          {s.screens.map((sc, i) => (
            <button key={sc} onClick={() => jump(i)}
              className={`relative h-12 flex-1 overflow-hidden rounded-md border transition ${i === slide ? "border-accent" : "border-white/15 opacity-60 hover:opacity-100"}`} aria-label={sc}>
              <Image src={`/screens/${s.img}-${i + 1}.jpg`} alt="" fill sizes="220px" className="object-cover object-top" />
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">The challenge</p>
            <p className="text-[13.5px] leading-relaxed text-ink/85">{s.challenge}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">The solution</p>
            <p className="text-[13.5px] leading-relaxed text-ink/85">{s.solution}</p>
          </div>
        </div>
        {s.model && (
          <p className="mt-5 rounded-xl border border-paper2 bg-bg px-4 py-3 text-[12.5px] leading-relaxed text-ink/85">
            <span className="mb-1 block font-mono text-[9.5px] uppercase tracking-wider text-muted">business outcome — modeled with stated assumptions, not a client result</span>
            {s.model}
          </p>
        )}
        <p className="mt-6 border-t border-paper2 pt-4 font-mono text-[11px] text-muted">{s.tech.join("  ·  ")}</p>
        <button
          onClick={() => {
            onClose();
            window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type: INQUIRY_TYPE[s.title] ?? "Business Automation" } }));
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-5 w-full rounded-full bg-navy py-3 text-[13.5px] font-bold text-bg transition hover:opacity-85"
        >
          Want this running on your business? → Start a project
        </button>
      </motion.div>

      {full && (
        <div id="case-light" className="fixed inset-0 z-[220] flex items-center justify-center bg-black/95 p-4" onClick={(e) => { e.stopPropagation(); setFull(false); }} role="dialog" aria-modal="true" aria-label={`${s.title} — full screen image`}>
          <Image src={`/screens/${s.img}-${slide + 1}.jpg`} alt={`${s.title} — ${s.screens[slide]}`} fill sizes="100vw" quality={92} className="object-contain p-6" />
          <button aria-label="Close full image" data-autofocus onClick={() => setFull(false)}
            className="absolute right-5 top-4 z-10 rounded-full border border-white/30 bg-black/50 px-3.5 py-1.5 text-sm text-white"><Icon name="close" size={13} /></button>
        </div>
      )}
    </motion.div>
  );
}

const CATS = ["All", "Data & Reporting", "CRM & Operations", "AI & Intelligent Systems"] as const;
type Cat = (typeof CATS)[number];

const CAT_OF: Record<string, Cat> = {
  Brandboard: "Data & Reporting",
  ReportForge: "Data & Reporting",
  "FlowOps Command Center": "CRM & Operations",
  BookFlow: "CRM & Operations",
  DueChaser: "CRM & Operations",
  DataDesk: "AI & Intelligent Systems",
  FrontDesk: "AI & Intelligent Systems",
};

/* short blurbs for the featured cards — no truncation */
const FEAT_BLURB: Record<string, string> = {
  "Multi-channel Data Backbone": "Five commerce and advertising APIs power a unified reporting pipeline for dashboards, spreadsheets and AI tools.",
  "OpsPilot AI": "Specialized agents execute tasks, log tool calls and queue actions for human approval.",
};

/* short one-to-two-sentence blurbs for the compact library cards */
const BLURB: Record<string, string> = {
  Brandboard: "A complete Amazon brand dashboard: freshness rules, role-based client views, SQP logic and settlements.",
  "FlowOps Command Center": "Leads scored, routed and texted in under a minute, with SLA alarms and automated win-backs.",
  ReportForge: "A Monday-morning brand report that writes itself in about eight seconds, then emails or Slacks itself out.",
  DataDesk: "Ask your business anything in plain English and watch MCP tool calls answer from live data.",
  BookFlow: "Instant confirmations, timed reminders and a rescue sequence that rebooks no-shows automatically.",
  DueChaser: "Payment-aware invoice chasing: nudge at day 3, firm at day 7, call task at day 14 — stops when paid.",
  FrontDesk: "A website chat receptionist that answers from a knowledge base, captures the lead and books mid-chat.",
};

function CardActions({ s, onOpen, compact }: { s: Study; onOpen: () => void; compact?: boolean }) {
  const size = compact ? "px-3 py-1.5 text-[11.5px]" : "px-4 py-2 text-[12.5px]";
  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={onOpen} className={`rounded-full bg-navy font-semibold text-bg transition hover:opacity-85 ${size}`}>
        View case study
      </button>
      <a
        href={s.href}
        target={s.href.startsWith("/") ? undefined : "_blank"}
        rel="noopener noreferrer"
        className={`rounded-full border border-paper2 text-ink/80 transition hover:border-muted hover:text-navy ${size}`}
      >
        <Icon name="external" size={10} /> {s.repo ? "Open live demo" : "Production site"}
      </a>
    </div>
  );
}

/* §02 — recreated workflow vignettes for the two featured systems: honest
   miniature demonstrations in the site's own synthetic-data language, played
   over the screenshot on hover (desktop) or tap (touch). They mount only
   while active, so nothing loops off-screen. */

function useTick(steps: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % steps), ms);
    return () => clearInterval(t);
  }, [steps, ms]);
  return i;
}

function MiniBackbone() {
  const t = useTick(6, 800); // ~4.8s cycle
  const chans = ["AMZ", "WMT", "TTS", "SHP", "META"];
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2.5 bg-[#070b13]/95 px-5 font-mono text-[10px]">
      <div className="flex gap-1.5">
        {chans.map((c, k) => (
          <span key={c} className={`flex-1 rounded border px-1 py-1 text-center transition-colors duration-300 ${t >= 1 && k <= t + 1 ? "border-[#4D9FFF]/60 text-[#cfe2ff]" : "border-white/15 text-white/45"}`}>{c}</span>
        ))}
      </div>
      <div className="flex items-center gap-2 text-white/60">
        <span>normalize ▸ postgres</span>
        <span className="relative h-1 flex-1 overflow-hidden rounded bg-white/10">
          <motion.span className="absolute inset-y-0 left-0 rounded bg-[#4D9FFF]/80" animate={{ width: t >= 2 ? "100%" : "6%" }} transition={{ duration: 0.7, ease: "easeOut" }} />
        </span>
      </div>
      <div className="flex items-center justify-between text-white/70">
        <span className={t >= 3 ? "text-emerald-400" : ""}>✓ Sheets</span>
        <span className={t >= 4 ? "text-emerald-400" : ""}>✓ Dashboards</span>
        <span className={t >= 4 ? "text-emerald-400" : ""}>✓ MCP chat</span>
      </div>
      <motion.p animate={{ opacity: t >= 5 ? 1 : 0.25 }} className="text-[11px] font-semibold text-white">
        one morning number · <span className="text-[#8fc1ff]">$42,801</span> <span className="text-white/50">· synthetic demo</span>
      </motion.p>
    </div>
  );
}

function MiniOps() {
  const t = useTick(6, 850); // ~5.1s cycle
  const rows = [
    ["→ query_sales({days:14}) · 3ms", 1],
    ["→ draft_outreach(2 contacts) · queued", 2],
    ["⏸ awaiting human approval…", 3],
    ["✓ approved — action logged", 4],
  ] as const;
  return (
    <div className="flex h-full w-full flex-col justify-center gap-1.5 bg-[#070b13]/95 px-5 font-mono text-[10.5px]">
      <p className="text-white/55">DATA ANALYST — live tool calls</p>
      {rows.map(([l, at]) => (
        <p key={l} className={`rounded border border-white/10 px-2 py-1 transition-colors duration-300 ${t >= at ? (at === 4 ? "text-emerald-400" : at === 3 ? "text-amber-300/90" : "text-[#cfe2ff]") : "text-white/30"}`}>{l}</p>
      ))}
      <motion.p animate={{ opacity: t >= 5 ? 1 : 0.25 }} className="text-white/80">every step genuine · scripted demo plan</motion.p>
    </div>
  );
}

const VIGNETTES: Record<string, () => JSX.Element> = {
  "Multi-channel Data Backbone": MiniBackbone,
  "OpsPilot AI": MiniOps,
};

function Preview({
  s, h, onOpen, dir = "up", light = false, live = false, onHover,
}: {
  s: Study; h: string; onOpen: () => void; dir?: "left" | "right" | "up"; light?: boolean; live?: boolean; onHover?: (on: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const Vig = VIGNETTES[s.title];
  const clipFrom = dir === "left" ? "inset(0% 100% 0% 0%)" : dir === "right" ? "inset(0% 0% 0% 100%)" : "inset(100% 0% 0% 0%)";
  return (
    <motion.button
      layoutId={`case-visual-${s.n}`}
      transition={{ layout: { duration: 0.36, ease: EASE } }}
      style={{ borderRadius: 0 }}
      onClick={onOpen}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px", `${((e.clientX - r.left) / r.width) * 100}%`);
        e.currentTarget.style.setProperty("--py", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
      aria-label={`${s.title} — view case study`}
      className={`group relative block w-full overflow-hidden text-left ${h}`}
    >
      {/* directional clip-mask reveal on first view */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: clipFrom }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <Image src={`/screens/${s.img}-1.jpg`} alt="" fill sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
        <span aria-hidden className={`absolute inset-0 bg-gradient-to-t ${s.grad} opacity-[0.06]`} />
        <span aria-hidden className={`absolute inset-0 bg-gradient-to-t ${light ? "from-black/20" : "from-black/45"} via-transparent to-transparent`} />
      </motion.div>
      {/* recreated workflow preview, mounted only while active */}
      {Vig && (
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 z-[4] block" initial={false} animate={{ opacity: live ? 1 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
          {live && <Vig />}
        </motion.span>
      )}
      {/* cursor-reactive lighting */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--px,50%) var(--py,50%), rgba(255,255,255,0.13), transparent 65%)" }}
      />
      {s.stat && (
        <span className="absolute bottom-2.5 left-3.5 z-[5]">
          <span className="block font-mono text-[23px] font-bold leading-none text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">{s.stat}</span>
          <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.15em] text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">{s.statLabel}</span>
        </span>
      )}
      <span className="absolute right-3 top-3 z-[5] rounded-full bg-black/40 px-3 py-1 font-mono text-[10px] text-white backdrop-blur">{s.badge}</span>
    </motion.button>
  );
}

/* §02 — featured card: layered parallax tilt (≤ ~3.5°), hover/tap-driven
   workflow preview, lighter scrim so the capture reads. */
function FeaturedCard({
  s, i, live, setLive, canAnimate, onOpen,
}: {
  s: Study; i: number; live: boolean; setLive: (on: boolean) => void; canAnimate: boolean; onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  const tx = useMotionValue(0.5);
  const ty = useMotionValue(0.5);
  const sx = useSpring(tx, { stiffness: 160, damping: 20 });
  const sy = useSpring(ty, { stiffness: 160, damping: 20 });
  const rotX = useTransform(sy, [0, 1], [3.2, -3.2]);
  const rotY = useTransform(sx, [0, 1], [-3.5, 3.5]);
  const hasVig = !!VIGNETTES[s.title];
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ delay: i * 0.1, duration: 0.42, ease: EASE }}
      style={{ perspective: 1100 }}
    >
      <motion.div
        style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          tx.set((e.clientX - r.left) / r.width);
          ty.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { tx.set(0.5); ty.set(0.5); }}
        className="relative overflow-hidden rounded-2xl border border-paper2 bg-surface transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/30"
      >
        <div className="relative">
          <Preview
            s={s}
            h="h-52 md:h-60"
            dir={i === 0 ? "left" : "right"}
            light
            live={live && canAnimate}
            onHover={(on) => !reduce && setLive(on)}
            onOpen={onOpen}
          />
          {hasVig && (
            <button
              type="button"
              onClick={() => setLive(!live)}
              className="absolute bottom-2.5 right-3 z-[6] rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] text-white backdrop-blur [@media(hover:hover)]:hidden"
              aria-pressed={live}
              aria-label={live ? "Pause workflow preview" : "Play workflow preview"}
            >
              {live ? "■ pause" : "▶ preview"}
            </button>
          )}
        </div>
        <div className="p-6">
          <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">{s.n} · {s.meta}</p>
          <h3 className="serif mb-1 text-2xl italic text-navy">{s.title}</h3>
          <p className="mb-2 text-[14.5px] font-semibold leading-snug text-ink">{s.hook}</p>
          <p className="mb-4 text-[13px] leading-relaxed text-muted">{FEAT_BLURB[s.title] ?? s.desc}</p>
          <CardActions s={s} onOpen={onOpen} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [openStudy, setOpenStudy] = useState<Study | null>(null);
  const [cat, setCat] = useState<Cat>("All");
  const [expanded, setExpanded] = useState(false);
  /* one workflow preview at a time, and only while the grid is on screen */
  const [live, setLive] = useState<number | null>(null);
  const featRef = useRef<HTMLDivElement>(null);
  const featInView = useInView(featRef, { margin: "-15% 0px" });

  const featured = [STUDIES[0], STUDIES[4]];
  const library = STUDIES.filter((_, i) => i !== 0 && i !== 4);
  const filtered = cat === "All" ? library : library.filter((s) => CAT_OF[s.title] === cat);
  const visible = cat === "All" && !expanded ? filtered.slice(0, 3) : filtered;
  const hidden = filtered.length - visible.length;

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">02 / Selected Work</p>
        <h2 className="mb-4 text-4xl font-bold text-navy md:text-5xl">
          <TextReveal>Selected</TextReveal> <span className="serif-accent">case studies</span>
        </h2>
        <p className="mb-10 max-w-xl text-sm text-muted">
          Nine projects — eight are clickable live demos, and the first is the production
          system I run for a client (login-gated), shown here as a case study.
        </p>
      </Reveal>

      {/* two flagship builds, side by side */}
      <div ref={featRef} className="grid gap-6 md:grid-cols-2">
        {featured.map((s, i) => (
          <FeaturedCard
            key={s.n}
            s={s}
            i={i}
            live={live === i}
            setLive={(on) => setLive(on ? i : null)}
            canAnimate={featInView}
            onOpen={() => setOpenStudy(s)}
          />
        ))}
      </div>

      {/* project library — compact, filterable */}
      <div className="mt-10">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <p className="mr-2 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">Project library · {filtered.length} {cat === "All" ? (expanded ? "projects" : "more") : filtered.length === 1 ? "project" : "projects"}</p>
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => { setCat(c); setExpanded(false); }}
              aria-pressed={cat === c}
              className={`rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-colors ${cat === c ? "border-accent/50 bg-accent/10 text-ink" : "border-paper2 text-muted hover:border-muted hover:text-ink"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((s, i) => (
              <motion.div
                key={s.n}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
                transition={{ delay: i * 0.04, duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="flex flex-col overflow-hidden rounded-2xl border border-paper2 bg-surface transition duration-300 hover:-translate-y-[4px] hover:shadow-xl hover:shadow-black/25"
              >
                <Preview s={s} h="h-36" onOpen={() => setOpenStudy(s)} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">{s.n} · {CAT_OF[s.title]}</p>
                  <h3 className="serif mb-1 text-xl italic text-navy">{s.title}</h3>
                  <p className="mb-3 flex-1 text-[12.5px] leading-relaxed text-muted">{BLURB[s.title] ?? s.hook}</p>
                  <CardActions s={s} onOpen={() => setOpenStudy(s)} compact />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {cat === "All" && hidden > 0 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setExpanded(true)}
              className="rounded-full border border-paper2 px-6 py-2.5 text-[12.5px] font-medium text-ink/85 transition hover:border-muted hover:text-navy"
            >
              Explore all {library.length} projects <span className="font-mono text-muted">· {hidden} more</span>
            </button>
          </div>
        )}
        {cat === "All" && expanded && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setExpanded(false)}
              className="rounded-full border border-paper2 px-6 py-2.5 text-[12.5px] text-muted transition hover:border-muted hover:text-navy"
            >
              Show fewer
            </button>
          </div>
        )}
      </div>

      <Portal>
        <AnimatePresence>
          {openStudy && <CaseModal s={openStudy} onClose={() => setOpenStudy(null)} />}
        </AnimatePresence>
      </Portal>
    </section>
  );
}
