"use client";

import { useRef, useState } from "react";
import useModalA11y from "./useModalA11y";
import { TECH_ICONS } from "./techIcons";
import { AnimatePresence, motion } from "framer-motion";
import Portal from "./Portal";
import Reveal from "./Reveal";
import SpaceField from "./SpaceField";

/* Technology ecosystem: filterable tool grid; each tool opens a dialog
   listing the live case studies that actually use it. */

const PROJECTS: Record<string, { title: string; href: string; meta: string }> = {
  brandboard: { title: "Brandboard", href: "https://ronzky29.github.io/brandboard/", meta: "01 · Agency Analytics · 2026" },
  flowops: { title: "FlowOps Command Center", href: "https://ronzky29.github.io/flowops/", meta: "02 · CRM Automation · 2026" },
  reportforge: { title: "ReportForge", href: "https://ronzky29.github.io/reportforge/", meta: "03 · Auto Reporting · 2026" },
  datadesk: { title: "DataDesk", href: "https://ronzky29.github.io/datadesk/", meta: "04 · MCP / AI · 2026" },
  opspilot: { title: "OpsPilot AI", href: "/opspilot", meta: "05 · AI Agents · 2026" },
  backbone: { title: "Multi-channel Data Backbone", href: "https://insights.flagshipgrowth.com", meta: "06 · Production · Flagship Growth" },
};

type Tool = { name: string; glyph: string; icon?: string; cat: string; usage: string; projects: (keyof typeof PROJECTS)[] };

const TOOLS: Tool[] = [
  { name: "Python", icon: "python", glyph: "Py", cat: "Automation", usage: "Pipelines, schedulers, API clients and report engines — the workhorse behind every daily pull.", projects: ["backbone", "reportforge"] },
  { name: "Amazon SP-API", glyph: "SP", cat: "Automation", usage: "Direct, wrapper-free integration for sales, traffic, inventory and settlement data.", projects: ["backbone", "brandboard"] },
  { name: "GitHub Actions", icon: "githubactions", glyph: "GA", cat: "Automation", usage: "Cloud schedulers that wake the pipelines — cron, retries, logs and failure alerts.", projects: ["backbone", "reportforge"] },
  { name: "MCP", glyph: "◆", cat: "AI", usage: "Model Context Protocol servers exposing live business data as AI-callable tools.", projects: ["datadesk", "opspilot", "backbone"] },
  { name: "Claude / LLM apps", icon: "claude", glyph: "✳", cat: "AI", usage: "AI assistants and agents wired to real systems — tool loops, chat-queryable analytics, self-writing reports.", projects: ["opspilot", "datadesk", "reportforge"] },
  { name: "TypeScript", icon: "typescript", glyph: "TS", cat: "Frontend", usage: "Typed UI systems — this portfolio, dashboards and client-facing views.", projects: ["brandboard", "flowops"] },
  { name: "Next.js / React", icon: "react", glyph: "N", cat: "Frontend", usage: "App-router sites and interactive dashboards with motion systems.", projects: ["brandboard", "flowops", "opspilot"] },
  { name: "Tailwind CSS", icon: "tailwindcss", glyph: "Tw", cat: "Frontend", usage: "Design systems as utilities — the editorial identity across every build.", projects: ["brandboard", "opspilot"] },
  { name: "PostgreSQL", icon: "postgresql", glyph: "Pg", cat: "Data", usage: "Relational backbone for pipeline landing zones and reporting marts.", projects: ["backbone"] },
  { name: "Google Sheets API", icon: "googlesheets", glyph: "Sh", cat: "Data", usage: "The delivery surface ops teams actually live in — upserts, not overwrites.", projects: ["backbone", "reportforge"] },
  { name: "HubSpot / GHL", icon: "hubspot", glyph: "Hs", cat: "Ops", usage: "CRM wiring in HubSpot and GoHighLevel: lead scoring, routing, sequences, booking and win-back automations.", projects: ["flowops", "bookflow", "frontdesk"] },
  { name: "Zapier / Make / n8n", icon: "zapier", glyph: "Zp", cat: "Ops", usage: "Glue automations between the tools a business already runs on — Zapier, Make and n8n, picked per budget and complexity.", projects: ["flowops", "duechaser"] },
];

const CATS = ["All", "Automation", "AI", "Frontend", "Data", "Ops"];

/* constellation layout — hand-placed, clustered by category */
const NODE_POS: Record<string, [number, number]> = {
  "Python": [12, 22],
  "Amazon SP-API": [11, 58],
  "GitHub Actions": [22, 84],
  "MCP": [36, 36],
  "Claude / LLM apps": [50, 12],
  "TypeScript": [66, 10],
  "Next.js / React": [80, 22],
  "Tailwind CSS": [91, 44],
  "PostgreSQL": [40, 66],
  "Google Sheets API": [56, 88],
  "HubSpot / GHL": [74, 68],
  "Zapier / Make / n8n": [88, 84],
};
/* edges = tools that ship together in the same live build */
const EDGES: [string, string][] = (() => {
  const seen = new Set<string>();
  const out: [string, string][] = [];
  const keys = Object.keys(PROJECTS) as (keyof typeof PROJECTS)[];
  for (const p of keys) {
    const members = TOOLS.filter((t) => t.projects.includes(p)).map((t) => t.name);
    for (let i = 0; i < members.length; i++)
      for (let j = i + 1; j < members.length; j++) {
        const k = [members[i], members[j]].sort().join("|");
        if (!seen.has(k)) { seen.add(k); out.push([members[i], members[j]]); }
      }
  }
  return out;
})();
const NEIGH: Record<string, Set<string>> = {};
EDGES.forEach(([a, b]) => {
  (NEIGH[a] ??= new Set()).add(b);
  (NEIGH[b] ??= new Set()).add(a);
});

export default function TechEco() {
  const [cat, setCat] = useState("All");
  const icoFor = (t: Tool) => (t.icon ? TECH_ICONS[t.icon] : undefined);
  const [tool, setTool] = useState<Tool | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const shown = TOOLS.filter((t) => cat === "All" || t.cat === cat);

  /* §04 — tell the space field where the hovered technology sits, so it can
     illuminate the surrounding area */
  const secRef = useRef<HTMLElement>(null);
  const focusRef = useRef({ x: 0, y: 0, on: 0 });
  const setFocus = (el: HTMLElement, on: number) => {
    const c = secRef.current?.getBoundingClientRect();
    if (!c) return;
    const r = el.getBoundingClientRect();
    focusRef.current = { x: r.x + r.width / 2 - c.x, y: r.y + r.height / 2 - c.y, on };
  };
  const clearFocus = () => {
    focusRef.current = { ...focusRef.current, on: 0 };
  };

  useModalA11y(!!tool, () => setTool(null), "tool-panel");

  return (
    <section ref={secRef} id="stack" className="relative mx-auto max-w-6xl px-6 pb-28 pt-4">
      <SpaceField focusRef={focusRef} />
      <div className="relative z-10">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">The stack behind it</p>
        <h2 className="mb-6 text-2xl font-bold text-navy md:text-3xl">
          The <span className="serif-accent">tools</span> behind the systems
        </h2>
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full px-4 py-1.5 text-[12.5px] transition ${cat === c ? "bg-navy font-semibold text-bg shadow-[0_0_18px_rgb(var(--accent)/0.25)]" : "border border-paper2 text-muted hover:text-ink"}`}
            >
              {c}
            </button>
          ))}
          <span className="ml-auto font-mono text-[11px] text-muted">
            <span className="lg:hidden">{String(shown.length).padStart(2, "0")} / {TOOLS.length} tools</span>
            <span className="hidden lg:inline">{cat === "All" ? `${TOOLS.length} tools` : `${String(shown.length).padStart(2, "0")} of ${TOOLS.length} highlighted`}</span>
          </span>
        </div>
      </Reveal>

      {/* constellation — the ecosystem as a live network (lg+) */}
      <div className="relative mb-2 hidden h-[480px] select-none lg:block" onMouseLeave={() => { setHov(null); clearFocus(); }}>
        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {EDGES.map(([a, b]) => {
            const [ax, ay] = NODE_POS[a];
            const [bx, by] = NODE_POS[b];
            const lit = hov === a || hov === b;
            return (
              <line
                key={a + b}
                x1={ax} y1={ay} x2={bx} y2={by}
                vectorEffect="non-scaling-stroke"
                stroke={lit ? "rgb(var(--accent) / 0.85)" : "rgb(var(--accent) / 0.16)"}
                strokeWidth={lit ? 1.6 : 1}
                className={`transition-all duration-300 ${hov && !lit ? "opacity-30" : ""} ${lit ? "constellation-lit" : ""}`}
              />
            );
          })}
        </svg>
        {TOOLS.map((t) => {
          const [x, y] = NODE_POS[t.name];
          const pass = cat === "All" || t.cat === cat;
          const lit = hov === t.name;
          const linked = hov ? NEIGH[hov]?.has(t.name) : false;
          const dim = (hov && !lit && !linked) || !pass;
          return (
            <button
              key={t.name}
              onClick={() => setTool(t)}
              onMouseEnter={(e) => { setHov(t.name); setFocus(e.currentTarget, 1); }}
              onMouseLeave={clearFocus}
              onFocus={(e) => { setHov(t.name); setFocus(e.currentTarget, 1); }}
              onBlur={() => { setHov(null); clearFocus(); }}
              tabIndex={pass ? undefined : -1}
              aria-label={`${t.name} — ${t.cat}, ${t.projects.length} build${t.projects.length > 1 ? "s" : ""}`}
              className={`group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-xl transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${dim ? "opacity-25" : "opacity-100"}`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-surface/60 shadow-lg backdrop-blur-md transition duration-300 ${lit ? "scale-110 border-accent shadow-[0_0_24px_rgb(var(--accent)/0.45)]" : "border-paper2 shadow-black/20"}`}>
                {icoFor(t) ? (
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path d={icoFor(t)!.path} className={`tech-ico${lit ? " tech-ico-on" : ""}`} style={{ "--brand": icoFor(t)!.hex } as React.CSSProperties} />
                  </svg>
                ) : (
                  <span className={`font-mono text-sm font-semibold transition ${lit ? "text-accent" : "text-navy"}`}>{t.glyph}</span>
                )}
              </span>
              <span className={`whitespace-nowrap text-[11px] font-semibold ${lit ? "text-navy" : "text-ink/80"}`}>{t.name}</span>
              <span className="-mt-1 whitespace-nowrap font-mono text-[8.5px] uppercase tracking-wider text-muted">
                {t.projects.length} build{t.projects.length > 1 ? "s" : ""}
              </span>
            </button>
          );
        })}
        <span className="pointer-events-none absolute bottom-1 right-2 font-mono text-[9px] uppercase tracking-[0.3em] text-muted/70">
          <span className="hidden [@media(hover:hover)]:inline">hover to trace · click for builds</span>
          <span className="[@media(hover:hover)]:hidden">tap a tool for its builds</span>
        </span>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:hidden">
        <AnimatePresence mode="popLayout">
          {shown.map((t, idx) => (
            <motion.button
              key={t.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              onClick={() => setTool(t)}
              onMouseEnter={(e) => setFocus(e.currentTarget, 1)}
              onMouseLeave={clearFocus}
              className="tech-glass group flex items-center gap-4 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5"
            >
              <span aria-hidden className="tech-float flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-paper2 bg-bg" style={{ animationDelay: `${(idx % 6) * 0.65}s` }}>
                {icoFor(t) ? (
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path d={icoFor(t)!.path} className="tech-ico" style={{ "--brand": icoFor(t)!.hex } as React.CSSProperties} />
                  </svg>
                ) : (
                  <span className="font-mono text-sm font-semibold text-navy">{t.glyph}</span>
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-semibold text-ink">{t.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {t.cat} · {t.projects.length} build{t.projects.length > 1 ? "s" : ""}
                </span>
              </span>
              <span aria-hidden className="ml-auto text-muted transition group-hover:translate-x-0.5 group-hover:text-navy">↗</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <Portal>
      <AnimatePresence>
        {tool && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
            onClick={() => setTool(null)}
            role="dialog"
            aria-modal="true"
            aria-label={tool.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
              onClick={(e) => e.stopPropagation()}
              id="tool-panel"
              className="max-h-[88vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-paper2 bg-surface p-8 shadow-2xl shadow-black/30"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-tint">
                    {tool.icon && TECH_ICONS[tool.icon] ? (
                      <svg viewBox="0 0 24 24" width="24" height="24">
                        <path d={TECH_ICONS[tool.icon].path} fill={TECH_ICONS[tool.icon].hex} style={{ filter: `drop-shadow(0 0 8px ${TECH_ICONS[tool.icon].hex})` }} />
                      </svg>
                    ) : (
                      <span className="font-mono text-base font-semibold text-navy">{tool.glyph}</span>
                    )}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{tool.cat} · Core stack</p>
                    <h3 className="serif text-3xl italic text-navy">{tool.name}</h3>
                  </div>
                </div>
                <button onClick={() => setTool(null)} data-autofocus aria-label="Close tool details" className="rounded-full border border-paper2 px-3 py-1 text-sm text-muted hover:text-navy">✕</button>
              </div>
              <p className="mb-6 text-[13.5px] leading-relaxed text-ink/80">{tool.usage}</p>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                Verified builds using {tool.name} ({tool.projects.length})
              </p>
              <div className="space-y-2.5">
                {tool.projects.map((pid) => {
                  const p = PROJECTS[pid];
                  return (
                    <a
                      key={pid}
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-paper2 bg-bg px-4 py-3 transition hover:border-muted"
                    >
                      <span className="font-mono text-[10px] text-muted">{p.meta}</span>
                      <span className="serif ml-auto text-[16px] italic text-navy">{p.title}</span>
                      <span aria-hidden className="text-muted transition group-hover:translate-x-0.5 group-hover:text-navy">↗</span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </Portal>
      </div>
    </section>
  );
}
