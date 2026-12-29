"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import ConversationModal from "./ConversationModal";
import ContactSky from "./ContactSky";
import Magnetic from "./Magnetic";
import { EASE } from "../lib/motion";

/* §08 — the finale: glowing separator, oversized editorial marquee, deep
   sky, masked headline, the premium collaboration pass (CSS 3D only), and
   magnetic contact controls. */

function GeoMark() {
  return (
    <svg width="152" height="44" viewBox="0 0 152 44" fill="none" aria-hidden className="opacity-90">
      <circle cx="22" cy="22" r="8" stroke="rgba(195,214,242,0.85)" strokeWidth="1.3" />
      <circle cx="22" cy="22" r="2.6" fill="#8fc1ff" />
      <path d="M31 22 H60" stroke="rgba(195,214,242,0.4)" strokeWidth="1" strokeDasharray="3 4" />
      <rect x="64" y="16" width="12" height="12" rx="2.5" stroke="rgba(195,214,242,0.85)" strokeWidth="1.3" transform="rotate(45 70 22)" />
      <path d="M80 22 H109" stroke="rgba(195,214,242,0.4)" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M121 12 l10 10 -10 10 -10 -10 z" stroke="rgba(195,214,242,0.85)" strokeWidth="1.3" />
      <circle cx="121" cy="22" r="2.2" fill="#8fc1ff" />
    </svg>
  );
}

/* the premium collaboration pass — dark metallic, cursor tilt, moving
   reflective highlight, perspective entrance; clicking opens the form */
function CollabPass({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const tx = useMotionValue(0.5);
  const ty = useMotionValue(0.5);
  const sx = useSpring(tx, { stiffness: 170, damping: 19 });
  const sy = useSpring(ty, { stiffness: 170, damping: 19 });
  const rotX = useTransform(sy, [0, 1], [8, -8]);
  const rotY = useTransform(sx, [0, 1], [-8, 8]);
  const gx = useTransform(sx, (v) => v * 100);
  const gy = useTransform(sy, (v) => v * 100);
  const shine = useMotionTemplate`radial-gradient(190px circle at ${gx}% ${gy}%, rgba(255,255,255,0.16), transparent 62%)`;
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.86, rotateX: 18, y: 28 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: EASE }}
      style={{ perspective: 950 }}
      className="mx-auto mb-10 w-72"
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0], rotate: [-0.8, 0.8, -0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.button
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
          className="relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#1d212b] to-[#090b10] p-6 text-left shadow-xl shadow-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: shine }} />
          <span aria-hidden className="badge-sheen pointer-events-none absolute inset-0 rounded-2xl" />
          {/* dimensional edge */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <span aria-hidden className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            <span>Collection &apos;26<br />@ronzky29</span>
            <span className="text-right">Seat 01<br />Row RM</span>
          </div>
          <div className="my-6 flex items-center justify-center">
            <GeoMark />
          </div>
          <p className="serif text-xl italic text-white">Ronric Manguiat</p>
          <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.25em] text-white/55">
            Project collaboration pass&nbsp;·&nbsp;PH
          </p>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8fc1ff]/85">
            tap the pass to start a conversation →
          </p>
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

  /* the clipped lines can never observe themselves (they start fully
     hidden by the mask) — the visible h2 drives the reveal via variants */
  const lineVar = (delay: number) => ({
    hidden: { y: "112%" },
    show: { y: "0%", transition: { duration: 0.7, delay, ease: EASE } },
  });

  return (
    <section ref={secRef} id="contact" className="relative overflow-hidden pb-24 pt-10 text-center">
      {/* glowing separator after the trust section */}
      <div aria-hidden className="relative mb-8 h-px w-full">
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
        <span className="absolute inset-x-[18%] -top-[2px] h-[5px] bg-accent/35 blur-[7px]" />
      </div>

      {/* oversized editorial marquee */}
      <div aria-hidden className="relative mb-14 overflow-hidden whitespace-nowrap py-4">
        <motion.div
          className="flex w-max items-center gap-12"
          animate={inView && !reduce ? { x: ["0%", "-50%"] } : undefined}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((d) => (
            <span key={d} className="flex items-center gap-12 pr-12 text-[11vw] font-semibold leading-none tracking-tight text-navy md:text-[5.6vw]">
              <span>BUILD WHAT&apos;S <em className="serif font-medium italic text-accent">next</em></span>
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-accent/60" />
              <span>AUTOMATE WHAT <em className="serif font-medium italic text-accent">matters</em></span>
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-accent/60" />
            </span>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg via-blue-tint/70 to-bg" />
      <div className="absolute inset-0 -z-10"><ContactSky /></div>

      <div className="relative mx-auto max-w-3xl px-6 pt-6">
        <Reveal>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Ready to collaborate?
          </p>
        </Reveal>
        <motion.h2
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-10 text-4xl font-bold leading-tight text-navy md:text-6xl"
        >
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
            <motion.span variants={lineVar(0.05)} className="block">Let&apos;s build your next</motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
            <motion.span variants={lineVar(0.16)} className="block">
              <span className="serif-accent font-medium text-ink">automation</span> together.
            </motion.span>
          </span>
        </motion.h2>
        <Reveal>
          <p className="mb-8 font-mono text-[10.5px] uppercase tracking-[0.3em] text-muted">
            — two ways in: the 60-second form, or direct email —
          </p>
        </Reveal>

        <CollabPass onOpen={() => setOpen(true)} />

        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.2} className="inline-block">
              <a
                href="mailto:ronricmanguiat29@gmail.com"
                className="inline-block rounded-full border border-paper2 bg-bg px-6 py-3 font-mono text-[12.5px] text-ink transition hover:border-accent/50 hover:shadow-[0_0_20px_rgb(var(--accent)/0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                ronricmanguiat29@gmail.com ↗
              </a>
            </Magnetic>
            <Magnetic strength={0.2} className="inline-block">
              <button
                onClick={() => setOpen(true)}
                className="group inline-flex items-center gap-1.5 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-bg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                ⚡ Open Message Form
                <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
              </button>
            </Magnetic>
          </div>
        </Reveal>

        <footer className="mt-24 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-paper2 pt-8 font-mono text-[11px] text-muted">
          <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer" className="hover:text-navy">GitHub</a>
          <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer" className="hover:text-navy">LinkedIn</a>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-good opacity-50 motion-safe:animate-ping motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
            </span>
            Available for projects
          </span>
          <span>© 2026 Ronric Manguiat</span>
        </footer>
      </div>
      <ConversationModal open={open} onClose={() => { setOpen(false); setPreset(null); }} presetType={preset} />
    </section>
  );
}
