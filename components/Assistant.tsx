"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/* Floating portfolio assistant. Grounded on the curated knowledge base via
   /api/assistant; the mode badge tells the truth (live-<provider> or
   local FAQ). Popover, not a modal — the page stays usable behind it. */

type Msg = { role: "user" | "bot"; text: string; mode?: string };

const CHIPS = [
  "Can he automate my weekly client reports?",
  "What would he automate first for an e-commerce brand?",
  "Is the demo data real?",
  "How do I hire him?",
];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Hi — I answer questions about Ronric's verified experience, skills and projects, from a curated knowledge base. Ask away, or tap a suggestion." },
  ]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = async (preset?: string) => {
    const question = (preset ?? q).trim();
    if (!question || busy) return;
    setQ("");
    setBusy(true);
    setMsgs((m) => [...m, { role: "user", text: question }]);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      const text = data.answer || data.error || "Something hiccuped — try again.";
      setMode(data.mode || "");
      setMsgs((m) => [...m, { role: "bot", text, mode: data.mode }]);
    } catch {
      setMsgs((m) => [...m, { role: "bot", text: "Network hiccup — try again, or email ronricmanguiat29@gmail.com." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[140] flex flex-col items-end gap-3">
      {open && (
        <div id="assistant-panel" className="flex max-h-[70vh] w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D1420] shadow-2xl shadow-black/60">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span aria-hidden className="text-blue-300"><Icon name="spark" size={12} /></span>
            <b className="text-[13.5px] text-white">Ask about Ronric</b>
            <span className="ml-auto font-mono text-[9.5px] uppercase tracking-wider text-white/60">
              {mode ? (mode.startsWith("live") ? `● ${mode}` : "● curated FAQ") : "grounded answers"}
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close assistant" className="ml-1 text-white/40 hover:text-white">✕</button>
          </div>
          <div ref={scrollRef} role="log" aria-live="polite" className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain p-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                  m.role === "user" ? "ml-auto bg-[#4D9FFF] font-medium text-[#071a33]" : "border border-white/10 bg-white/[0.04] text-white/75"
                }`}
              >
                {m.text}
              </div>
            ))}
            {busy && <div className="animate-pulse motion-reduce:animate-none text-[12px] text-white/60">thinking…</div>}
          </div>
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {CHIPS.map((c) => (
              <button key={c} onClick={() => ask(c)} disabled={busy}
                className="rounded-full border border-white/10 px-2.5 py-1 text-[10.5px] text-white/50 transition hover:border-blue-300/50 hover:text-blue-200 disabled:opacity-40">
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-2 border-t border-white/10 p-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && ask()}
              placeholder="e.g. what's real in the demos?"
              aria-label="Ask a question about Ronric"
              className="flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12.5px] text-white placeholder-white/30 outline-none focus:border-blue-300/50"
            />
            <button onClick={() => ask()} disabled={busy || !q.trim()}
              className="rounded-full bg-[#4D9FFF] px-4 py-2 text-[12.5px] font-bold text-[#071a33] transition hover:bg-[#7ab4ff] disabled:opacity-40">
              Ask
            </button>
          </div>
          <p className="px-4 pb-3 text-[11px] leading-snug text-white/60">
            Answers come only from a curated, verified knowledge base — "not in my notes" is an honest answer. Rate-limited public demo.
          </p>
        </div>
      )}
      <button
        ref={toggleRef}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0D1420]/95 px-4 py-2.5 text-[13px] font-semibold text-white shadow-xl shadow-black/40 backdrop-blur transition hover:border-blue-300/60"
      >
        <span aria-hidden className="text-blue-300"><Icon name="spark" size={12} /></span> {open ? "Close" : "Ask about Ronric"}
      </button>
    </div>
  );
}
