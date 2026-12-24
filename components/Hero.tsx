"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import TilePortrait from "./TilePortrait";
import { useEffect, useRef, useState } from "react";
import MatrixBg from "./MatrixBg";

const ROLES = ["Business Automation & AI Systems Engineer", "Executive Virtual Assistant", "AI Systems Builder", "Automation Engineer"];

function RoleCycler() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI(x => (x + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  if (reduce) return <span className="serif-accent text-navy">{ROLES[0]}</span>;
  return (
    <span className="inline-grid align-bottom">
      {ROLES.map((r, k) => (
        <motion.span
          key={r}
          initial={false}
          animate={{ opacity: k === i ? 1 : 0, y: k === i ? 0 : 10, filter: k === i ? "blur(0px)" : "blur(6px)" }}
          transition={{ duration: 0.5 }}
          aria-hidden={k !== i}
          className="serif-accent col-start-1 row-start-1 whitespace-normal text-navy md:whitespace-nowrap"
        >
          {r}
        </motion.span>
      ))}
    </span>
  );
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
};

export default function Hero() {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 130, damping: 16 });
  const sy = useSpring(py, { stiffness: 130, damping: 16 });
  const rotateX = useTransform(sy, [0, 1], [5.5, -5.5]);
  const rotateY = useTransform(sx, [0, 1], [-6.5, 6.5]);
  const gx = useTransform(sx, (v) => v * 100);
  const gy = useTransform(sy, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.11), transparent 55%)`;
  const reduce = useReducedMotion();
  const depthRaf = useRef(0);
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
      onMouseMove={(e) => {
        if (reduce || depthRaf.current) return;
        const el = e.currentTarget;
        const x = e.clientX, y = e.clientY;
        depthRaf.current = requestAnimationFrame(() => {
          depthRaf.current = 0;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--hx", String((x - r.left) / r.width - 0.5));
          el.style.setProperty("--hy", String((y - r.top) / r.height - 0.5));
        });
      }}
    >
      <MatrixBg />
      <div aria-hidden className="hero-depth absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-5">
        <motion.div variants={container} initial="hidden" animate="show" className="md:col-span-3">
          <motion.p variants={item} className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Collection &apos;26 &nbsp;·&nbsp; @ronzky29
          </motion.p>
          <motion.h1
            variants={item}
            className="serif mb-4 -mb-[0.1em] overflow-hidden pb-[0.15em] text-6xl font-medium leading-[1.08] tracking-tight text-navy md:text-[84px]"
            style={{ fontStyle: "italic" }}
          >
            <motion.span
              className="block will-change-transform"
              initial={{ y: "112%", filter: "blur(10px)" }}
              animate={{ y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.05, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              Ronric Manguiat
            </motion.span>
          </motion.h1>
          <motion.p variants={item} className="mb-2 text-xl text-muted md:text-2xl">
            <RoleCycler />
          </motion.p>
          <motion.p variants={item} className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">
            Based in the Philippines · working worldwide
          </motion.p>
          <motion.p variants={item} className="mb-9 max-w-md text-[15px] leading-relaxed text-muted">
            Building end-to-end business automation, AI-queryable data systems, and
            executive workflows that run themselves — across e-commerce, CRM and beyond.
          </motion.p>
          <motion.div variants={item} className="mb-8 flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-bg transition hover:opacity-85">
              See Works
            </a>
            <a href="#stack" className="rounded-full border border-paper2 bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:border-muted">
              Explore Tech Stack
            </a>
            <a href="#contact" className="rounded-full border border-paper2 px-6 py-3 text-sm font-semibold text-muted transition hover:border-muted hover:text-ink">
              Reach out…
            </a>
          </motion.div>
          <motion.div variants={item} className="flex items-center gap-5 font-mono text-[12px] text-muted">
            <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer" className="hover:text-navy">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer" className="hover:text-navy">LinkedIn ↗</a>
            <a href="mailto:ronricmanguiat29@gmail.com" className="hover:text-navy">Email ↗</a>
            <a href="/Ronric-Manguiat-Resume.pdf" download className="hover:text-navy">Resume ↓</a>
            <span className="opacity-60">·</span>
            <span className="opacity-60">PH · GMT+8</span>
          </motion.div>
        </motion.div>

        {/* portrait card — the first photo, first page */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto w-64 md:col-span-2 md:w-full md:max-w-sm"
        >
          <motion.div
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              px.set((e.clientX - r.left) / r.width);
              py.set((e.clientY - r.top) / r.height);
            }}
            onMouseLeave={() => { px.set(0.5); py.set(0.5); }}
            style={{ rotateX, rotateY, transformPerspective: 950 }}
            className="group relative overflow-hidden rounded-2xl border border-paper2 bg-surface shadow-2xl shadow-black/30"
          >
            <motion.span aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-2xl" style={{ background: glare }} />
            <span aria-hidden className="scanlines pointer-events-none absolute inset-0 z-10" />
            <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>@ronzky29</span>
              <span>01 · Portrait</span>
            </div>
            <TilePortrait />
            <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>Run your cursor over me</span>
              <span className="opacity-70">PH · 2026</span>
            </div>
          </motion.div>

          {/* holographic plinth */}
          <div aria-hidden className="relative mx-auto -mt-1 h-14 w-[88%]">
            <span className="holo-glow absolute inset-x-0 top-0 h-full" />
            <span className="holo-grid absolute inset-x-4 top-1 h-full" />
          </div>
        </motion.div>
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted">
        Scroll
      </p>
    </section>
  );
}
