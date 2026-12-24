"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

type Step = { type: string; tool?: string; detail?: string; ms?: number; at?: string };
type Run = { id: string; agent: string; status: string; mode: string; steps: Step[]; result: string; created: string };
type Hub = { live: boolean; provider: string | null; durable: boolean };
type Health = { name: string; url: string; ok: boolean; ms: number; status: number; pushedAt?: string };
type EventRow = { app: string; type: string; created: string };
type PipelineRow = { kind: string; stats?: { date?: string; up?: number; total?: number; sales?: number; units?: number }; checks?: { status: string }[] };

const RUNNABLE = [
  { id: "analyst", label: "Data Analyst", glyph: "◳", description: "Analyze 14 days of sales, advertising and inventory." },
  { id: "reporter", label: "Report Agent", glyph: "≋", description: "Build this week's business report from shared data." },
  { id: "qa", label: "QA Reviewer", glyph: "⛉", description: "Recompute key numbers and verify the analysis." },
];
const toolNames: Record<string, string> = { query_sales: "Retrieve sales", query_ads: "Analyze advertising", query_inventory: "Check inventory", save_memory: "Save agent memory", save_report: "Archive report" };

async function readJSON(path: string, signal?: AbortSignal) {
  const response = await fetch(path, { cache: "no-store", signal });
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}

function Mode({ hub, loading }: { hub: Hub | null; loading: boolean }) {
  return <span className="lab-mode"><span className={`lab-mode-dot ${hub?.live ? "lab-mode-live" : ""}`} aria-hidden />
    {loading ? "Checking runtime" : hub ? (hub.live ? `Live model · ${hub.provider}` : "Tool sandbox · no model key") : "Runtime unavailable"}
  </span>;
}

export default function Lab() {
  const section = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hub, setHub] = useState<Hub | null>(null);
  const [loadingHub, setLoadingHub] = useState(true);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [pipe, setPipe] = useState<PipelineRow[]>([]);
  const [health, setHealth] = useState<Health[]>([]);
  const [healthState, setHealthState] = useState<"loading" | "ready" | "error">("loading");
  const [activityState, setActivityState] = useState<"loading" | "ready" | "error">("loading");
  const [healthAt, setHealthAt] = useState("");
  const [agent, setAgent] = useState("analyst");
  const [run, setRun] = useState<Run | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const activeRequest = useRef<AbortController | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "240px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const refresh = useCallback(async (signal?: AbortSignal) => {
    const [r, e, p] = await Promise.allSettled([readJSON("/api/ops/runs", signal), readJSON("/api/events", signal), readJSON("/api/pipeline", signal)]);
    if (signal?.aborted) return;
    setHub(r.status === "fulfilled" ? { live: !!r.value.liveModel, provider: r.value.provider ?? null, durable: !!r.value.durable } : null);
    setLoadingHub(false);
    if (e.status === "fulfilled") setEvents(e.value.events || []);
    if (p.status === "fulfilled") setPipe(p.value.runs || []);
    setActivityState(e.status === "fulfilled" && p.status === "fulfilled" ? "ready" : "error");
  }, []);

  useEffect(() => {
    if (!visible) return;
    const controller = new AbortController();
    let refreshing = false;
    let checkingHealth = false;
    const tick = async () => {
      if (document.hidden || refreshing) return;
      refreshing = true;
      try { await refresh(controller.signal); } finally { refreshing = false; }
    };
    const checkHealth = async () => {
      if (document.hidden || checkingHealth) return;
      checkingHealth = true;
      try {
        const data = await readJSON("/api/health", controller.signal);
        if (controller.signal.aborted) return;
        setHealth(data.rows || []);
        setHealthAt(new Date().toLocaleTimeString());
        setHealthState("ready");
      } catch { if (!controller.signal.aborted) setHealthState("error"); }
      finally { checkingHealth = false; }
    };
    void tick();
    void checkHealth();
    const feed = setInterval(tick, 20000);
    const monitor = setInterval(checkHealth, 120000);
    return () => { controller.abort(); clearInterval(feed); clearInterval(monitor); };
  }, [refresh, visible]);

  useEffect(() => () => activeRequest.current?.abort(), []);

  const launch = async () => {
    if (activeRequest.current) return;
    const controller = new AbortController();
    activeRequest.current = controller;
    setBusy(true); setErr(""); setRun(null);
    let id = "";
    let finished = false;
    const accept = (line: string) => {
      if (!line.trim()) return;
      const event = JSON.parse(line);
      if (event.type === "started") {
        if (id) return;
        id = event.run.id;
        setRun(event.run);
      } else if (event.id === id && event.type === "step") {
        setRun(prev => prev?.id === id ? { ...prev, steps: [...prev.steps, event.step] } : prev);
      } else if (event.id === id && event.type === "complete") {
        finished = true;
        setRun(prev => prev?.id === id ? { ...prev, status: event.status, result: event.result || "" } : prev);
        if (event.status === "error") setErr("This run failed. Try again later.");
      } else if (event.id === id && event.type === "error") {
        finished = true;
        setErr(event.error || "Execution was interrupted.");
        setRun(prev => prev?.id === id ? { ...prev, status: "error" } : prev);
      }
    };
    try {
      const response = await fetch("/api/ops/run", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent, stream: true }), signal: controller.signal,
      });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/x-ndjson")) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Run stream unavailable.");
      }
      if (!response.body) throw new Error("This browser could not open the run stream.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let remainder = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          remainder += decoder.decode(value, { stream: true });
          const lines = remainder.split("\n");
          remainder = lines.pop() || "";
          for (const line of lines) accept(line);
        }
        remainder += decoder.decode();
        if (remainder.trim()) accept(remainder);
      } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
      if (!finished) throw new Error("Connection closed before a final status arrived.");
    } catch (error) {
      if (!controller.signal.aborted) {
        setErr(error instanceof Error ? error.message : "Run connection interrupted.");
        setRun(prev => prev?.status === "running" ? { ...prev, status: "disconnected" } : prev);
      }
    } finally {
      if (activeRequest.current === controller) {
        activeRequest.current = null;
        if (!controller.signal.aborted) { setBusy(false); void refresh(); }
      }
    }
  };

  const download = () => {
    if (!run?.result || run.status !== "done") return;
    const url = URL.createObjectURL(new Blob([`# ${run.agent}\nRun: ${run.id}\nMode: ${run.mode}\n\n${run.result}\n`], { type: "text/markdown" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `${run.id}.md`; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const calls = run?.steps.filter(s => s.type === "tool") || [];
  const selected = RUNNABLE.find(r => r.id === agent)!;
  const complete = run?.status === "done";
  const up = health.filter(h => h.ok).length;
  const displayStatus = busy ? "Running" : complete ? "Completed" : run?.status ? run.status : "Ready";

  return (
    <section ref={section} id="lab" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-eyebrow">Automation Lab</p>
            <h2 className="text-4xl font-bold text-navy md:text-5xl">From instruction <span className="serif-accent">to execution.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">Delegate a task. Follow the actual tool events. Download the result. Every demo uses a fictional business dataset; tools execute against real code.</p>
          </div>
          <div className="flex flex-wrap gap-2"><Mode hub={hub} loading={loadingHub}/><span className="lab-mode">{hub ? (hub.durable ? "Durable storage" : "Ephemeral storage") : "Storage unverified"}</span></div>
        </div>
      </Reveal>

      <div className="lab-terminal">
        <div className="lab-terminal-header"><div className="flex items-center gap-2"><span className="lab-terminal-mark">✧</span><strong>OpsPilot / Run console</strong></div><a href="/opspilot">Full command center ↗</a></div>
        <div className="lab-terminal-body">
          <div className="lab-selection">
            <h3 className="lab-label">Choose a workflow</h3>
            {RUNNABLE.map(option => (
              <button key={option.id} disabled={busy} aria-pressed={agent === option.id} onClick={() => setAgent(option.id)} className={`lab-agent ${agent === option.id ? "lab-agent-selected" : ""}`}>
                <span className="lab-agent-icon" aria-hidden>{option.glyph}</span>
                <span><strong>{option.label}</strong><small>{option.description}</small></span><span aria-hidden>{agent === option.id ? "●" : "○"}</span>
              </button>
            ))}
            <button disabled={busy} onClick={launch} className="signal-primary mt-1 w-full disabled:opacity-50">{busy ? "Executing…" : `▶ Run ${selected.label}`}</button>
            <p className="text-[11px] leading-relaxed text-muted">Runs are rate-limited. No outreach is sent. Agent mode is reported by the server.</p>
          </div>
          <div className="lab-output">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="lab-label m-0">Execution trace</h3><span className={`lab-run-state ${busy ? "lab-run-running" : ""}`}>{displayStatus}</span>
            </div>
            <div className="lab-step-rail" aria-label="Execution progress">
              {[
                { label: "Delegated", done: !!run },
                { label: "Tool execution", done: calls.length > 0 },
                { label: "Result", done: complete },
              ].map((stage, index) => <div key={stage.label} className={`lab-stage ${stage.done ? "lab-stage-done" : ""}`}><span>{stage.done ? "✓" : index + 1}</span><b>{stage.label}</b></div>)}
            </div>
            {err && <p role="alert" className="lab-error">{err}</p>}
            <div role="log" aria-live="polite" className="lab-log">
              {!run && !busy && <div className="lab-empty"><span aria-hidden>◇</span><strong>Ready for your instruction</strong><p>Choose an agent to see executed tools and results here.</p></div>}
              {busy && !run && <p className="p-4 text-sm text-muted">Connecting to the runtime…</p>}
              {run && <div className="lab-run-meta"><span>{run.mode}</span><span>{run.id}</span></div>}
              <AnimatePresence initial={false}>
                {run?.steps.map((step, i) => (
                  <motion.div key={`${run.id}-${i}`} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="lab-log-row">
                    <span className="lab-log-index">{String(i + 1).padStart(2, "0")}</span>
                    <div><strong>{step.type === "tool" ? toolNames[step.tool || ""] || step.tool : step.detail}</strong>{step.type === "tool" && <small>{step.tool}</small>}</div>
                    {step.type === "tool" && <span className="lab-log-ms">{step.ms ?? 0} ms</span>}
                  </motion.div>
                ))}
              </AnimatePresence>
              {busy && run && <div className="lab-log-row lab-wait"><span className="lab-spinner" aria-hidden/><span>Waiting for the next execution event…</span></div>}
            </div>
            {complete && run?.result && <div className="lab-result"><div className="flex items-center justify-between gap-3"><strong>Deliverable ready</strong><button onClick={download} className="lab-download">Download .md ↓</button></div><pre>{run.result}</pre></div>}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <article className="lab-monitor">
          <div className="lab-monitor-head"><h3>Project health</h3><span>{healthState === "ready" ? `${up}/${health.length} reachable` : healthState === "loading" ? "Checking" : "Unavailable"}</span></div>
          {healthAt && <p className="mb-3 text-[11px] text-muted">Last fetched {healthAt} · cached checks refresh periodically</p>}
          <div className="space-y-1.5">
            {healthState === "loading" && <p className="text-sm text-muted">Loading deployment checks…</p>}
            {healthState === "error" && <p className="text-sm text-muted">Health check unavailable. Last rows may be stale.</p>}
            {health.map(h => <a key={h.name} href={h.url} target="_blank" rel="noopener noreferrer" className="lab-monitor-row"><span className={h.ok ? "lab-good" : "lab-bad"} aria-label={h.ok ? "Reachable" : "Check failed"}>●</span><span>{h.name}</span><small>{h.ok ? `${h.ms} ms` : h.status || "Timeout"}</small></a>)}
          </div>
        </article>
        <article className="lab-monitor">
          <div className="lab-monitor-head"><h3>Event bus</h3><span>Shared activity</span></div>
          {activityState === "error" && <p className="mb-2 text-[11px] text-muted">Activity refresh unavailable.</p>}
          {events.length ? events.slice(0, 7).map((event, i) => <div key={`${event.created}-${i}`} className="lab-monitor-row"><span className="text-muted">⇄</span><span>{event.app}<small className="block">{event.type.replace(/_/g," ")}</small></span><small>{new Date(event.created).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small></div>) : <p className="text-sm leading-relaxed text-muted">{activityState === "loading" ? "Reading activity…" : "No recent events recorded."}</p>}
        </article>
        <article className="lab-monitor">
          <div className="lab-monitor-head"><h3>Scheduled pipeline</h3><span>07:00 UTC daily</span></div>
          {pipe.length ? pipe.slice(0, 6).map((row, i) => <div key={i} className="lab-monitor-row"><span>↻</span><span>{row.kind}<small className="block">{row.stats?.date || "Recorded run"}</small></span><small>{row.kind === "health-check" ? `${row.stats?.up ?? 0}/${row.stats?.total ?? 0} up` : row.checks?.map(c => c.status === "pass" ? "✓" : c.status === "warn" ? "△" : "✗").join(" ") || "—"}</small></div>) : <p className="text-sm leading-relaxed text-muted">{activityState === "loading" ? "Reading scheduled runs…" : "No runs recorded. Scheduling requires CRON_SECRET in the deployment."}</p>}
        </article>
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-muted">Sandbox data is synthetic. Runtime mode, tool executions and deployment checks are reported by the backend; no fake status or animated progress is generated.</p>
    </section>
  );
}
