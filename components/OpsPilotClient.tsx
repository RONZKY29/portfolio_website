"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* OpsPilot AI — the command center over the hub's real agent engine.
   Everything shown comes from the API: runs, steps, memory, approvals,
   cross-app events. Mode badges tell the truth: live-model vs tool-sandbox,
   durable vs ephemeral storage. */

type Agent = { id: string; name: string; icon: string; mission: string; tools: string[]; needsApproval: boolean };

const OUTCOMES: Record<string, string> = {
  analyst: "Replaces the Monday-morning dashboard crawl.",
  reporter: "This exact report can land in an inbox every Monday, 7am.",
  crm: "Drafts the outreach; a human always approves before anything sends.",
  exec: "The operator briefing, ready before the coffee.",
  qa: "A second agent that re-checks the first one's math.",
};
type Run = {
  id: string; agent: string; task: string; status: string; mode: string;
  steps: any[]; result: string; tokens_in: number; tokens_out: number;
  needs_approval: boolean; approved: boolean | null; created: string;
};

const mono = "font-mono text-[10.5px] uppercase tracking-[0.18em]";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function md(s: string) {
  let h = esc(s || "");
  h = h.replace(/^### (.*)$/gm, '<span class="block mt-2 font-bold text-white">$1</span>');
  h = h.replace(/^## (.*)$/gm, '<span class="block mt-2 text-[15px] font-bold text-white">$1</span>');
  h = h.replace(/^# (.*)$/gm, '<span class="block mt-2 text-[17px] font-bold text-white">$1</span>');
  h = h.replace(/\*\*(.+?)\*\*/g, '<b class="text-white">$1</b>');
  h = h.replace(/^\|(.+)\|$/gm, '<span class="block font-mono text-[11.5px] text-white/70">|$1|</span>');
  return h.replace(/\n/g, "<br/>");
}
const modeLabel = (m: string) => (m === "tool-sandbox" ? "demo plan" : m);
const STATUS_CLS: Record<string, string> = {
  running: "text-amber-300 border-amber-300/40",
  done: "text-emerald-300 border-emerald-300/40",
  "awaiting-approval": "text-blue-300 border-blue-300/40",
  rejected: "text-white/50 border-white/20",
  error: "text-red-300 border-red-300/40",
};

export default function OpsPilotClient() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const [memory, setMemory] = useState<Record<string, any[]>>({});
  const [events, setEvents] = useState<any[]>([]);
  const [liveModel, setLiveModel] = useState(false);
  const [prov, setProv] = useState<string | null>(null);
  const [durable, setDurable] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [task, setTask] = useState("");
  const [err, setErr] = useState("");
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tokensRef = useRef<Record<string, string>>({}); // approve tokens for runs delegated in THIS session

  const refresh = useCallback(async () => {
    try {
      const [r1, r2] = await Promise.all([
        fetch("/api/ops/runs").then((r) => r.json()),
        fetch("/api/events").then((r) => r.json()),
      ]);
      if (r1.agents) setAgents(r1.agents);
      if (r1.runs)
        setRuns((prev) => {
          // #8: merge — never let an empty ephemeral-instance response wipe local state
          const byId = new Map<string, Run>(r1.runs.map((r: Run) => [r.id, r]));
          for (const p of prev) if (!byId.has(p.id)) byId.set(p.id, p);
          return Array.from(byId.values()).sort((a, b) => +new Date(b.created) - +new Date(a.created));
        });
      if (r1.memory) setMemory(r1.memory);
      setLiveModel(!!r1.liveModel);
      setProv(r1.provider ?? null);
      setDurable(!!r1.durable);
      if (r2.events) setEvents(r2.events);
    } catch {}
  }, []);

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 12000);
    return () => clearInterval(t);
  }, [refresh]);

  const launch = async (a: Agent) => {
    setBusy(a.id);
    setErr("");
    setSel(null);
    if (pollRef.current) clearInterval(pollRef.current);
    pollRef.current = setInterval(refresh, 1600); // watch steps land while the run executes
    try {
      const res = await fetch("/api/ops/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: a.id, task: task.trim() || undefined }),
      });
      const data = await res.json();
      if (data.error) setErr(data.error);
      if (data.run) {
        if (data.approveToken) tokensRef.current[data.run.id] = data.approveToken;
        setRuns((rs) => [data.run, ...rs.filter((r) => r.id !== data.run.id)]);
        setSel(data.run.id);
      }
    } catch (e: any) {
      setErr("Network error: " + String(e?.message || e));
    } finally {
      if (pollRef.current) clearInterval(pollRef.current);
      setBusy(null);
      setTask("");
      refresh();
    }
  };

  const decide = async (id: string, approve: boolean) => {
    await fetch("/api/ops/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, approve, token: tokensRef.current[id] }),
    });
    refresh();
  };

  const download = (r: Run) => {
    const txt = `# ${r.agent} — ${new Date(r.created).toLocaleString()}\nMode: ${r.mode}\nTask: ${r.task}\n\n${r.result}\n`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/markdown" }));
    a.download = `${r.id}.md`;
    a.click();
  };

  const selected = runs.find((r) => r.id === sel) || runs[0];
  const approvals = runs.filter((r) => r.status === "awaiting-approval");

  return (
    <div className="min-h-screen bg-[#070B12] text-white/80">
      {/* header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070B12]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3.5">
          <a href="/" className="font-serif text-lg italic text-white">R.</a>
          <h1 className="text-[17px] font-bold text-white">
            ⚙ OpsPilot <span className="text-blue-300">AI</span>
            <span className={`${mono} ml-3 text-white/40`}>agent operations · WalkWell sandbox</span>
          </h1>
          <span className="ml-auto flex flex-wrap items-center gap-2">
            <span className={`${mono} rounded-full border px-3 py-1 ${liveModel ? "border-emerald-300/40 text-emerald-300" : "border-amber-300/40 text-amber-300"}`}>
              {liveModel ? `● live model loop · ${prov}` : "● demo plan mode — real tools, scripted plan"}
            </span>
            <span className={`${mono} rounded-full border px-3 py-1 ${durable ? "border-emerald-300/40 text-emerald-300" : "border-white/20 text-white/50"}`}>
              {durable ? "history: durable" : "history: per-deploy"}
            </span>
            <a href="/#work" className={`${mono} rounded-full border border-white/20 px-3 py-1 text-white/60 hover:text-white`}>← portfolio</a>
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[320px_1fr_320px]">
        {/* ---------------- roster ---------------- */}
        <section>
          <h2 className={`${mono} mb-3 text-white/40`}>Agent roster</h2>
          <div className="space-y-3">
            {agents.map((a) => (
              <div key={a.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-1 flex items-center gap-2.5">
                  <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/15 text-blue-300">{a.icon}</span>
                  <b className="text-[14px] text-white">{a.name}</b>
                  {a.needsApproval && <span className={`${mono} ml-auto text-blue-300`}>gated</span>}
                </div>
                <p className="mb-1.5 text-[12px] leading-relaxed text-white/50 line-clamp-2">{a.mission}</p>
                <p className="mb-2.5 text-[11.5px] font-medium leading-snug text-blue-200/90">→ {OUTCOMES[a.id]}</p>
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {a.tools.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-white/45">{t}</span>
                  ))}
                </div>
                <button
                  onClick={() => launch(a)}
                  disabled={!!busy}
                  className="w-full rounded-full bg-[#4D9FFF] py-2 text-[13px] font-bold text-[#071a33] transition hover:bg-[#7ab4ff] disabled:opacity-40"
                >
                  {busy === a.id ? "⟳ running…" : "▶ Delegate task"}
                </button>
              </div>
            ))}
          </div>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Optional: override the task before delegating…"
            aria-label="Custom task"
            className="mt-3 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[12.5px] text-white placeholder-white/30 outline-none focus:border-blue-300/50"
          />
        </section>

        {/* ---------------- console ---------------- */}
        <section>
          <h2 className={`${mono} mb-3 text-white/40`}>Run console</h2>
          {err && <p className="mb-3 rounded-xl border border-red-300/30 bg-red-400/10 px-4 py-2.5 text-[12.5px] text-red-200">{err}</p>}
          {!selected ? (
            <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center">
              <p aria-hidden className="mb-2 text-2xl text-blue-300/70">◈</p>
              <p className="mb-1 text-[14px] font-semibold text-white/80">Console idle</p>
              <p className="mx-auto mb-4 max-w-xs text-[12px] leading-relaxed text-white/50">
                Delegate a task to any agent on the left — its plan, every real tool call,
                timings and the deliverable land here as they happen.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                pick an agent → delegate → inspect the trace
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <b className="text-[15px] text-white">{selected.agent}</b>
                <span className={`${mono} rounded-full border px-2.5 py-0.5 ${STATUS_CLS[selected.status] || "text-white/50 border-white/20"}`}>{selected.status}</span>
                <span className={`${mono} rounded-full border border-white/15 px-2.5 py-0.5 text-white/50`}>{modeLabel(selected.mode)}</span>
                <span className={`${mono} ml-auto text-white/35`}>
                  {selected.tokens_in + selected.tokens_out > 0 ? `${selected.tokens_in}+${selected.tokens_out} tok · ` : ""}
                  {new Date(selected.created).toLocaleTimeString()}
                </span>
              </div>
              <p className="mb-4 rounded-xl bg-white/[0.04] px-3.5 py-2 text-[12px] text-white/55">◈ {selected.task}</p>

              <div className="mb-4 space-y-2">
                {(selected.steps || []).map((st: any, i: number) => (
                  <div key={i} className={`rounded-xl border px-3.5 py-2.5 font-mono text-[11.5px] leading-relaxed ${st.type === "error" ? "border-red-300/30 text-red-200" : st.type === "thought" ? "border-white/10 text-white/55" : st.type === "note" ? "border-amber-300/25 text-amber-200/80" : "border-blue-300/20 text-blue-200/90"}`}>
                    {st.type === "tool" ? (
                      <>
                        <span className="text-blue-300">→ {st.tool}</span>({JSON.stringify(st.args)}) <span className="text-white/35">· {st.ms}ms</span>
                        <span className="mt-1 block max-h-20 overflow-hidden text-white/40">{String(st.result).slice(0, 260)}</span>
                      </>
                    ) : (
                      <span>{st.type === "thought" ? "🧠 " : ""}{st.detail}</span>
                    )}
                  </div>
                ))}
                {selected.status === "running" && <div className="animate-pulse motion-reduce:animate-none rounded-xl border border-white/10 px-3.5 py-2.5 font-mono text-[11.5px] text-white/40">⟳ executing…</div>}
              </div>

              {selected.result && (
                <div className="rounded-xl border border-white/10 bg-[#0D1420] p-4 text-[13px] leading-relaxed text-white/75" dangerouslySetInnerHTML={{ __html: md(selected.result) }} />
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {selected.status === "awaiting-approval" &&
                  (tokensRef.current[selected.id] ? (
                    <>
                      <button onClick={() => decide(selected.id, true)} className="rounded-full bg-emerald-400/90 px-5 py-2 text-[12.5px] font-bold text-[#06130c] hover:bg-emerald-300">✓ Approve</button>
                      <button onClick={() => decide(selected.id, false)} className="rounded-full border border-white/20 px-5 py-2 text-[12.5px] text-white/60 hover:text-white">✗ Reject</button>
                    </>
                  ) : (
                    <span className="rounded-full border border-white/15 px-4 py-2 font-mono text-[10.5px] uppercase tracking-wider text-white/40">
                      🔒 approval belongs to the session that delegated this run
                    </span>
                  ))}
                {selected.result && (
                  <button onClick={() => download(selected)} className="ml-auto rounded-full border border-white/20 px-5 py-2 text-[12.5px] text-white/60 hover:text-white">⬇ Download deliverable (.md)</button>
                )}
              </div>
            </div>
          )}

          <p className="mt-4 text-[11.5px] leading-relaxed text-white/60">
            Honesty contract: the business data is synthetic (WalkWell is fictional), but executions are genuine — in
            live-model mode a real Claude model plans and calls these tools; in tool-sandbox mode the tools still really
            execute on a scripted plan and every run says which it was. Outreach drafts are never sent anywhere.
            Public demo is rate-limited with a daily token budget.{" "}
            <a href="https://github.com/RONZKY29/portfolio_website/blob/main/AGENTS.md" target="_blank" rel="noopener noreferrer" className="text-white/55 underline decoration-white/20 underline-offset-2 hover:text-white">Read the full architecture →</a>
          </p>
        </section>

        {/* ---------------- right rail ---------------- */}
        <section className="space-y-5">
          {approvals.length > 0 && (
            <div>
              <h2 className={`${mono} mb-3 text-blue-300`}>Approval queue · {approvals.length}</h2>
              <div className="space-y-2">
                {approvals.map((r) => (
                  <button key={r.id} onClick={() => setSel(r.id)} className="block w-full rounded-xl border border-blue-300/30 bg-blue-400/10 px-3.5 py-2.5 text-left text-[12px] text-white/70 hover:border-blue-300/60">
                    <b className="text-white">{r.agent}</b> · needs a human decision
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className={`${mono} mb-3 text-white/40`}>Task history</h2>
            <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
              {runs.length === 0 && (
                <div className="rounded-xl border border-dashed border-white/10 px-3.5 py-3 text-[11.5px] leading-relaxed text-white/50">
                  No runs this session — delegate a task and it lands here{durable ? "" : " (resets on redeploy)"}.
                </div>
              )}
              {runs.map((r) => (
                <button key={r.id} onClick={() => setSel(r.id)} className={`block w-full rounded-lg border px-3 py-2 text-left text-[11.5px] transition ${sel === r.id ? "border-white/40 bg-white/[0.06]" : "border-white/10 hover:border-white/25"}`}>
                  <span className="text-white/80">{r.agent}</span>
                  <span className={`${mono} float-right ${STATUS_CLS[r.status]?.split(" ")[0] || "text-white/40"}`}>{r.status}</span>
                  <span className="block font-mono text-[10px] text-white/35">{new Date(r.created).toLocaleString()} · {modeLabel(r.mode)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className={`${mono} mb-3 text-white/40`}>Agent memory</h2>
            <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
              {Object.entries(memory).flatMap(([aid, rows]) =>
                (rows || []).map((m: any) => (
                  <div key={aid + m.k} className="rounded-lg border border-white/10 px-3 py-2 text-[11px] text-white/55">
                    <span className="font-mono text-[10px] text-blue-300">{aid}.{m.k}</span>
                    <span className="block">{m.v}</span>
                  </div>
                ))
              )}
              {Object.values(memory).every((r) => !r?.length) && (
                <p className="text-[12px] text-white/35">Empty — agents persist facts here with save_memory.</p>
              )}
            </div>
          </div>

          <div>
            <h2 className={`${mono} mb-3 text-white/40`}>Cross-app event feed</h2>
            <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
              {events.length === 0 && <p className="text-[12px] text-white/35">Events from FlowOps, DataDesk, ReportForge, Brandboard and the daily cron land here.</p>}
              {events.map((e: any, i: number) => (
                <div key={i} className="rounded-lg border border-white/10 px-3 py-2 font-mono text-[10.5px] text-white/55">
                  <span className="text-blue-300">{e.app}</span> · {e.type}
                  <span className="float-right text-white/30">{new Date(e.created).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
