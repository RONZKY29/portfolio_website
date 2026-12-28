"use client";

import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

/* Ten live, individually designed enterprise previews — native components,
   token-based so both themes hold, each looping a meaningful automation
   sequence. All values are synthetic and labeled. */

/* ---------- shared system ---------- */

function useCycle(steps: number, ms = 1500) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) {
      setI(steps - 1);
      return;
    }
    const t = setInterval(() => setI((x) => (x + 1) % steps), ms);
    return () => clearInterval(t);
  }, [steps, ms, reduce]);
  return i;
}

function Shell({ app, status, children }: { app: string; status: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full min-w-0 flex-col bg-bg font-sans">
      <div className="flex items-center gap-2 border-b border-paper2 bg-surface px-3.5 py-2">
        <span aria-hidden className="flex gap-1">
          <i className="h-2 w-2 rounded-full bg-paper2" /><i className="h-2 w-2 rounded-full bg-paper2" /><i className="h-2 w-2 rounded-full bg-accent/60" />
        </span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/80">{app}</span>
        <span className="rounded-full bg-blue-tint px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-muted">synthetic data</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-muted">
          <motion.i aria-hidden animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-good motion-reduce:animate-none" />
          {status}
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-3">{children}</div>
    </div>
  );
}

const card = "rounded-lg border border-paper2 bg-surface";
const label = "font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted";
const mono11 = "font-mono text-[10px] text-muted";

function Done({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <motion.span animate={{ opacity: on ? 1 : 0.35 }} transition={{ duration: 0.35 }} className="flex items-center gap-1.5">
      <motion.i aria-hidden animate={{ backgroundColor: on ? "rgb(var(--accent))" : "rgb(var(--line))" }} className="h-1.5 w-1.5 shrink-0 rounded-full" />
      {children}
    </motion.span>
  );
}

/* ---------- 01 · e-commerce: multichannel analytics + pipeline ---------- */

export function PvEcommerce() {
  const t = useCycle(6, 1300);
  const bars = [42, 58, 50, 66, 61, 78, 70];
  const stages = ["APIs", "Normalize", "Reconcile", "Deliver"];
  const logs = ["Brand A · $8,412 → Sheets", "Brand B · $5,966 → dashboard", "Brand C · $12,048 → Slack digest"];
  return (
    <Shell app="PipelineOps — multichannel" status="morning pull running">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-2.5">
        <div className="grid grid-cols-4 gap-2">
          {[["Sales", "$42,801", "+14.3%"], ["Units", "1,942", "+6.1%"], ["Sessions", "28.4k", "+8.0%"], ["ROAS", "5.2×", "steady"]].map(([l, v, d], k) => (
            <motion.div key={l} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.1 }} className={`${card} px-2.5 py-2`}>
              <p className={label}>{l}</p>
              <p className="text-[15px] font-bold text-navy">{v}</p>
              <p className="font-mono text-[8.5px] text-good">{d}</p>
            </motion.div>
          ))}
        </div>
        <div className={`${card} flex items-end gap-1.5 p-3`}>
          {bars.map((h, k) => (
            <motion.div key={k} className="flex-1 rounded-t bg-accent/70" animate={{ height: `${t >= Math.min(k, 5) ? h : 12}%` }} transition={{ duration: 0.5, ease: "easeOut" }} />
          ))}
          <div className="ml-2 w-28 shrink-0 space-y-1">
            {logs.map((l, k) => (
              <motion.p key={l} animate={{ opacity: t >= k + 2 ? 1 : 0.2 }} className="truncate font-mono text-[8px] text-good">✓ {l}</motion.p>
            ))}
          </div>
        </div>
        <div className={`${card} flex items-center gap-2 px-3 py-2`}>
          {stages.map((s, k) => (
            <span key={s} className="flex min-w-0 items-center gap-2">
              <motion.span animate={{ backgroundColor: t >= k ? "rgb(var(--accent) / 0.18)" : "rgb(var(--blue-tint))", color: t >= k ? "rgb(var(--accent))" : "rgb(var(--muted))" }} className="rounded-full px-2 py-0.5 font-mono text-[8.5px]">{s}</motion.span>
              {k < 3 && <motion.span aria-hidden animate={{ opacity: t > k ? 1 : 0.25 }} className="text-accent/70">→</motion.span>}
            </span>
          ))}
          <motion.span animate={{ opacity: t >= 4 ? 1 : 0 }} className="ml-auto font-mono text-[8.5px] text-good">16/16 brands delivered · 06:04</motion.span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 02 · healthcare: registrations + compliance ---------- */

export function PvHealthcare() {
  const t = useCycle(5, 1500);
  const rows = [
    ["Client 014", "Service registration"],
    ["Client 015", "Program application"],
    ["Client 016", "Referral intake"],
  ];
  const states = ["Submitted", "In review", "Approved"];
  const toneFor = (s: string) => (s === "Approved" ? "text-good bg-good/10" : s === "In review" ? "text-gold bg-gold/10" : "text-muted bg-blue-tint");
  return (
    <Shell app="CareDesk — registrations" status="trackers self-updating">
      <div className="grid h-full grid-cols-5 gap-2.5">
        <div className={`${card} col-span-3 p-3`}>
          <p className={`${label} mb-2`}>Application tracker</p>
          <div className="space-y-1.5">
            {rows.map(([c, a], k) => {
              const st = states[Math.max(0, Math.min(2, t - k))];
              return (
                <div key={c} className="flex items-center gap-2 rounded-md border border-paper2 bg-bg px-2.5 py-2">
                  <span className="text-[11px] font-semibold text-ink">{c}</span>
                  <span className="min-w-0 flex-1 truncate font-mono text-[8.5px] text-muted">{a}</span>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={st} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className={`rounded-full px-2 py-0.5 font-mono text-[8px] ${toneFor(st)}`}>{st}</motion.span>
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <motion.p animate={{ opacity: t >= 4 ? 1 : 0.25 }} className="mt-2 font-mono text-[8.5px] text-good">✓ follow-up reminders queued automatically</motion.p>
        </div>
        <div className="col-span-2 grid grid-rows-2 gap-2.5">
          <div className={`${card} p-3`}>
            <p className={`${label} mb-2`}>Compliance checklist</p>
            <div className="space-y-1 text-[10px] text-ink/85">
              {["Registry forms current", "Referral letters filed", "Consent records complete"].map((c, k) => (
                <Done key={c} on={t >= k + 1}>{c}</Done>
              ))}
            </div>
          </div>
          <div className={`${card} p-3`}>
            <p className={`${label} mb-1.5`}>Executive digest</p>
            <motion.div animate={{ opacity: t >= 4 ? 1 : 0.3 }}>
              <p className="text-[10px] leading-snug text-ink/85">3 moving · 1 approved · 0 overdue</p>
              <p className="mt-1 font-mono text-[8px] text-good">compiled automatically · 07:30</p>
            </motion.div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 03 · consulting: engagements + reporting ---------- */

export function PvConsulting() {
  const t = useCycle(5, 1500);
  const eng = [["Engagement A", 78], ["Engagement B", 34], ["Engagement C", 92]] as const;
  return (
    <Shell app="EngagePro — delivery" status="digest scheduled Mon 07:30">
      <div className="grid h-full grid-cols-5 gap-2.5">
        <div className={`${card} col-span-3 p-3`}>
          <p className={`${label} mb-2`}>Engagements · milestones</p>
          <div className="space-y-2.5">
            {eng.map(([n, p], k) => (
              <div key={n}>
                <div className="mb-1 flex justify-between">
                  <span className="text-[10.5px] font-semibold text-ink">{n}</span>
                  <span className={mono11}>{t >= k + 1 ? `${p}%` : "…"}</span>
                </div>
                <div className="h-1.5 rounded-full bg-blue-tint">
                  <motion.div className="h-full rounded-full bg-accent/80" animate={{ width: t >= k + 1 ? `${p}%` : "6%" }} transition={{ duration: 0.6, ease: "easeOut" }} />
                </div>
              </div>
            ))}
          </div>
          <motion.p animate={{ opacity: t >= 4 ? 1 : 0.25 }} className="mt-2.5 font-mono text-[8.5px] text-good">✓ 2 client follow-ups sent automatically</motion.p>
        </div>
        <div className={`${card} col-span-2 p-3`}>
          <p className={`${label} mb-2`}>Monday digest — writes itself</p>
          <div className="space-y-1.5">
            {["3 engagements on rhythm", "11 checklist items closed", "2 items waiting on client", "1 decision needed: scope B"].map((l, k) => (
              <motion.p key={l} animate={{ opacity: t >= k ? 1 : 0.2, x: t >= k ? 0 : 6 }} className="border-l-2 border-accent/50 pl-2 text-[10px] leading-snug text-ink/85">{l}</motion.p>
            ))}
          </div>
          <motion.span animate={{ opacity: t >= 4 ? 1 : 0 }} className="mt-2 inline-block rounded-full bg-good/10 px-2 py-0.5 font-mono text-[8px] text-good">sent · 0 min of manual writing</motion.span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 04 · financial ops: reconciliation + exceptions ---------- */

export function PvFinancial() {
  const t = useCycle(6, 1300);
  const rows = [
    ["TX-2201", "2.40", true], ["TX-2202", "0.85", true], ["TX-2203", "5.10", false], ["TX-2204", "1.12", true],
  ] as const;
  return (
    <Shell app="ReconOps — monitoring" status="sweep every 60s">
      <div className="grid h-full grid-cols-5 gap-2.5">
        <div className={`${card} col-span-3 p-3`}>
          <p className={`${label} mb-2`}>Reconciliation — ledger vs chain</p>
          <div className="space-y-1.5">
            {rows.map(([id, amt, ok], k) => (
              <div key={id} className="flex items-center gap-2 rounded-md border border-paper2 bg-bg px-2.5 py-1.5 font-mono text-[9.5px]">
                <span className="text-ink">{id}</span>
                <span className="text-muted">{amt}</span>
                <span aria-hidden className="text-paper2">⇄</span>
                <span className="text-muted">{amt}</span>
                <motion.span animate={{ opacity: t >= k + 1 ? 1 : 0 }} className={`ml-auto ${ok ? "text-good" : "text-gold"}`}>
                  {ok ? "✓ matched" : "△ exception"}
                </motion.span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-2 grid grid-rows-2 gap-2.5">
          <div className={`${card} p-3`}>
            <p className={`${label} mb-1.5`}>Exception routing</p>
            <motion.div animate={{ opacity: t >= 4 ? 1 : 0.25, y: t >= 4 ? 0 : 6 }} className="rounded-md border border-gold/40 bg-gold/10 px-2.5 py-2">
              <p className="font-mono text-[9px] text-gold">TX-2203 · over threshold</p>
              <p className="mt-0.5 text-[9.5px] text-ink/80">flagged → human review queue</p>
            </motion.div>
          </div>
          <div className={`${card} p-3`}>
            <p className={`${label} mb-1.5`}>Weekly report</p>
            <div className="space-y-1 text-[10px] text-ink/85">
              <Done on={t >= 3}>4 chains swept</Done>
              <Done on={t >= 4}>1 exception documented</Done>
              <Done on={t >= 5}>report compiled — 0 manual hours</Done>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 05 · trading: execution + risk ---------- */

export function PvTrading() {
  const t = useCycle(6, 1200);
  const logs = [
    ["09:41:03 · FX-A", "filled · within limits", "text-good"],
    ["09:38:51 · EQ-B", "filled · within limits", "text-good"],
    ["09:36:20 · CR-C", "blocked — risk cap", "text-bad"],
    ["09:31:07 · FX-D", "queued — spread guard", "text-gold"],
  ] as const;
  const spark = [38, 52, 44, 66, 58, 74, 61, 80, 70, 88];
  return (
    <Shell app="ExecDesk — stocks · crypto · forex" status="risk engine armed">
      <div className="grid h-full grid-cols-5 gap-2.5">
        <div className="col-span-2 grid grid-rows-[1fr_auto] gap-2.5">
          <div className={`${card} flex items-end gap-1 p-3`}>
            {spark.map((h, k) => (
              <motion.div key={k} className="flex-1 rounded-t bg-accent/60" animate={{ height: `${t >= 1 ? h : 14}%` }} transition={{ duration: 0.45, delay: k * 0.04 }} />
            ))}
          </div>
          <div className={`${card} px-3 py-2`}>
            <p className={label}>Signals · last hour</p>
            <p className="font-mono text-[13px] font-bold text-navy">1,284 <span className="text-[9px] font-normal text-good">17 matched</span></p>
          </div>
        </div>
        <div className={`${card} col-span-2 p-3`}>
          <p className={`${label} mb-2`}>Execution log</p>
          <div className="space-y-1.5">
            {logs.map(([ts, res, tone], k) => (
              <motion.div key={ts} animate={{ opacity: t >= k + 1 ? 1 : 0.15, x: t >= k + 1 ? 0 : 8 }} className="flex justify-between gap-2 rounded-md border border-paper2 bg-bg px-2 py-1.5 font-mono text-[8.5px]">
                <span className="text-muted">{ts}</span>
                <span className={tone}>{res}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className={`${card} p-3`}>
          <p className={`${label} mb-2`}>Risk limits</p>
          <div className="space-y-1.5 text-[9.5px] text-ink/85">
            <Done on={t >= 1}>max position — enforced</Done>
            <Done on={t >= 2}>daily loss halt — armed</Done>
            <Done on={t >= 3}>exposure caps — enforced</Done>
            <Done on={t >= 5}>all actions logged</Done>
          </div>
          <p className="mt-2 font-mono text-[7.5px] uppercase tracking-wider text-muted">no performance shown · tooling only</p>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 06 · real estate: leads + follow-up ---------- */

export function PvRealEstate() {
  const t = useCycle(5, 1500);
  return (
    <Shell app="LeadFlow — listings & leads" status="first reply in 38s">
      <div className="grid h-full grid-cols-3 gap-2.5">
        {[
          ["Incoming", [["2BR unit · Lakeview", 0], ["Hillside lot viewing", 1]]],
          ["Auto-assigned", [["→ Agent M · replied 38s", 2], ["→ Agent K · slots offered", 3]]],
          ["Follow-up engine", [["Day-2 check-in queued", 3], ["Day-7 re-engage queued", 4]]],
        ].map(([col, items], c) => (
          <div key={col as string} className={`${card} p-2.5`}>
            <p className={`${label} mb-2`}>{col as string}</p>
            <div className="space-y-1.5">
              {(items as [string, number][]).map(([txt, at]) => (
                <motion.div key={txt} animate={{ opacity: t >= at ? 1 : 0.15, y: t >= at ? 0 : 6 }} className="rounded-md border border-paper2 bg-bg px-2 py-1.5">
                  <p className="text-[9.5px] leading-snug text-ink/90">{txt}</p>
                  {c === 1 && <p className="font-mono text-[7.5px] text-good">auto · rules matched</p>}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- 07 · law: matters + deadline guard ---------- */

export function PvLaw() {
  const t = useCycle(5, 1500);
  const matters = [
    ["Matter 2041", "7/9 docs", 62, false],
    ["Matter 2042", "12/12 docs", 18, true],
    ["Matter 2043", "3/8 docs — auto-chasing", 85, false],
  ] as const;
  return (
    <Shell app="MatterGuard — deadlines" status="guards armed">
      <div className="grid h-full grid-rows-[1fr_auto] gap-2.5">
        <div className={`${card} p-3`}>
          <p className={`${label} mb-2`}>Matters · document collection · deadline window</p>
          <div className="space-y-2">
            {matters.map(([m, docs, width, hot], k) => (
              <div key={m} className="rounded-md border border-paper2 bg-bg px-2.5 py-2">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10.5px] font-semibold text-ink">{m}</span>
                  <motion.span animate={{ opacity: t >= k + 1 ? 1 : 0.2 }} className={`font-mono text-[8px] ${hot ? "text-gold" : "text-muted"}`}>{docs}</motion.span>
                </div>
                <div className="h-1 rounded-full bg-blue-tint">
                  <motion.div className={`h-full rounded-full ${hot ? "bg-gold" : "bg-accent/70"}`} animate={{ width: t >= k + 1 ? `${width}%` : "4%" }} transition={{ duration: 0.5 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <motion.div animate={{ opacity: t >= 4 ? 1 : 0.25, y: t >= 4 ? 0 : 6 }} className={`${card} flex items-center gap-2 px-3 py-2`}>
          <span className="rounded-full bg-gold/15 px-2 py-0.5 font-mono text-[8px] text-gold">deadline guard</span>
          <span className="text-[9.5px] text-ink/85">Matter 2042 due in 2 days — escalated to owner before risk</span>
          <span className="ml-auto font-mono text-[8px] text-good">✓ on record</span>
        </motion.div>
      </div>
    </Shell>
  );
}

/* ---------- 08 · CX: routing + SLA + lifecycle ---------- */

export function PvCX() {
  const t = useCycle(5, 1400);
  return (
    <Shell app="RouteIQ — service & sales" status="0 SLA breaches">
      <div className="grid h-full grid-cols-5 gap-2.5">
        <div className={`${card} col-span-2 p-2.5`}>
          <p className={`${label} mb-2`}>Queue → routing</p>
          {[["Pricing question", "territory B", 0], ["Order status", "order desk", 1], ["Renewal inquiry", "accounts", 2]].map(([q, rule, at]) => (
            <motion.div key={q as string} animate={{ opacity: t >= (at as number) ? 1 : 0.15 }} className="mb-1.5 rounded-md border border-paper2 bg-bg px-2 py-1.5">
              <p className="text-[9.5px] text-ink/90">{q}</p>
              <motion.p animate={{ opacity: t >= (at as number) + 1 ? 1 : 0 }} className="font-mono text-[7.5px] text-accent">→ routed · rule: {rule}</motion.p>
            </motion.div>
          ))}
        </div>
        <div className={`${card} col-span-2 p-2.5`}>
          <p className={`${label} mb-2`}>SLA timers</p>
          {[["Lead #2281 · Rep M", 72], ["Ticket #884 · Rep C", 38]].map(([x, pct], k) => (
            <div key={x as string} className="mb-2">
              <div className="mb-0.5 flex justify-between font-mono text-[8px] text-muted"><span>{x}</span><span>{t >= k + 2 ? "on time" : "…"}</span></div>
              <div className="h-1 rounded-full bg-blue-tint">
                <motion.div className="h-full rounded-full bg-good/80" animate={{ width: t >= k + 2 ? `${pct}%` : "6%" }} transition={{ duration: 0.6 }} />
              </div>
            </div>
          ))}
          <motion.p animate={{ opacity: t >= 4 ? 1 : 0.2 }} className="mt-1 font-mono text-[8px] text-good">✓ escalation fires before any breach</motion.p>
        </div>
        <div className={`${card} p-2.5`}>
          <p className={`${label} mb-2`}>Win-back</p>
          <div className="space-y-1 text-[9px] text-ink/85">
            <Done on={t >= 1}>30d lapsed → step 2/4</Done>
            <Done on={t >= 3}>60d lapsed → step 1/4</Done>
            <Done on={t >= 4}>next touch scheduled</Done>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 09 · BPO: queues + QA + workforce ---------- */

export function PvBPO() {
  const t = useCycle(6, 1200);
  const vols = [35, 52, 48, 66, 80, 74, 90, 61, 44, 58];
  return (
    <Shell app="VolumeOps — shift wall" status="QA passing">
      <div className="grid h-full grid-cols-5 gap-2.5">
        <div className={`${card} col-span-3 flex flex-col p-3`}>
          <p className={`${label} mb-2`}>Queue throughput — today</p>
          <div className="flex min-h-0 flex-1 items-end gap-1.5">
            {vols.map((h, k) => (
              <motion.div key={k} className="flex-1 rounded-t bg-gold/70" animate={{ height: `${t >= 1 ? h : 10}%` }} transition={{ duration: 0.45, delay: k * 0.05 }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[8.5px] text-muted">
            <span>1,942 items · 100% auto-routed</span>
            <motion.span animate={{ opacity: t >= 3 ? 1 : 0.2 }} className="text-good">0 SLA breaches</motion.span>
          </div>
        </div>
        <div className="col-span-2 grid grid-rows-2 gap-2.5">
          <div className={`${card} p-3`}>
            <p className={`${label} mb-1.5`}>Quality checkpoints</p>
            <motion.p animate={{ opacity: t >= 2 ? 1 : 0.3 }} className="font-mono text-[14px] font-bold text-navy">38 / 38 <span className="text-[9px] font-normal text-good">pass</span></motion.p>
            <Done on={t >= 4}><span className="text-[9.5px]">3 escalations · all resolved</span></Done>
          </div>
          <div className={`${card} p-3`}>
            <p className={`${label} mb-1.5`}>Shift report</p>
            <div className="h-1 rounded-full bg-blue-tint">
              <motion.div className="h-full rounded-full bg-accent/80" animate={{ width: t >= 5 ? "100%" : `${t * 20}%` }} transition={{ duration: 0.5 }} />
            </div>
            <motion.p animate={{ opacity: t >= 5 ? 1 : 0.25 }} className="mt-1.5 font-mono text-[8px] text-good">auto-compiled 22:00 · 0 min manual</motion.p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- 10 · flagship: animated production architecture ---------- */

export function PvFlagship() {
  const t = useCycle(6, 1300);
  const chans = ["AMZ", "WMT", "TTS", "SHOP", "META"];
  const outs = ["Sheets", "Dashboards", "Slack", "MCP chat"];
  return (
    <Shell app="Production backbone — Flagship Growth" status="daily cron · 15:00 UTC">
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-2">
        <div className="flex justify-between gap-1.5">
          {chans.map((c, k) => (
            <motion.span key={c} animate={{ borderColor: t >= 0 ? "rgb(var(--accent) / 0.5)" : "rgb(var(--line))", opacity: t >= 0 ? 1 : 0.4 }} transition={{ delay: k * 0.08 }} className="flex-1 rounded-md border bg-surface px-1.5 py-1 text-center font-mono text-[8.5px] text-ink/85">
              {c}
            </motion.span>
          ))}
        </div>
        <div className="relative grid grid-cols-3 items-center gap-2">
          {[["Ingestion", "raw REST · retries · backoff", 1], ["Processing", "normalize · validate · reconcile", 2], ["Postgres marts", "idempotent upserts · history", 3]].map(([n, d, at], k) => (
            <motion.div key={n as string} animate={{ opacity: t >= (at as number) ? 1 : 0.3, borderColor: t >= (at as number) ? "rgb(var(--accent) / 0.5)" : "rgb(var(--line))" }} className={`${card} relative z-10 px-2.5 py-2 text-center`}>
              <p className="text-[10px] font-semibold text-ink">{n}</p>
              <p className="font-mono text-[7.5px] leading-snug text-muted">{d}</p>
            </motion.div>
          ))}
          <motion.span
            aria-hidden
            className="absolute top-1/2 z-20 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.9)] motion-reduce:hidden"
            animate={{ left: ["2%", "96%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="flex items-center justify-between gap-1.5">
          {outs.map((o, k) => (
            <motion.span key={o} animate={{ opacity: t >= 4 ? 1 : 0.3, backgroundColor: t >= 4 ? "rgb(var(--accent) / 0.12)" : "rgb(var(--surface))" }} transition={{ delay: k * 0.1 }} className="flex-1 rounded-md border border-paper2 px-1.5 py-1 text-center font-mono text-[8.5px] text-ink/85">
              {o}
            </motion.span>
          ))}
          <motion.span animate={{ opacity: t >= 5 ? 1 : 0 }} className="shrink-0 font-mono text-[8px] text-good">✓ delivered · unattended</motion.span>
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
