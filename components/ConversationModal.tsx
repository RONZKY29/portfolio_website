"use client";

import { useEffect, useMemo, useState } from "react";
import useModalA11y from "./useModalA11y";
import { AnimatePresence, motion } from "framer-motion";
import Portal from "./Portal";
import Icon from "./Icon";

const TYPES = ["Automation Audit", "Business Automation", "AI / MCP Build", "CRM System", "Dashboard & Reporting", "Executive Support"];
const TIMELINES = ["ASAP", "1–2 Months", "This Quarter", "Exploring"];
const BUDGETS = ["< $500", "$500 – 2k", "$2k – 5k", "$5k+", "Flexible"];

function Confetti() {
  const bits = useMemo(() => Array.from({ length: 26 }, (_, i) => ({
    left: 8 + ((i * 37) % 84),
    delay: (i % 9) * 0.07,
    hue: [168, 210, 48, 280][i % 4],
    dur: 1.1 + ((i * 13) % 7) / 10,
  })), []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden" aria-hidden>
      <style>{`@keyframes confettiFall { 0% { transform: translateY(-10%) rotate(0); opacity: 0; } 12% { opacity: 1; } 100% { transform: translateY(620%) rotate(260deg); opacity: 0; } }`}</style>
      {bits.map((b, i) => (
        <span
          key={i}
          className="absolute top-0 h-2 w-1.5 rounded-[2px]"
          style={{
            left: `${b.left}%`,
            background: `hsl(${b.hue} 80% 65%)`,
            animation: `confettiFall ${b.dur}s ${b.delay}s ease-in both`,
          }}
        />
      ))}
    </div>
  );
}

export default function ConversationModal({ open, onClose, presetType = null }: { open: boolean; onClose: () => void; presetType?: string | null }) {
  useModalA11y(open, onClose, "inquiry-panel");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState(TYPES[0]);
  useEffect(() => {
    if (open) {
      setStatus((st) => (st === "sent" ? "idle" : st)); // a fresh open gets a fresh form
      if (presetType && TYPES.includes(presetType)) setType(presetType);
    }
  }, [open, presetType]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [budget, setBudget] = useState(BUDGETS[4]);
  const [brief, setBrief] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const valid = name.trim().length > 0 && emailOk && brief.trim().length >= 10;

  const mailtoFallback = () => {
    const body = encodeURIComponent(
      `Hi Ronric,\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nProject type: ${type}\nTimeline: ${timeline}\nBudget: ${budget}\n\nBrief:\n${brief}\n`
    );
    window.location.href = `mailto:ronricmanguiat29@gmail.com?subject=${encodeURIComponent(`Inquiry — ${type}`)}&body=${body}`;
  };

  const send = async () => {
    if (!valid || status === "sending") return;
    setStatus("sending");
    setNote("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, type, timeline, budget, brief, website: hp }),
      });
      if (res.ok) { setStatus("sent"); return; }
      const data = await res.json().catch(() => ({}));
      if (res.status === 503) {
        setStatus("idle");
        setNote("Email relay is being connected — your email app opened with everything pre-filled.");
        mailtoFallback();
        return;
      }
      setStatus("error");
      setNote(data.error || "Could not send — use the email button below.");
    } catch {
      setStatus("error");
      setNote("Network hiccup — could not send. Use the email button below.");
    }
  };

  return (
    <Portal>
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Start a conversation"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            onClick={(e) => e.stopPropagation()}
            id="inquiry-panel"
            className="relative grid max-h-[88vh] w-full max-w-3xl gap-8 overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.12] bg-[#0D1420] p-8 shadow-2xl shadow-black/60 md:grid-cols-5"
          >
            {status === "sent" && <Confetti />}
            <button onClick={onClose} data-autofocus aria-label="Close inquiry form" className="absolute right-4 top-3 font-mono text-sm text-white/40 hover:text-white"><Icon name="close" size={13} /></button>

            <div className="relative md:col-span-2">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">Direct inquiry</p>
              <h3 className="mb-4 text-3xl font-bold text-white">
                Start a <span className="serif-accent font-medium">conversation</span>.
              </h3>
              <p className="text-[13px] leading-relaxed text-white/50">
                Share your project goals or system needs. Inquiries deliver straight to
                <span className="text-white/80"> ronricmanguiat29@gmail.com</span> —
                replies within one business day, GMT+8.
              </p>
              <div className="mt-6 space-y-2 font-mono text-[11px] text-white/45">
                <p>✉ ronricmanguiat29@gmail.com</p>
                <p>📍 Philippines · GMT+8</p>
                <p>⏱ Replies within one business day</p>
              </div>
            </div>

            {status === "sent" ? (
              <div className="relative flex flex-col items-center justify-center gap-3 py-16 text-center md:col-span-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/10 text-2xl text-emerald-300">✓</span>
                <h4 className="text-xl font-semibold text-white">Inquiry sent</h4>
                <p className="max-w-xs text-[13px] leading-relaxed text-white/50">
                  Delivered to ronricmanguiat29@gmail.com — expect a reply within one business day (GMT+8).
                </p>
                <button onClick={onClose} className="mt-2 rounded-full border border-white/20 px-6 py-2 text-sm text-white/70 transition hover:text-white">
                  Close
                </button>
              </div>
            ) : (
            <div className="relative space-y-4 md:col-span-3">
              <div className="grid grid-cols-2 gap-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name *" aria-label="Your name (required)" required
                  className="rounded-xl border border-white/[0.12] bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email *" type="email" aria-label="Your email (required)" required
                  className="rounded-xl border border-white/[0.12] bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
              </div>
              <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company / brand" aria-label="Company or brand"
                className="w-full rounded-xl border border-white/[0.12] bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
              <input value={hp} onChange={(e) => setHp(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" placeholder="Website"
                className="absolute -left-[9999px] top-0 h-px w-px opacity-0" />
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">Project type</p>
                <div className="flex flex-wrap gap-2">
                  {TYPES.map((t) => (
                    <button key={t} onClick={() => setType(t)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] transition ${type === t ? "bg-white text-black" : "border border-white/15 text-white/60 hover:border-white/40"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">Target timeline</p>
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((t) => (
                    <button key={t} onClick={() => setTimeline(t)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] transition ${timeline === t ? "bg-white text-black" : "border border-white/15 text-white/60 hover:border-white/40"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">Budget range <span className="opacity-60">(optional)</span></p>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <button key={b} onClick={() => setBudget(b)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] transition ${budget === b ? "bg-white text-black" : "border border-white/15 text-white/60 hover:border-white/40"}`}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">Project brief / message *</p>
                  <span className="font-mono text-[10px] text-white/50">{brief.length} / 1000</span>
                </div>
                <textarea value={brief} onChange={(e) => setBrief(e.target.value.slice(0, 1000))} rows={4} aria-label="Project brief or message (required)" required
                  placeholder="Share what you are building, key workflows, or what eats your team's hours…"
                  className="w-full resize-none rounded-xl border border-white/[0.12] bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
              </div>
              <button onClick={send} disabled={!valid || status === "sending"}
                className="w-full rounded-full bg-white py-3 text-sm font-semibold text-black transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35">
                {status === "sending" ? "⟳ Sending…" : "✈ Send Inquiry"}
              </button>
              <p aria-live="polite" className={`text-center font-mono text-[10px] ${status === "error" ? "text-red-300/80" : "text-white/55"}`}>
                {note || "Delivers straight to my inbox — replies within one business day. If sending fails, your email app opens pre-filled as the fallback."}
              </p>
              {status === "error" && (
                <button onClick={mailtoFallback} className="w-full rounded-full border border-white/20 py-2.5 text-xs text-white/70 transition hover:text-white">
                  ✉ Email me directly instead
                </button>
              )}
            </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </Portal>
  );
}
