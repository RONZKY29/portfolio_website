"use client";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/* Ten live enterprise previews. Readability first: pending work stays legible
   (never below 60% opacity) — the animation changes STATE (borders, status
   chips, fills, confirmations appearing), not whether you can read. Every
   preview loops its automation and offers a replay. Synthetic data, labeled. */

/* ---------- shared system ---------- */

function useCycle(steps: number, ms = 1600): [number, () => void] {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [nonce, setNonce] = useState(0);
  useEffect(() => {
    if (reduce) {
      setI(steps - 1);
      return;
    }
    setI(0);
    const t = setInterval(() => setI((x) => (x + 1) % steps), ms);
    return () => clearInterval(t);
  }, [steps, ms, reduce, nonce]);
  return [i, () => setNonce((n) => n + 1)];
}

function Shell({ app, status, onReplay, children }: { app: string; status: string; onReplay: () => void; children: React.ReactNode }) {
  return (
    <div className="flex h-full min-w-0 flex-col bg-bg font-sans">
      <div className="flex items-center gap-2.5 border-b border-paper2 bg-surface px-4 py-2.5">
        <span aria-hidden className="flex gap-1">
          <i className="h-2 w-2 rounded-full bg-paper2" /><i className="h-2 w-2 rounded-full bg-paper2" /><i className="h-2 w-2 rounded-full bg-accent/60" />
        </span>
        <span className="min-w-0 truncate text-[13px] font-semibold tracking-tight text-ink">{app}</span>
        <span className="hidden shrink-0 rounded-full bg-blue-tint px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted sm:inline-block">synthetic data</span>
        <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted sm:flex">
          <motion.i aria-hidden animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: 2, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-good motion-reduce:animate-none" />
          {status}
        </span>
        <button onClick={onReplay} aria-label="Replay automation sequence" className="ml-auto shrink-0 whitespace-nowrap rounded-full border border-paper2 px-2 py-0.5 font-mono text-[10px] text-muted transition hover:border-muted hover:text-ink sm:ml-0">
          ⟳ replay
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-3.5">{children}</div>
    </div>
  );
}

const card = "rounded-lg border border-paper2 bg-surface";
const label = "font-mono text-[10px] uppercase tracking-[0.12em] text-muted";

/* readable pending → activated row: never hides, state changes */
function Act({ on, children, className = "" }: { on: boolean; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      animate={{ opacity: on ? 1 : 0.62, borderColor: on ? "rgb(var(--accent) / 0.45)" : "rgb(var(--line))" }}
      transition={{ duration: 0.35 }}
      className={`rounded-md border bg-bg ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Tick({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-[12px] text-ink/90">
      <motion.i aria-hidden animate={{ backgroundColor: on ? "rgb(22 163 74)" : "rgb(var(--line))", scale: on ? 1 : 0.8 }} className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full" >
        {on && <span className="text-[8px] leading-none text-white">✓</span>}
      </motion.i>
      {children}
    </span>
  );
}

/* ---------- 01 · e-commerce ---------- */

export function PvEcommerce() {
  const [t, replay] = useCycle(6, 1400);
  const bars = [31, 42, 36, 48, 44, 56, 51];
  const days = ["17", "18", "19", "20", "21", "22", "23"];
  const acts = ["Brand A · $8,412 → Sheets", "Brand B · $5,966 → dashboard", "Brand C · $12,048 → Slack", "13 more brands → delivered"];
  return (
    <Shell app="PipelineOps" status="morning pull" onReplay={replay}>
      <div className="grid h-full grid-rows-[auto_1fr] gap-3">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[["Sales", "$42,801", "+14.3% wow"], ["Units", "1,942", "+6.1%"], ["Sessions", "28.4k", "+8.0%"], ["ROAS", "5.2×", "steady"]].map(([l, v, d]) => (
            <div key={l} className={`${card} px-3 py-2`}>
              <p className={label}>{l}</p>
              <p className="text-[22px] font-bold leading-tight text-navy">{v}</p>
              <p className="font-mono text-[10px] text-good">{d}</p>
            </div>
          ))}
        </div>
        <div className="grid min-h-0 grid-cols-5 gap-2.5">
          <div className={`${card} col-span-5 flex flex-col p-3 sm:col-span-3`}>
            <div className="mb-1 flex items-baseline justify-between">
              <p className="text-[13px] font-semibold text-ink">Daily sales — last 7 days</p>
              <p className="hidden font-mono text-[10px] text-muted sm:block"><span className="text-accent">■</span> ordered sales · USD</p>
            </div>
            <div className="flex min-h-0 flex-1 gap-2">
              <div className="flex flex-col justify-between py-1 text-right font-mono text-[10px] text-muted">
                <span>$12k</span><span>$6k</span><span>$0</span>
              </div>
              <div className="flex min-h-0 flex-1 items-end gap-2 border-b border-l border-paper2 pb-0 pl-2">
                {bars.map((h, k) => (
                  <div key={k} className="flex min-w-0 flex-1 flex-col items-center gap-1 self-stretch justify-end">
                    <motion.div className="w-full rounded-t bg-accent/75" animate={{ height: `${t >= 1 ? h * 1.6 : 14}%` }} transition={{ duration: 0.5, delay: k * 0.05 }} />
                    <span className="font-mono text-[10px] text-muted">{days[k]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={`${card} col-span-2 hidden flex-col p-3 sm:flex`}>
            <p className="mb-2 text-[13px] font-semibold text-ink">Delivery activity</p>
            <div className="flex min-h-0 flex-1 flex-col justify-between gap-1.5">
              {acts.map((l, k) => (
                <Act key={l} on={t >= k + 1} className="flex flex-1 items-center px-2.5 py-1.5">
                  <p className="font-mono text-[11px] leading-snug text-ink/90"><span className={t >= k + 1 ? "text-good" : "text-muted"}>✓</span> {l}</p>
                </Act>
              ))}
            </div>
            <motion.p animate={{ opacity: t >= 5 ? 1 : 0 }} className="mt-2 font-mono text-[11px] font-semibold text-good">16/16 delivered · 06:04 UTC</motion.p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 02 · healthcare ---------- */

export function PvHealthcare() {
  const [t, replay] = useCycle(5, 1600);
  const rows = [
    ["Client 014", "Service registration", "R.M.", "today"],
    ["Client 015", "Program application", "R.M.", "Wed"],
    ["Client 016", "Referral intake", "system", "Fri"],
    ["Client 017", "Renewal", "R.M.", "Thu"],
  ];
  const states = ["Submitted", "In review", "Approved"];
  const tone = (s: string) => (s === "Approved" ? "text-good bg-good/10" : s === "In review" ? "text-gold bg-gold/15" : "text-muted bg-blue-tint");
  return (
    <Shell app="CareDesk" status="trackers live" onReplay={replay}>
      <div className="grid h-full grid-cols-5 gap-3">
        <div className={`${card} col-span-5 p-3 sm:col-span-3`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Application tracker</p>
          <div className="mb-1.5 grid grid-cols-[1fr_1.2fr_auto_auto] gap-2 px-2.5 font-mono text-[10px] uppercase tracking-wider text-muted sm:grid-cols-[1fr_1.2fr_auto_auto_auto]">
            <span>Client</span><span>Application</span><span className="hidden sm:inline">Owner</span><span>Due</span><span>Status</span>
          </div>
          <div className="space-y-1.5">
            {rows.map(([c, a, o, due], k) => {
              const st = states[Math.max(0, Math.min(2, t - k))];
              return (
                <Act key={c} on={t >= k} className="grid grid-cols-[1fr_1.2fr_auto_auto] items-center gap-2 px-2.5 py-2 sm:grid-cols-[1fr_1.2fr_auto_auto_auto]">
                  <span className="truncate text-[12.5px] font-semibold text-ink">{c}</span>
                  <span className="truncate text-[12px] text-muted">{a}</span>
                  <span className="hidden font-mono text-[10.5px] text-muted sm:inline">{o}</span>
                  <span className="font-mono text-[10.5px] text-muted">{due}</span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={st} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className={`rounded-full px-2 py-0.5 text-center font-mono text-[10px] ${tone(st)}`}>{st}</motion.span>
                  </AnimatePresence>
                </Act>
              );
            })}
          </div>
        </div>
        <div className="col-span-2 hidden grid-rows-2 gap-3 sm:grid">
          <div className={`${card} p-3`}>
            <p className="mb-2 text-[13px] font-semibold text-ink">Compliance</p>
            <div className="space-y-1.5">
              {["Registry forms current", "Referral letters filed", "Consent records complete"].map((c, k) => (
                <Tick key={c} on={t >= k + 1}>{c}</Tick>
              ))}
            </div>
          </div>
          <div className={`${card} p-3`}>
            <p className="mb-1.5 text-[13px] font-semibold text-ink">Executive digest</p>
            <p className="text-[12px] leading-relaxed text-ink/85">4 applications moving · 1 approved today · 0 overdue follow-ups</p>
            <motion.p animate={{ opacity: t >= 4 ? 1 : 0 }} className="mt-1.5 font-mono text-[10.5px] font-semibold text-good">✓ compiled automatically · 07:30</motion.p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 03 · consulting ---------- */

export function PvConsulting() {
  const [t, replay] = useCycle(5, 1600);
  const eng = [
    ["Engagement A — ops review", "Delivery", 78, "awaiting client data"],
    ["Engagement B — process design", "Discovery", 34, "scope decision needed"],
    ["Engagement C — retainer", "Ongoing", 92, "none"],
  ] as const;
  return (
    <Shell app="EngagePro" status="digest Mon 07:30" onReplay={replay}>
      <div className="grid h-full grid-cols-5 gap-3">
        <div className={`${card} col-span-5 p-3 sm:col-span-3`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Engagements · stage · blockers</p>
          <div className="space-y-2">
            {eng.map(([n, stage, p, blocker], k) => (
              <Act key={n} on={t >= k + 1} className="px-3 py-2">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="truncate text-[12.5px] font-semibold text-ink">{n}</span>
                  <span className="rounded-full bg-blue-tint px-2 py-0.5 font-mono text-[10px] text-muted">{stage}</span>
                </div>
                <div className="mb-1 h-1.5 rounded-full bg-blue-tint">
                  <motion.div className="h-full rounded-full bg-accent/80" animate={{ width: t >= k + 1 ? `${p}%` : "8%" }} transition={{ duration: 0.6 }} />
                </div>
                <p className="font-mono text-[10.5px] text-muted">milestone {t >= k + 1 ? `${p}%` : "…"} · blocker: <span className={blocker === "none" ? "text-good" : "text-gold"}>{blocker}</span></p>
              </Act>
            ))}
          </div>
        </div>
        <div className={`${card} col-span-2 hidden flex-col p-3 sm:flex`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Monday digest — writes itself</p>
          <div className="flex-1 space-y-1.5">
            {["3 engagements on rhythm", "11 checklist items closed", "2 items waiting on client — chased", "1 decision needed: scope B"].map((l, k) => (
              <motion.p key={l} animate={{ opacity: t >= k ? 1 : 0.62, x: t >= k ? 0 : 4 }} className="border-l-2 border-accent/50 pl-2.5 text-[12px] leading-snug text-ink/90">{l}</motion.p>
            ))}
          </div>
          <motion.span animate={{ opacity: t >= 4 ? 1 : 0 }} className="mt-2 inline-block w-max rounded-full bg-good/10 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-good">sent · 0 min manual writing</motion.span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 04 · financial ops ---------- */

export function PvFinancial() {
  const [t, replay] = useCycle(6, 1400);
  const rows = [["TX-2201", "2.40", true], ["TX-2202", "0.85", true], ["TX-2203", "5.10", false], ["TX-2204", "1.12", true]] as const;
  return (
    <Shell app="ReconOps" status="sweep · 60s" onReplay={replay}>
      <div className="grid h-full grid-rows-[auto_1fr] gap-3">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[["Swept today", "4,218"], ["Matched", "99.2%"], ["Exceptions", "1 open"], ["Manual hours", "0"]].map(([l, v]) => (
            <div key={l} className={`${card} px-3 py-2`}>
              <p className={label}>{l}</p>
              <p className="text-[20px] font-bold leading-tight text-navy">{v}</p>
            </div>
          ))}
        </div>
        <div className="grid min-h-0 grid-cols-5 gap-3">
          <div className={`${card} col-span-5 p-3 sm:col-span-3`}>
            <p className="mb-2 text-[13px] font-semibold text-ink">Reconciliation — ledger vs chain</p>
            <div className="space-y-1.5">
              {rows.map(([id, amt, ok], k) => (
                <Act key={id} on={t >= k + 1} className="flex items-center gap-3 px-3 py-2 font-mono text-[11.5px]">
                  <span className="font-semibold text-ink">{id}</span>
                  <span className="text-muted">{amt}</span>
                  <span aria-hidden className="text-paper2">⇄</span>
                  <span className="text-muted">{amt}</span>
                  <motion.span animate={{ opacity: t >= k + 1 ? 1 : 0 }} className={`ml-auto font-semibold ${ok ? "text-good" : "text-gold"}`}>
                    {ok ? "✓ matched" : "△ exception"}
                  </motion.span>
                </Act>
              ))}
            </div>
          </div>
          <div className={`${card} col-span-2 hidden flex-col p-3 sm:flex`}>
            <p className="mb-2 text-[13px] font-semibold text-ink">Exception review queue</p>
            <Act on={t >= 4} className="border-gold/50 bg-gold/10 px-3 py-2">
              <p className="font-mono text-[11px] font-semibold text-gold">TX-2203 · 5.10 · over threshold</p>
              <p className="mt-0.5 text-[11.5px] text-ink/85">chain B · flagged 09:36 · assigned: R.M.</p>
              <motion.p animate={{ opacity: t >= 5 ? 1 : 0 }} className="mt-1 font-mono text-[10.5px] text-good">✓ documented → weekly report</motion.p>
            </Act>
            <p className="mt-auto pt-2 font-mono text-[10px] text-muted">every flag gets a human decision — nothing auto-clears</p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 05 · trading ---------- */

export function PvTrading() {
  const [t, replay] = useCycle(6, 1300);
  const spark = [38, 52, 44, 66, 58, 74, 61, 80, 70, 88];
  const logs = [
    ["09:41:03", "FX-A", "filled · within limits", "text-good"],
    ["09:38:51", "EQ-B", "filled · within limits", "text-good"],
    ["09:36:20", "CR-C", "blocked — risk cap", "text-bad"],
    ["09:31:07", "FX-D", "queued — spread guard", "text-gold"],
  ] as const;
  return (
    <Shell app="ExecDesk — stocks · crypto · forex" status="risk engine armed" onReplay={replay}>
      <div className="grid h-full grid-cols-5 gap-3">
        <div className="col-span-2 hidden min-h-0 flex-col gap-3 sm:flex">
          <div className={`${card} flex min-h-0 flex-1 flex-col p-3`}>
            <div className="mb-1 flex items-baseline justify-between">
              <p className="text-[13px] font-semibold text-ink">Signal activity</p>
              <p className="font-mono text-[10px] text-muted">per 6-min bucket</p>
            </div>
            <div className="flex min-h-0 flex-1 items-end gap-1.5 border-b border-l border-paper2 pb-0 pl-1.5">
              {spark.map((h, k) => (
                <motion.div key={k} className="flex-1 rounded-t bg-accent/65" animate={{ height: `${t >= 1 ? h : 16}%` }} transition={{ duration: 0.45, delay: k * 0.04 }} />
              ))}
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-ink/85">1,284 evaluated · <span className="font-semibold text-good">17 rules matched</span></p>
          </div>
        </div>
        <div className={`${card} col-span-5 p-3 sm:col-span-2`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Execution log</p>
          <div className="space-y-1.5">
            {logs.map(([ts, sym, res, toneCls], k) => (
              <Act key={ts} on={t >= k + 1} className="flex items-center justify-between gap-2 px-2.5 py-2 font-mono text-[11px]">
                <span className="text-muted">{ts}</span>
                <span className="whitespace-nowrap font-semibold text-ink">{sym}</span>
                <span className={`${toneCls} text-right font-semibold`}>{res}</span>
              </Act>
            ))}
          </div>
        </div>
        <div className={`${card} hidden flex-col p-3 sm:flex`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Risk controls</p>
          <div className="flex-1 space-y-2">
            {[["Max position", 1], ["Daily loss halt", 2], ["Exposure caps", 3], ["Immutable log", 5]].map(([l, at]) => (
              <Tick key={l as string} on={t >= (at as number)}>
                <span className="text-[11.5px]">{l}</span>
              </Tick>
            ))}
          </div>
          <p className="rounded-md bg-blue-tint px-2 py-1.5 text-center font-mono text-[9.5px] uppercase tracking-wider text-muted">tooling only · no performance shown</p>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 06 · real estate ---------- */

export function PvRealEstate() {
  const [t, replay] = useCycle(5, 1600);
  const cols = [
    ["New inquiry", [["2BR unit · Lakeview", "budget fits · pre-qualified", 0], ["Hillside lot", "viewing requested", 1]]],
    ["Working — assigned", [["Lakeview → Agent M", "first reply sent in 38s", 2], ["Hillside → Agent K", "3 viewing slots offered", 3]]],
    ["Nurture — automated", [["Midtown condo lead", "day-2 check-in queued 09:00", 3], ["Riverside duplex lead", "day-7 re-engage Mon", 4]]],
  ] as const;
  return (
    <Shell app="LeadFlow" status="replies in seconds" onReplay={replay}>
      <div className="grid h-full grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {cols.map(([col, items], ci) => (
          <div key={col as string} className={`${card} min-w-0 p-2 sm:p-3${ci === 2 ? " hidden sm:block" : ""}`}>
            <p className="mb-2 flex items-center justify-between text-[13px] font-semibold text-ink">
              {col as string}
              <span className="ml-1 shrink-0 rounded-full bg-blue-tint px-2 py-0.5 font-mono text-[10px] text-muted">{(items as readonly unknown[]).length}</span>
            </p>
            <div className="space-y-2">
              {(items as readonly (readonly [string, string, number])[]).map(([title, sub, at]) => (
                <Act key={title} on={t >= at} className="px-2.5 py-2">
                  <p className="text-[12px] font-semibold leading-snug text-ink">{title}</p>
                  <p className={`mt-0.5 font-mono text-[10.5px] ${t >= at ? "text-good" : "text-muted"}`}>{sub}</p>
                </Act>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- 07 · law ---------- */

export function PvLaw() {
  const [t, replay] = useCycle(5, 1600);
  const matters = [
    ["Matter 2041 — contract review", "Atty. Reyes", "due Jan 12", "7/9 docs", 62, false],
    ["Matter 2042 — incorporation", "Atty. Cruz", "due in 2 days", "12/12 docs ✓", 18, true],
    ["Matter 2043 — IP registration", "Atty. Reyes", "due Jan 26", "3/8 — auto-chasing", 85, false],
  ] as const;
  return (
    <Shell app="MatterGuard" status="deadline guards armed" onReplay={replay}>
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <div className={`${card} p-3`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Matters · owner · deadline · documents</p>
          <div className="space-y-2">
            {matters.map(([m, owner, due, docs, width, hot], k) => (
              <Act key={m} on={t >= k + 1} className="px-3 py-2">
                <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span className="text-[12.5px] font-semibold text-ink">{m}</span>
                  <span className="font-mono text-[10.5px] text-muted">{owner}</span>
                  <span className={`font-mono text-[10.5px] font-semibold ${hot ? "text-gold" : "text-muted"}`}>{due}</span>
                  <span className="ml-auto font-mono text-[10.5px] text-muted">{docs}</span>
                </div>
                <div className="h-1.5 rounded-full bg-blue-tint">
                  <motion.div className={`h-full rounded-full ${hot ? "bg-gold" : "bg-accent/75"}`} animate={{ width: t >= k + 1 ? `${width}%` : "6%" }} transition={{ duration: 0.5 }} />
                </div>
              </Act>
            ))}
          </div>
        </div>
        <Act on={t >= 4} className="flex items-center gap-2.5 border-gold/50 bg-gold/10 px-3 py-2.5">
          <span className="rounded-full bg-gold/20 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-gold">deadline guard</span>
          <span className="text-[12px] text-ink/90">Matter 2042 — escalated to owner 48h before the deadline, never after</span>
          <motion.span animate={{ opacity: t >= 4 ? 1 : 0 }} className="ml-auto font-mono text-[10.5px] font-semibold text-good">✓ on record</motion.span>
        </Act>
      </div>
    </Shell>
  );
}

/* ---------- 08 · CX ---------- */

export function PvCX() {
  const [t, replay] = useCycle(5, 1500);
  return (
    <Shell app="RouteIQ" status="0 SLA breaches" onReplay={replay}>
      <div className="grid h-full grid-cols-5 gap-3">
        <div className={`${card} col-span-5 p-3 sm:col-span-2`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Queue → routing</p>
          <div className="space-y-2">
            {[["Pricing question", "rule: territory B → Rep M", 0], ["Order status", "rule: order desk → Rep C", 1], ["Renewal inquiry", "rule: accounts → Rep P", 2]].map(([q, rule, at]) => (
              <Act key={q as string} on={t >= (at as number)} className="px-2.5 py-2">
                <p className="text-[12px] font-semibold text-ink">{q}</p>
                <motion.p animate={{ opacity: t >= (at as number) + 1 ? 1 : 0.62 }} className="mt-0.5 font-mono text-[10.5px] text-accent">→ {rule}</motion.p>
              </Act>
            ))}
          </div>
        </div>
        <div className={`${card} col-span-2 hidden flex-col p-3 sm:flex`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">SLA timers</p>
          {[["Lead #2281 · Rep M", "04:12 left", 72, 2], ["Ticket #884 · Rep C", "11:37 left", 38, 3]].map(([x, left, pct, at]) => (
            <div key={x as string} className="mb-2.5">
              <div className="mb-1 flex justify-between font-mono text-[10.5px]">
                <span className="text-ink/85">{x}</span>
                <span className={t >= (at as number) ? "font-semibold text-good" : "text-muted"}>{t >= (at as number) ? "on time" : (left as string)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-blue-tint">
                <motion.div className="h-full rounded-full bg-good/80" animate={{ width: t >= (at as number) ? `${pct}%` : "8%" }} transition={{ duration: 0.6 }} />
              </div>
            </div>
          ))}
          <p className="mt-auto font-mono text-[10.5px] text-muted">escalation fires <span className="font-semibold text-ink">before</span> any breach</p>
        </div>
        <div className={`${card} hidden p-3 sm:block`}>
          <p className="mb-2 text-[13px] font-semibold text-ink">Win-back</p>
          <div className="space-y-1.5">
            <Tick on={t >= 1}><span className="text-[11.5px]">30d lapsed → step 2/4</span></Tick>
            <Tick on={t >= 3}><span className="text-[11.5px]">60d lapsed → step 1/4</span></Tick>
            <Tick on={t >= 4}><span className="text-[11.5px]">next touch Thu 09:00</span></Tick>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 09 · BPO ---------- */

export function PvBPO() {
  const [t, replay] = useCycle(6, 1300);
  const vols = [35, 52, 48, 66, 80, 74, 90, 61, 44, 58];
  const hrs = ["8a", "9a", "10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p"];
  return (
    <Shell app="VolumeOps" status="shift clean" onReplay={replay}>
      <div className="grid h-full grid-cols-5 gap-3">
        <div className={`${card} col-span-5 flex flex-col p-3 sm:col-span-3`}>
          <div className="mb-1 flex items-baseline justify-between">
            <p className="text-[13px] font-semibold text-ink">Queue throughput — today</p>
            <p className="font-mono text-[10px] text-muted"><span className="text-gold">■</span> items/hour</p>
          </div>
          <div className="flex min-h-0 flex-1 gap-2">
            <div className="flex flex-col justify-between py-0.5 text-right font-mono text-[10px] text-muted"><span>240</span><span>120</span><span>0</span></div>
            <div className="flex min-h-0 flex-1 items-end gap-1.5 border-b border-l border-paper2 pl-2">
              {vols.map((h, k) => (
                <div key={k} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1 self-stretch">
                  <motion.div className="w-full rounded-t bg-gold/75" animate={{ height: `${t >= 1 ? h * 1.5 : 12}%` }} transition={{ duration: 0.45, delay: k * 0.04 }} />
                  <span className="font-mono text-[9.5px] text-muted">{hrs[k]}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-1.5 flex justify-between font-mono text-[11px] text-ink/85">
            <span>1,942 items · 100% auto-routed</span>
            <motion.span animate={{ opacity: t >= 3 ? 1 : 0.62 }} className="font-semibold text-good">0 SLA breaches</motion.span>
          </p>
        </div>
        <div className="col-span-2 hidden grid-rows-2 gap-3 sm:grid">
          <div className={`${card} p-3`}>
            <p className="mb-1.5 text-[13px] font-semibold text-ink">Quality checkpoints</p>
            <p className="text-[22px] font-bold leading-tight text-navy">38 / 38 <span className="text-[12px] font-semibold text-good">pass</span></p>
            <Tick on={t >= 4}><span className="text-[11.5px]">3 supervisor escalations · resolved</span></Tick>
          </div>
          <div className={`${card} p-3`}>
            <p className="mb-2 text-[13px] font-semibold text-ink">Shift report</p>
            <div className="h-2 rounded-full bg-blue-tint">
              <motion.div className="h-full rounded-full bg-accent/80" animate={{ width: `${Math.min(100, t * 20)}%` }} transition={{ duration: 0.5 }} />
            </div>
            <motion.p animate={{ opacity: t >= 5 ? 1 : 0.62 }} className="mt-2 font-mono text-[10.5px] font-semibold text-good">auto-compiled 22:00 · 0 min manual</motion.p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 10 · flagship architecture ---------- */

export function PvFlagship() {
  const [t, replay] = useCycle(6, 1400);
  const chans = ["Amazon", "Walmart", "TikTok", "Shopify", "Meta"];
  const outs = ["Sheets", "Dashboards", "Slack", "MCP chat"];
  return (
    <Shell app="Production backbone — Flagship Growth" status="daily cron 15:00 UTC" onReplay={replay}>
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-1.5">
        <div className="flex justify-between gap-1 sm:gap-2">
          {chans.map((c, k) => (
            <motion.span key={c} animate={{ borderColor: t >= 0 ? "rgb(var(--accent) / 0.5)" : "rgb(var(--line))" }} transition={{ delay: k * 0.07 }} className="min-w-0 flex-1 truncate rounded-lg border bg-surface px-1 py-1.5 text-center text-[10.5px] font-semibold text-ink sm:px-2 sm:py-2 sm:text-[12px]">
              {c}
            </motion.span>
          ))}
        </div>
        <div className="relative grid grid-cols-1 items-stretch gap-2 py-1.5 sm:grid-cols-3 sm:gap-3">
          {[["Ingestion", "raw REST · retries · backoff", 1], ["Processing", "normalize · validate · reconcile", 2], ["Postgres marts", "idempotent upserts · history", 3]].map(([n, d, at]) => (
            <motion.div key={n as string} animate={{ opacity: t >= (at as number) ? 1 : 0.62, borderColor: t >= (at as number) ? "rgb(var(--accent) / 0.55)" : "rgb(var(--line))" }} className={`${card} relative z-10 flex flex-col items-center justify-center px-3 py-3 text-center`}>
              <p className="text-[14px] font-bold text-ink">{n}</p>
              <p className="mt-0.5 font-mono text-[10px] leading-snug text-muted">{d}</p>
            </motion.div>
          ))}
          <motion.span
            aria-hidden
            className="absolute top-1/2 z-20 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.9)] max-sm:hidden motion-reduce:hidden"
            animate={{ left: ["1%", "97%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden
            className="absolute top-1/2 z-20 h-2 w-2 -translate-y-1/2 rounded-full bg-accent/70 shadow-[0_0_8px_rgb(var(--accent)/0.7)] max-sm:hidden motion-reduce:hidden"
            animate={{ left: ["1%", "97%"], opacity: [0, 0.8, 0.8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          {outs.map((o, k) => (
            <motion.span key={o} animate={{ opacity: t >= 4 ? 1 : 0.62, backgroundColor: t >= 4 ? "rgb(var(--accent) / 0.12)" : "rgb(var(--surface))" }} transition={{ delay: k * 0.08 }} className="min-w-0 flex-1 truncate rounded-lg border border-paper2 px-1 py-1.5 text-center text-[10.5px] font-semibold text-ink sm:px-2 sm:py-2 sm:text-[12px]">
              {o}
            </motion.span>
          ))}
          <motion.span animate={{ opacity: t >= 5 ? 1 : 0 }} className="shrink-0 font-mono text-[11px] font-semibold text-good max-sm:hidden">✓ delivered · unattended</motion.span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- registry ---------- */

export const PREVIEWS: Record<string, React.ComponentType> = {
  "conf-brands": PvEcommerce,
  "conf-care": PvHealthcare,
  "conf-consult": PvConsulting,
  "conf-invest": PvFinancial,
  "conf-trading": PvTrading,
  "conf-realestate": PvRealEstate,
  "conf-law": PvLaw,
  "conf-cx": PvCX,
  "conf-bpo": PvBPO,
  "backbone-1": PvFlagship,
};
