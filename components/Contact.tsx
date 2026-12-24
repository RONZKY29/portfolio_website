"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import ConversationModal from "./ConversationModal";

const STARS = Array.from({ length: 70 }, (_, i) => ({
  left: (i * 137.5) % 100,
  top: (i * 73.3) % 100,
  delay: (i % 10) * 0.33,
  size: i % 7 === 0 ? 3 : 2,
}));

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<string | null>(null);
  useEffect(() => {
    const onOpen = (e: Event) => {
      const t = (e as CustomEvent).detail?.type;
      setPreset(typeof t === "string" ? t : null);
      setOpen(true);
    };
    window.addEventListener("open-inquiry", onOpen);
    return () => window.removeEventListener("open-inquiry", onOpen);
  }, []);
  return (
    <section id="contact" className="relative overflow-hidden py-32 text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-[#060a10] via-[#0a1626] to-[#060a10]" />
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}

      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-white/60">
            Ready to collaborate?
          </p>
          <motion.h2
            initial={{ opacity: 0.15, filter: "blur(5px)", y: 18 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="mb-10 text-4xl font-bold leading-tight text-[#fafafa] md:text-6xl">
            Let&apos;s build your next<br />
            <span className="serif-accent font-medium text-white">automation</span> together.
          </motion.h2>
          <p className="mb-8 font-mono text-[10.5px] uppercase tracking-[0.3em] text-white/60">
            — two ways in: the 60-second form, or direct email —
          </p>
        </Reveal>

        {/* collaboration ticket */}
        <Reveal delay={0.15}>
          <motion.div
            whileHover={{ rotate: -1.5, scale: 1.04 }}
            animate={{ y: [0, -9, 0], rotate: [-1.1, 1.1, -1.1] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto mb-10 w-72 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#122031] to-[#070b12] p-6 text-left shadow-2xl shadow-black/50"
          >
            <span aria-hidden className="badge-sheen pointer-events-none absolute inset-0 rounded-2xl" />
            <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              <span>Collection &apos;26<br />@ronzky29</span>
              <span className="text-right">Seat 01<br />Row RM</span>
            </div>
            <div className="my-6 flex items-center justify-center gap-4 text-4xl text-white/80">
              <span className="serif italic">⬡</span>
              <span className="serif italic">✶</span>
            </div>
            <p className="serif text-xl italic text-white">Ronric Manguiat</p>
            <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.25em] text-white/45">
              Project collaboration pass · PH
            </p>
          </motion.div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:ronricmanguiat29@gmail.com"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 font-mono text-[12.5px] text-white transition hover:border-white/50"
            >
              ronricmanguiat29@gmail.com ↗
            </a>
            <button
              onClick={() => setOpen(true)}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#0a0a0a] transition hover:opacity-85"
            >
              ⚡ Open Message Form →
            </button>
          </div>
        </Reveal>

        <footer className="mt-24 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-8 font-mono text-[11px] text-white/45">
          <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          <span>Available for projects</span>
          <span>© 2026 Ronric Manguiat</span>
        </footer>
      </div>
      <ConversationModal open={open} onClose={() => { setOpen(false); setPreset(null); }} presetType={preset} />
    </section>
  );
}
