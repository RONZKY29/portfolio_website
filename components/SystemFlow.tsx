"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { TECH_ICONS } from "./techIcons";

/* Signature piece: the end-to-end pipeline as a live data-flow visualization.
   Edges are measured from the real node positions (ResizeObserver), drawn as
   SVG, and animated with packets via SMIL animateMotion — realtime, no video.
   Reduced motion: edges render static, packets are not mounted. */

type Stage = {
  n: string;
  name: string;
  glyph: string;
  blurb: string;
  detail: string;
  tech: string[];
  icons: string[];
  builds: { title: string; href: string }[];
};

const STAGES: Stage[] = [
  {
    n: "01", name: "Data Sources", glyph: "⛁",
    blurb: "Amazon · Walmart · TikTok Shop · Shopify · Meta · CRMs",
    detail:
      "Every system starts at the raw truth: marketplace APIs, store backends, ad platforms and CRMs. No exports, no copy-paste — the source systems are wired in directly.",
    tech: ["Amazon SP-API", "Walmart API", "Shopify", "Meta", "HubSpot / GHL"],
    icons: ["hubspot"],
    builds: [
      { title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com" },
      { title: "FlowOps", href: "https://ronzky29.github.io/flowops/" },
    ],
  },
  {
    n: "02", name: "API Integrations", glyph: "⇄",
    blurb: "Raw REST clients · OAuth/LWA refresh · throttle-aware retries",
    detail:
      "Wrapper-free API clients with automatic token refresh, rate-limit backoff and day-window batching — built to survive flaky endpoints and run unattended.",
    tech: ["Python", "REST", "OAuth 2.0 / LWA", "Retry & backoff"],
    icons: ["python"],
    builds: [{ title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com" }],
  },
  {
    n: "03", name: "Processing", glyph: "⚙",
    blurb: "Normalize · validate · dedupe · reconcile",
    detail:
      "Raw payloads become clean, typed records: currency and date normalization, duplicate-report reconciliation, and validation gates that quarantine bad data instead of publishing it.",
    tech: ["Python", "Typed schemas", "Data checks"],
    icons: ["python", "typescript"],
    builds: [
      { title: "Brandboard", href: "https://ronzky29.github.io/brandboard/" },
      { title: "ReportForge", href: "https://ronzky29.github.io/reportforge/" },
    ],
  },
  {
    n: "04", name: "Central Storage", glyph: "▣",
    blurb: "Postgres marts · idempotent upserts · history kept",
    detail:
      "One queryable home per business: reporting marts with idempotent upserts, so re-runs never duplicate and history never disappears. The single source every surface reads from.",
    tech: ["PostgreSQL", "Upsert pipelines", "File lake"],
    icons: ["postgresql"],
    builds: [{ title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com" }],
  },
  {
    n: "05", name: "AI & Automation", glyph: "✳",
    blurb: "MCP servers · agents · scheduled jobs",
    detail:
      "The data becomes conversational and self-acting: MCP servers expose it to AI assistants as tools, scheduled agents write the reports, and automations fire on the numbers.",
    tech: ["MCP", "Claude / LLM apps", "Agent tool loops", "Vercel Cron"],
    icons: ["claude", "githubactions"],
    builds: [
      { title: "OpsPilot AI", href: "/opspilot" },
      { title: "DataDesk", href: "https://ronzky29.github.io/datadesk/" },
    ],
  },
  {
    n: "06", name: "Insights & Delivery", glyph: "◳",
    blurb: "Dashboards · weekly reports · chat answers · Sheets",
    detail:
      "Where the business actually lives: dashboards, Sheets that update themselves, weekly reports that write themselves, and plain-English answers in chat. Decisions, not CSVs.",
    tech: ["Next.js dashboards", "Google Sheets API", "Email / Slack"],
    icons: ["react", "googlesheets"],
    builds: [
      { title: "Brandboard", href: "https://ronzky29.github.io/brandboard/" },
      { title: "OpsPilot AI", href: "/opspilot" },
    ],
  },
];

export default function SystemFlow() {
  const [open, setOpen] = useState(0);
  const [edges, setEdges] = useState<string[]>([]);
  const [motionOn, setMotionOn] = useState(false);
  const [walking, setWalking] = useState(false);
  const [inView, setInView] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const s = STAGES[open];
  const select = (index: number) => { setWalking(false); setOpen(index); };
  useEffect(() => {
    if (!walking) return;
    if (open >= STAGES.length - 1) { setWalking(false); return; }
    const timer = window.setTimeout(() => setOpen(i => i + 1), 2600);
    return () => window.clearTimeout(timer);
  }, [walking, open]);
  useEffect(() => {
    if (!wrapRef.current || !("IntersectionObserver" in window)) { setInView(true); return; }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setMotionOn(!mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    const calc = () => {
      const w = wrapRef.current;
      if (!w) return;
      const nodes = Array.from(w.querySelectorAll<HTMLElement>("[data-flow-node]"));
      if (nodes.length < 2) { setEdges([]); return; }
      const pts = nodes.map((n) => ({
        cx: n.offsetLeft + n.offsetWidth / 2,
        cy: n.offsetTop + n.offsetHeight / 2,
        left: n.offsetLeft,
        right: n.offsetLeft + n.offsetWidth,
        top: n.offsetTop,
        bottom: n.offsetTop + n.offsetHeight,
      }));
      const es: string[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        if (Math.abs(a.cy - b.cy) < 10) {
          es.push(`M ${a.right - 4} ${a.cy} L ${b.left + 4} ${b.cy}`);
        } else {
          es.push(`M ${a.cx} ${a.bottom - 4} C ${a.cx} ${a.bottom + 26}, ${b.cx} ${b.top - 26}, ${b.cx} ${b.top + 4}`);
        }
      }
      setEdges(es);
    };
    calc();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(calc) : null;
    if (wrapRef.current) ro?.observe(wrapRef.current);
    window.addEventListener("resize", calc);
    return () => { ro?.disconnect(); window.removeEventListener("resize", calc); mq.removeEventListener("change", syncMotion); };
  }, []);

  return (
    <section id="architecture" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <p className="section-eyebrow">System architecture</p>
        <h2 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          One pipeline, <span className="serif-accent">end to end</span>
        </h2>
        <p className="mb-5 max-w-2xl text-[14.5px] leading-relaxed text-muted">
          Explore how raw source APIs become business decisions. The guided walkthrough illustrates architecture; the Automation Lab executes real tool calls.
        </p>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <button className="signal-secondary" onClick={() => { if (walking) setWalking(false); else { setOpen(0); setWalking(true); } }}>{walking ? "Pause walkthrough" : "▶ Play architecture walkthrough"}</button>
          <a href="#lab" className="text-sm font-medium text-signal-link">Try real execution ↗</a>
        </div>
      </Reveal>

      {/* flow canvas */}
      <div className="architecture-canvas relative mb-4 rounded-3xl border border-paper2 bg-surface/60 p-5 md:p-7">
        <span className="pointer-events-none absolute left-5 top-2.5 font-mono text-[9px] uppercase tracking-[0.3em] text-muted/70 md:top-3">
          ⇣ data in
        </span>
        <span className="pointer-events-none absolute bottom-2.5 right-5 font-mono text-[9px] uppercase tracking-[0.3em] text-muted/70 md:bottom-3">
          decisions out ⇢
        </span>
        <div ref={wrapRef} className="relative">
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="flowEdge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(var(--heading) / 0.12)" />
                <stop offset="50%" stopColor="rgb(var(--signal) / 0.65)" />
                <stop offset="100%" stopColor="rgb(var(--heading) / 0.12)" />
              </linearGradient>
            </defs>
            {edges.map((d, i) => (
              <g key={i}>
                <path d={d} fill="none" stroke="rgb(var(--signal) / 0.22)" strokeWidth="5" style={{ filter: "blur(3px)" }} />
                <path d={d} fill="none" stroke="url(#flowEdge)" strokeWidth="1.5" strokeDasharray="5 6" className={motionOn && inView ? "flow-edge" : ""} />
                {motionOn && inView &&
                  [0, 1].map((k) => (
                    <circle key={k} r="3" fill="rgb(var(--signal))" style={{ filter: "drop-shadow(0 0 5px rgb(var(--signal) / 0.9))" }}>
                      <animateMotion dur="2.3s" begin={`${-(i * 0.32 + k * 1.15)}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  ))}
              </g>
            ))}
          </svg>

          <div role="tablist" aria-label="Pipeline stages" className="relative grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-6 md:gap-y-0">
            {STAGES.map((st, i) => (
              <motion.button
                key={st.n}
                data-flow-node
                onClick={() => select(i)}
                tabIndex={open === i ? 0 : -1}
                onKeyDown={(e) => {
                  const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % STAGES.length
                    : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i + STAGES.length - 1) % STAGES.length
                    : e.key === "Home" ? 0 : e.key === "End" ? STAGES.length - 1 : -1;
                  if (next >= 0) { e.preventDefault(); select(next); document.getElementById(`stage-tab-${next}`)?.focus(); }
                }}
                role="tab"
                id={`stage-tab-${i}`}
                aria-selected={open === i}
                aria-controls="stage-panel"
                initial={false}
                className={`group relative z-10 mx-0.5 flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
                  open === i
                    ? "architecture-active shadow-xl"
                    : "border-paper2 bg-surface hover:-translate-y-0.5 hover:border-muted"
                }`}

              >
                {open === i && walking && motionOn && inView && (
                  <span aria-hidden className="absolute inset-0 animate-pulse rounded-2xl border border-current opacity-25" />
                )}
                <span aria-hidden className={`text-xl ${open === i ? "" : "text-navy"}`}>{st.glyph}</span>
                <span className="text-[12px] font-semibold leading-tight">{st.name}</span>
                <span className={`font-mono text-[9px] uppercase tracking-wider ${open === i ? "opacity-70" : "text-muted"}`}>
                  {open === i ? "● selected" : st.n}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* detail panel */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={open}
          id="stage-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${open}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="grid gap-8 rounded-2xl border border-paper2 bg-surface p-8 md:grid-cols-5"
        >
          <div className="md:col-span-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              Stage {s.n} · {s.blurb}
            </p>
            <h3 className="serif mb-4 text-3xl italic text-navy">{s.name}</h3>
            <p className="text-[14px] leading-relaxed text-muted">{s.detail}</p>
          </div>
          <div className="md:col-span-2">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Engineered with</p>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {s.icons.map((slug) => {
                const ic = TECH_ICONS[slug];
                if (!ic) return null;
                return (
                  <span key={slug} title={ic.title} className="flex h-8 w-8 items-center justify-center rounded-lg border border-paper2 bg-bg">
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                      <path d={ic.path} style={{ fill: `color-mix(in srgb, ${ic.hex} 60%, rgb(var(--ink)))`, filter: `drop-shadow(0 0 6px ${ic.hex})` }} />
                    </svg>
                  </span>
                );
              })}
              {s.tech.map((t) => (
                <span key={t} className="rounded-full border border-paper2 px-3 py-1 font-mono text-[10.5px] text-muted">
                  {t}
                </span>
              ))}
            </div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Live in</p>
            <div className="space-y-2">
              {s.builds.map((b) => (
                <a
                  key={b.title}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-paper2 px-4 py-2.5 text-[13px] text-ink transition hover:border-muted"
                >
                  <span className="serif italic">{b.title}</span>
                  <span aria-hidden className="text-muted transition group-hover:translate-x-0.5 group-hover:text-navy">↗</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
