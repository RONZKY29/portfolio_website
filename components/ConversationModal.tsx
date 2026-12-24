"use client";

import { useMemo, useState } from "react";
import useModalA11y from "./useModalA11y";
import { AnimatePresence, motion } from "framer-motion";

const TYPES = ["Business Automation", "AI / MCP Build", "CRM System", "Dashboard & Reporting", "Executive Support"];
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
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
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

export default function ConversationModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useModalA11y(open, onClose, "inquiry-panel");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [budget, setBudget] = useState(BUDGETS[4]);
  const [brief, setBrief] = useState("");

  const send = () => {
    const body = encodeURIComponent(
      `Hi Ronric,\n\nName: ${name}\nCompany: ${company}\nProject type: ${type}\nTimeline: ${timeline}\nBudget: ${budget}\n\nBrief:\n${brief}\n`
    );
    window.location.href = `mailto:ronricmanguiat29@gmail.com?subject=${encodeURIComponent(`Inquiry — ${type}`)}&body=${body}`;
  };

  return (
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
            className="relative grid max-h-[88vh] w-full max-w-3xl gap-8 overflow-y-auto overscroll-contain rounded-2xl border border-white/12 bg-[#101014] p-8 shadow-2xl shadow-black/60 md:grid-cols-5"
          >
            <Confetti />
            <button onClick={onClose} data-autofocus aria-label="Close inquiry form" className="absolute right-4 top-3 font-mono text-sm text-white/40 hover:text-white">✕</button>

            <div className="relative md:col-span-2">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Direct inquiry</p>
              <h3 className="mb-4 text-3xl font-bold text-white">
                Start a <span className="serif-accent font-medium">conversation</span>.
              </h3>
              <p className="text-[13px] leading-relaxed text-white/50">
                Share your project goals or system needs. Every inquiry opens a direct
                email to <span className="text-white/80">ronricmanguiat29@gmail.com</span> —
                replies within 24 hours, UTC+8.
              </p>
              <div className="mt-6 space-y-2 font-mono text-[11px] text-white/45">
                <p>✉ ronricmanguiat29@gmail.com</p>
                <p>📍 Philippines · GMT+8</p>
                <p>⏱ Replies within 24 hours</p>
              </div>
            </div>

            <div className="relative space-y-4 md:col-span-3">
              <div className="grid grid-cols-2 gap-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name *" aria-label="Your name (required)" required
                  className="rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company / brand" aria-label="Company or brand"
                  className="rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
              </div>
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
                  <span className="font-mono text-[10px] text-white/30">{brief.length} / 1000</span>
                </div>
                <textarea value={brief} onChange={(e) => setBrief(e.target.value.slice(0, 1000))} rows={4} aria-label="Project brief or message (required)" required
                  placeholder="Share what you are building, key workflows, or what eats your team's hours…"
                  className="w-full resize-none rounded-xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-white/40" />
              </div>
              <button onClick={send} disabled={!name.trim() || brief.trim().length < 10}
                className="w-full rounded-full bg-white py-3 text-sm font-semibold text-black transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35">
                ✈ Send Inquiry
              </button>
              <p className="text-center font-mono text-[10px] text-white/35">
                Opens your email app with everything pre-filled — nothing is sent silently.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
