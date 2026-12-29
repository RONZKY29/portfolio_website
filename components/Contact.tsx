"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import ConversationModal from "./ConversationModal";
import ContactSky from "./ContactSky";
import Magnetic from "./Magnetic";
import { EASE } from "../lib/motion";

/* §08 — the finale. The section isolates its own stacking context: the
   gradient and sky sit at z-0, every piece of content at z-10, so the
   atmosphere actually renders behind the pass. */

/* original abstract artwork — a dimensional node system for the pass */
function PassArt() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden className="h-full w-auto">
      <defs>
        <radialGradient id="pa-core" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#9cc4ff" />
          <stop offset="45%" stopColor="#3f6fb8" />
          <stop offset="100%" stopColor="#101b30" />
        </radialGradient>
        <linearGradient id="pa-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(190,214,248,0.9)" />
          <stop offset="100%" stopColor="rgba(190,214,248,0.08)" />
        </linearGradient>
      </defs>
      {/* orbit ellipses give the object depth */}
      <ellipse cx="60" cy="62" rx="46" ry="18" stroke="url(#pa-ring)" strokeWidth="1" transform="rotate(-18 60 62)" />
      <ellipse cx="60" cy="62" rx="34" ry="30" stroke="rgba(190,214,248,0.22)" strokeWidth="0.8" transform="rotate(32 60 62)" />
      {/* connected satellites */}
      <path d="M26 46 L45 56 M93 40 L74 52 M88 86 L71 72 M33 84 L48 71" stroke="rgba(190,214,248,0.35)" strokeWidth="0.9" strokeDasharray="2.5 3.5" />
      <circle cx="26" cy="46" r="2.6" fill="#cfe0fb" />
      <circle cx="93" cy="40" r="2.2" fill="#9db9e6" />
      <circle cx="88" cy="86" r="2.4" fill="#b7cdf1" />
      <circle cx="33" cy="84" r="1.9" fill="#8aa6d6" />
      {/* core sphere */}
      <circle cx="60" cy="60" r="17" fill="url(#pa-core)" />
      <circle cx="60" cy="60" r="17" stroke="rgba(210,228,255,0.5)" strokeWidth="0.8" />
      <ellipse cx="54" cy="53" rx="7" ry="4.5" fill="rgba(255,255,255,0.35)" transform="rotate(-24 54 53)" />
    </svg>
  );
}

/* the collaboration pass — a landscape, metallic, collectible object */
function CollabPass({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const tx = useMotionValue(0.5);
  const ty = useMotionValue(0.5);
  const sx = useSpring(tx, { stiffness: 170, damping: 19 });
  const sy = useSpring(ty, { stiffness: 170, damping: 19 });
  const rotX = useTransform(sy, [0, 1], [7, -7]);
  const rotY = useTransform(sx, [0, 1], [-9, 9]);
  const gx = useTransform(sx, (v) => v * 100);
  const gy = useTransform(sy, (v) => v * 100);
  const shine = useMotionTemplate`radial-gradient(220px circle at ${gx}% ${gy}%, rgba(255,255,255,0.2), transparent 58%)`;
  const streak = useMotionTemplate`linear-gradient(105deg, transparent ${useTransform(sx, (v) => v * 70)}%, rgba(255,255,255,0.08) ${useTransform(sx, (v) => v * 70 + 12)}%, transparent ${useTransform(sx, (v) => v * 70 + 24)}%)`;
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.86, rotateX: 16, y: 24 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.75, ease: EASE }}
      style={{ perspective: 1000 }}
      className="mx-auto mb-8 w-[335px] max-w-[88vw]"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -7, 0], rotate: [-1.6, -0.6, -1.6] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ rotate: -1.6 }}
      >
        <motion.button
          id="collab-pass"
          type="button"
          onClick={onOpen}
          aria-label="Open the message form"
          onPointerMove={(e) => {
            if (reduce) return;
            const r = e.currentTarget.getBoundingClientRect();
            tx.set((e.clientX - r.left) / r.width);
            ty.set((e.clientY - r.top) / r.height);
          }}
          onPointerLeave={() => { tx.set(0.5); ty.set(0.5); }}
          style={reduce ? undefined : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
          whileHover={reduce ? undefined : { scale: 1.03 }}
          className="relative block aspect-[335/196] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#262a33] via-[#14171e] to-[#07090d] p-5 text-left shadow-[0_24px_60px_-18px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {/* metal: brushed sheen, moving reflection, dimensional edges */}
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,transparent_28%,rgba(255,255,255,0.045)_52%,transparent_75%)]" />
          <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: shine }} />
          <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: streak }} />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <span aria-hidden className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
          <span aria-hidden className="pointer-events-none absolute inset-y-6 left-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
          <span aria-hidden className="pointer-events-none absolute inset-[1px] rounded-[15px] border border-white/[0.05]" />

          <div className="relative flex h-full gap-4">
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.3em] text-[#9db6dc]/80">
                Project collaboration pass
              </p>
              <p className="serif mt-auto text-[22px] italic leading-tight text-white">Ronric Manguiat</p>
              <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/50">
                Automation &amp; AI{"\u00A0"}systems{"\u00A0"}·{"\u00A0"}PH
              </p>
              <div aria-hidden className="mt-3 h-px w-24 bg-gradient-to-r from-white/25 to-transparent" />
              <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-[#8fc1ff]/90">
                Tap to start a conversation →
              </p>
            </div>
            <div className="flex w-[108px] shrink-0 items-center justify-center">
              <PassArt />
            </div>
          </div>
          <span className="serif absolute right-4 top-3.5 text-[15px] italic text-white/70">RM</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const secRef = useRef<HTMLElement>(null);
  const inView = useInView(secRef, { margin: "140px 0px" });

  useEffect(() => {
    const onOpen = (e: Event) => {
      const t = (e as CustomEvent).detail?.type;
      setPreset(typeof t === "string" ? t : null);
      setOpen(true);
    };
    window.addEventListener("open-inquiry", onOpen);
    return () => window.removeEventListener("open-inquiry", onOpen);
  }, []);

  const lineVar = (delay: number) => ({
    hidden: { y: "112%" },
    show: { y: "0%", transition: { duration: 0.7, delay, ease: EASE } },
  });

  return (
    <section ref={secRef} id="contact" className="relative isolate overflow-hidden pb-16 pt-8 text-center">
      {/* background layers — z-0 inside the section's own stacking context */}
      <div aria-hidden className="absolute inset-0 z-0 bg-gradient-to-b from-bg via-blue-tint/70 to-bg" />
      <div aria-hidden className="absolute inset-0 z-0"><ContactSky /></div>

      <div className="relative z-10">
        {/* glowing separator after the trust section */}
        <div aria-hidden className="relative mb-6 h-px w-full">
          <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
          <span className="absolute inset-x-[18%] -top-[2px] h-[5px] bg-accent/35 blur-[7px]" />
        </div>

        {/* oversized editorial strip — one elegant serif voice */}
        <div aria-hidden className="relative mb-6 overflow-hidden whitespace-nowrap py-3">
          <motion.div
            className="flex w-max items-center gap-10"
            animate={inView && !reduce ? { x: ["0%", "-50%"] } : undefined}
            transition={{ duration: 32, ease: "linear", repeat: Infinity }}
          >
            {[0, 1].map((d) => (
              <span key={d} className="serif flex items-center gap-10 pr-10 text-[9vw] font-light italic leading-none text-navy/90 md:text-[4.6vw]">
                <span>Build what&apos;s next</span>
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-navy/35" />
                <span>Automate what matters</span>
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-navy/35" />
              </span>
            ))}
          </motion.div>
        </div>

        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
              Ready to collaborate?
            </p>
          </Reveal>
          <motion.h2
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-6 text-[28px] font-medium leading-tight tracking-tight text-navy md:text-[44px]"
          >
            <span className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
              <motion.span variants={lineVar(0.05)} className="block">Let&apos;s build your next</motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
              <motion.span variants={lineVar(0.16)} className="block">
                <span className="serif-accent italic">automation</span> together.
              </motion.span>
            </span>
          </motion.h2>
          <Reveal>
            <p className="mb-6 font-mono text-[10.5px] uppercase tracking-[0.3em] text-muted">
              — two ways in: the 60-second form, or direct email —
            </p>
          </Reveal>

          <CollabPass onOpen={() => setOpen(true)} />

          <Reveal delay={0.15}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.2} className="inline-block">
                <button
                  onClick={() => setOpen(true)}
                  className="group inline-flex items-center gap-1.5 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-bg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  ⚡ Open Message Form
                  <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
                </button>
              </Magnetic>
              <Magnetic strength={0.2} className="inline-block">
                <a
                  href="mailto:ronricmanguiat29@gmail.com"
                  className="inline-block rounded-full border border-paper2 bg-bg/70 px-6 py-3 font-mono text-[12.5px] text-ink backdrop-blur transition hover:border-accent/50 hover:shadow-[0_0_20px_rgb(var(--accent)/0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  ronricmanguiat29@gmail.com ↗
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {/* balanced closing footer */}
          <footer className="mt-14 border-t border-paper2 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-mono text-[11px] text-muted">
              <span className="flex items-center gap-5">
                <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer" className="transition hover:text-navy">GitHub</a>
                <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer" className="transition hover:text-navy">LinkedIn</a>
              </span>
              <span className="flex items-center gap-5">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-good opacity-50 motion-safe:animate-ping motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
                  </span>
                  Available for projects
                </span>
                <span aria-hidden className="h-3 w-px bg-paper2" />
                <span>© 2026 Ronric Manguiat</span>
              </span>
            </div>
          </footer>
        </div>
      </div>
      <ConversationModal open={open} onClose={() => { setOpen(false); setPreset(null); }} presetType={preset} />
    </section>
  );
}
