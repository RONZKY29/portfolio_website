"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SEED from "@/lib/seed.json";
import Icon from "./Icon";

/* The Automation Lab: the portfolio section where the shared backend is
   VISIBLE — run a real automation and watch its execution events stream,
   see the cross-app event bus, the cron's pipeline history, and live
   project health. Everything rendered here comes from the hub API. */

type Run = { id: string; agent: string; status: string; mode: string; steps: any[]; result: string; created: string };
const mono = "font-mono text-[10px] uppercase tracking-[0.2em]";
/* these two render during SSR, so they must format identically on server and client */
const fmtDay = (iso: string) => new Date(iso).toLocaleDateString("en-US", { timeZone: "UTC" });
const clip = (s: string) => (s.length > 220 ? s.slice(0, 220) + "…" : s);
const modeLabel = (m: string) => (m === "tool-sandbox" ? "demo plan" : m);

const RUNNABLE = [
  { id: "analyst", label: "Data Analyst — 14-day business read", outcome: "Your Monday-morning numbers read, risks flagged, actions ranked — before you've opened a dashboard." },
  { id: "reporter", label: "Report Agent — write this week's report", outcome: "The weekly client report, written and filed automatically — this exact file can land in your inbox every Monday, 7am." },
  { id: "qa", label: "QA Reviewer — adversarially recheck the numbers", outcome: "A second agent re-derives every figure from raw data — the error-catcher that never gets tired." },
];

export default function Lab() {
  const [status, setStatus] = useState<{ live: boolean; provider: string | null; durable: boolean } | null>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [pipe, setPipe] = useState<any[]>([]);
  const [health, setHealth] = useState<any[]>([]);
  const [agent, setAgent] = useState("analyst");
  const [run, setRun] = useState<Run | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [seeded, setSeeded] = useState(false);
  const [healthSeeded, setHealthSeeded] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = useCallback(async () => {
    try {
      const [r, e, p] = await Promise.all([
        fetch("/api/ops/runs").then((x) => x.json()),
        fetch("/api/events").then((x) => x.json()),
        fetch("/api/pipeline").then((x) => x.json()),
      ]);
      setStatus({ live: !!r.liveModel, provider: r.provider ?? null, durable: !!r.durable });
      setEvents(e.events || []);
      setPipe(p.runs || []);
    } catch {
      setStatus(null);
    }
  }, []);

  useEffect(() => {
    refresh();
    // never show a dead console: if the store has no runs yet, replay the last recorded one
    fetch("/api/ops/runs").then((x) => x.json()).then((d) => {
      if (!(d.runs || []).length) { setRun(SEED.runs[0] as unknown as Run); setSeeded(true); }
    }).catch(() => { setRun(SEED.runs[0] as unknown as Run); setSeeded(true); });
    fetch("/api/health").then((x) => x.json()).then((d) => {
      if ((d.rows || []).length) setHealth(d.rows);
      else { setHealth(SEED.health.rows as any[]); setHealthSeeded(true); }
    }).catch(() => { setHealth(SEED.health.rows as any[]); setHealthSeeded(true); });
    const t = setInterval(refresh, 15000);
    return () => { clearInterval(t); if (pollRef.current) clearInterval(pollRef.current); };
  }, [refresh]);

  const launch = async () => {
    setBusy(true);
    setErr("");
    setRun(null);
    setSeeded(false);
    /* the warp backdrop listens and raises its intensity while a run executes */
    window.dispatchEvent(new CustomEvent("rm-lab-run", { detail: { on: true } }));
    if (pollRef.current) clearInterval(pollRef.current);
    // never adopt a stranger's run: snapshot what was already running, match the agent, stop once settled
    let settled = false;
    const pre = await fetch("/api/ops/runs").then((x) => x.json()).catch(() => ({} as any));
    const before = new Set(((pre.runs || []) as Run[]).filter((x) => x.status === "running").map((x) => x.id));
    const wanted = RUNNABLE.find((r) => r.id === agent)?.label.split(" — ")[0] ?? "";
    pollRef.current = setInterval(async () => {
      try {
        const latest = await fetch("/api/ops/runs").then((x) => x.json());
        const mine = (latest.runs || []).find(
          (x: Run) => x.status === "running" && !before.has(x.id) && x.agent.startsWith(wanted)
        );
        if (mine && !settled) setRun(mine);
      } catch {}
    }, 1500);
    try {
      const res = await fetch("/api/ops/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent }),
      });
      const data = await res.json();
      if (data.error) setErr(data.error);
      if (data.run) setRun(data.run);
    } catch (e: any) {
      setErr("Network error: " + String(e?.message || e));
    } finally {
      settled = true;
      if (pollRef.current) clearInterval(pollRef.current);
      setBusy(false);
      window.dispatchEvent(new CustomEvent("rm-lab-run", { detail: { on: false } }));
      refresh();
    }
  };

  const download = () => {
    if (!run?.result) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`# ${run.agent} — ${new Date(run.created).toLocaleString()}\nMode: ${run.mode}\n\n${run.result}\n`], { type: "text/markdown" }));
    a.download = `${run.id}.md`;
    a.click();
  };

  return (
    <section id="lab" className="engine-room py-16">
      <div className="mx-auto max-w-6xl px-6">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">05 / Automation Lab</p>
        <h2 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          Don&apos;t take the site&apos;s word — <span className="serif-accent">run it</span>
        </h2>
        <p className="mb-6 max-w-2xl text-[14.5px] leading-relaxed text-muted">
          Every app above shares one backend. Delegate a real agent run right here and watch its
          execution events land; the event bus, scheduled pipeline and live project health below
          are the same records the apps write.
        </p>
        <div className="mb-10 flex flex-wrap gap-2">
          <span className={`${mono} rounded-full border px-3 py-1.5 ${status ? (status.live ? "border-navy text-navy" : "border-paper2 text-muted") : "border-paper2 text-muted"}`}>
            {status ? (status.live ? `● live model · ${status.provider}` : "● demo plan mode — real tools, scripted plan") : "● hub waking — showing last recorded state"}
          </span>
          <span className={`${mono} rounded-full border border-paper2 px-3 py-1.5 text-muted`}>
            {status?.durable ? "history: durable" : "history: resets between deploys"}
          </span>
          <a href="/opspilot" className={`${mono} rounded-full border border-paper2 px-3 py-1.5 text-muted transition hover:border-muted hover:text-ink`}>
            full console → /opspilot
          </a>
        </div>
        <p className="mb-8 max-w-2xl text-[13px] leading-relaxed text-muted">
          Two modes, always labeled: right now the agents execute scripted plans against real tools
          and shared data — every step genuinely runs. With a model key configured, the same agents
          plan each step live with an LLM. The badge above always tells you which one you&apos;re watching.
        </p>
      </Reveal>

      <div className="grid items-stretch gap-6 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="flex min-w-0 flex-col gap-6">
        {/* run an automation */}
        <Reveal className="flex flex-1 flex-col">
          <div className="flex h-full flex-col rounded-2xl border border-paper2 bg-surface p-6">
            <p className={`${mono} mb-4 text-muted`}><Icon name="play" size={11} /> Run an automation — genuine execution</p>
            <div className="mb-4 flex flex-wrap gap-2">
              <select value={agent} onChange={(e) => setAgent(e.target.value)} aria-label="Pick an agent"
                className="min-w-0 flex-1 rounded-xl border border-paper2 bg-bg px-3.5 py-2.5 text-[13px] text-ink outline-none">
                {RUNNABLE.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
              </select>
              <button onClick={launch} disabled={busy}
                className="relative rounded-full bg-navy px-6 py-2.5 text-[13.5px] font-semibold text-bg transition hover:opacity-85 disabled:opacity-40">
                {busy && <span aria-hidden className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-accent motion-reduce:animate-none" />}
                {busy ? <><Icon name="refresh" size={12} className="animate-spin motion-reduce:animate-none" /> executing…</> : <><Icon name="play" size={12} /> Run</>}
              </button>
            </div>
            <p className="mb-3 text-[12.5px] leading-relaxed text-ink/70">
              {RUNNABLE.find((r) => r.id === agent)?.outcome}
            </p>
            {err && <p role="alert" className="mb-3 rounded-xl border border-bad/30 bg-bad/10 px-3.5 py-2 text-[12px] text-bad">{err}</p>}
            {seeded && run && (
              <p className="mb-2 rounded-lg border border-paper2 bg-bg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                <Icon name="refresh" size={10} /> recorded earlier on this hub · {new Date(run.created).toLocaleString()} — press Run for a live one
              </p>
            )}
            <div role="log" aria-live="polite" aria-label="Agent run log" tabIndex={0} className="min-h-[10rem] flex-1 space-y-1.5 overflow-y-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {!run && !busy && (
                <p className="py-8 text-center text-[12.5px] text-muted">
                  Run one now — takes about ten seconds, and every tool call lands here as it executes.
                </p>
              )}
              {busy && !run && <p className="animate-pulse motion-reduce:animate-none py-4 text-center font-mono text-[11px] text-muted">delegating…</p>}
              {run?.steps?.map((st: any, i: number) => (
                <div key={i} className={`rounded-lg border border-paper2 bg-bg px-3 py-2 font-mono text-[10.5px] leading-relaxed text-muted ${busy && i === (run?.steps?.length ?? 0) - 1 ? "border-l-2 border-l-accent" : ""}`}>
                  {st.type === "tool" ? (
                    <><span className="text-navy">→ {st.tool}</span>({JSON.stringify(st.args)}) · {st.ms}ms</>
                  ) : (
                    <span>{st.type === "thought" ? "🧠 " : "· "}{clip(String(st.detail))}</span>
                  )}
                </div>
              ))}
              {busy && run && (
                <p className="animate-pulse px-3 py-1.5 font-mono text-[10.5px] text-accent motion-reduce:animate-none">▍ next step executing…</p>
              )}
            </div>
            {run?.result && (
              <div className="mt-3 flex items-center gap-2">
                <span className={`${mono} rounded-full border border-paper2 px-2.5 py-1 text-muted`}>{modeLabel(run.mode)}</span>
                <span className={`${mono} text-muted`}>{run.status}</span>
                <button onClick={download} className="ml-auto rounded-full border border-paper2 px-4 py-1.5 text-[12px] text-ink transition hover:border-muted">
                  <Icon name="download" size={12} /> deliverable (.md)
                </button>
              </div>
            )}
            {run?.result && !busy && !seeded && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent/5 px-4 py-3">
                <p className="text-[12.5px] leading-snug text-ink/85">
                  That ran in seconds on synthetic data. The free audit maps what it would run on in your business.
                </p>
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type: "Automation Audit" } }))}
                  className="rounded-full bg-navy px-4 py-1.5 text-[12.5px] font-semibold text-bg transition hover:opacity-85"
                >
                  Get the free audit →
                </button>
              </div>
            )}
          </div>
        </Reveal>

        </div>
        <div className="flex min-w-0 flex-col gap-6">{/* event bus */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-paper2 bg-surface p-6">
            <p className={`${mono} mb-4 text-muted`}><Icon name="zap" size={11} /> Cross-app event bus — live records</p>
            <div className="max-h-72 space-y-1.5 overflow-y-auto">
              {events.length === 0 && (
                <p className="py-8 text-center text-[12.5px] text-muted">
                  Cross-app events land here as the demos run
                  {status?.durable ? "." : ` · last verified ${fmtDay(SEED.capturedAt)}.`}
                </p>
              )}
              {events.slice(0, 10).map((e: any, i: number) => (
                <div key={i} className="flex items-center gap-2 rounded-lg border border-paper2 bg-bg px-3 py-2 font-mono text-[10.5px] text-muted">
                  <span className="text-navy">{e.app}</span> · {e.type}
                  <span className="ml-auto opacity-60">{new Date(e.created).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        {/* project health */}
        <Reveal delay={0.1} className="flex flex-1 flex-col">
          <div className="flex h-full flex-col rounded-2xl border border-paper2 bg-surface p-6">
            <p className={`${mono} mb-4 text-muted`}><Icon name="shield" size={11} /> Project health — deploys, repos, broken-link watch</p>
            <div className="min-h-[9rem] flex-1 space-y-1.5 overflow-y-auto">
              {healthSeeded && health.length > 0 && (
                <p className="mb-2 rounded-lg border border-paper2 bg-bg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                  <Icon name="refresh" size={10} /> last full pass {new Date(SEED.health.ts).toLocaleString()} — live checks resume when the hub wakes
                </p>
              )}
              {health.length === 0 && <p className="py-6 text-center text-[12.5px] text-muted">waking the checker — last full pass {fmtDay(SEED.capturedAt)}</p>}
              {health.map((h: any) => (
                <a key={h.name} href={h.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-lg border border-paper2 bg-bg px-3 py-2 font-mono text-[10.5px] text-muted transition hover:border-muted">
                  <span aria-hidden className={`h-2 w-2 rounded-full ${h.ok ? "bg-good" : "bg-bad"}`} />
                  <span className="text-ink">{h.name}</span>
                  <span>{h.ok ? `${h.ms}ms` : `down (${h.status || "timeout"})`}</span>
                  {h.pushedAt && <span className="ml-auto opacity-70">pushed {new Date(h.pushedAt).toLocaleDateString()}</span>}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
        </div>
      </div>

        {/* scheduled pipeline */}
        <Reveal className="mt-6">
          <div className="rounded-2xl border border-paper2 bg-surface p-6">
            <p className={`${mono} mb-4 text-muted`}><Icon name="clock" size={11} /> Scheduled pipeline — daily cron, real runs · synthetic demo data</p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {pipe.length === 0 && (
                <p className="py-4 text-center text-[12.5px] text-muted sm:col-span-2">
                  The scheduled job writes its first record soon — meanwhile, run an agent above and watch the bus fill.
                </p>
              )}
              {pipe.slice(0, 8).map((p: any, i: number) => (
                <div key={i} className="rounded-lg border border-paper2 bg-bg px-3 py-2 font-mono text-[10.5px] text-muted">
                  <span className="text-navy">{p.kind}</span> · {p.stats?.date} —{" "}
                  {p.kind === "health-check"
                    ? `${p.stats?.up ?? 0}/${p.stats?.total ?? 0} deployments up`
                    : `$${(p.stats?.sales ?? 0).toLocaleString()} · ${p.stats?.units ?? 0}u`}
                  <span className="float-right">{(p.checks || []).map((c: any) => (c.status === "pass" ? "✓" : c.status === "warn" ? "△" : "✗")).join(" ")}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      <p className="mt-6 text-[12px] leading-relaxed text-muted">
        Honesty contract: the demo businesses are synthetic and labeled; the executions, events, cron
        records and health checks on this board are genuine. Public demo is rate-limited.{" "}
        <a href="https://github.com/RONZKY29/portfolio_website/blob/main/AGENTS.md" target="_blank" rel="noopener noreferrer" className="text-ink/70 underline decoration-paper2 underline-offset-2 hover:text-ink">Read the full architecture →</a>
      </p>
      </div>
    </section>
  );
}
