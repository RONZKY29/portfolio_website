"use client";

import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import TilePortrait from "./TilePortrait";
import { useEffect, useRef, useState } from "react";
import AsciiField from "./AsciiField";
import useLoaderReady from "./useLoaderReady";

const OUTCOMES: { pre: string; em: string }[] = [
  { pre: "Data you can ", em: "trust." },
  { pre: "Workflows that ", em: "run themselves." },
  { pre: "Systems built to ", em: "scale." },
];

function openAudit() {
  window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type: "Automation Audit" } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

const SPECS = ["AI Automation", "Intelligent Systems", "Business Operations", "Data Engineering", "Executive Technology"];

/* §4C — rotating secondary specialization. Width is reserved by invisible
   sizers so the swap never shifts adjacent text; masked vertical transition;
   static for reduced motion and screen readers. */
function RotatingSpec() {
  const [i, setI] = useState(0);
  /* NOT framer's useReducedMotion: that flips on the first client render and
     makes SSR markup mismatch (hydration error) for reduced-motion visitors.
     Reading the media query after mount keeps both first renders identical. */
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % SPECS.length), 2800);
    return () => clearInterval(t);
  }, [reduce]);
  if (reduce) return <span>AI &amp; Automation Systems Engineer</span>;
  return (
    <>
      <span className="sr-only">AI Automation · Intelligent Systems · Business Operations · Data Engineering · Executive Technology</span>
      <span aria-hidden className="relative inline-grid overflow-hidden align-bottom">
        {SPECS.map((sp) => (
          <span key={sp} className="invisible col-start-1 row-start-1 whitespace-nowrap">{sp}</span>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={SPECS[i]}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "-110%" }}
            transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="col-start-1 row-start-1 whitespace-nowrap text-accent"
          >
            {SPECS[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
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
  const ready = useLoaderReady();
  const depthRaf = useRef(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const portY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  return (
    <section
      ref={heroRef}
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
      <AsciiField />
      <div aria-hidden className="hero-depth absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-5">
        <motion.div variants={container} initial="hidden" animate={ready ? "show" : "hidden"} className="md:col-span-3" style={reduce ? undefined : { y: copyY }}>
          <motion.p variants={item} className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            Ronric Manguiat — <RotatingSpec />
          </motion.p>
          <motion.h1
            variants={item}
            className="serif mb-5 text-[29px] font-medium leading-[1.14] tracking-tight text-navy sm:text-[38px] md:text-[50px] lg:text-[58px]"
          >
            {OUTCOMES.map((line, i) => (
              <span key={line.em} className="block overflow-hidden pb-[0.12em] -mb-[0.06em]">
                <motion.span
                  className="block will-change-transform [text-wrap:balance]"
                  initial={{ y: "112%", filter: "blur(8px)" }}
                  animate={ready ? { y: 0, filter: "blur(0px)" } : { y: "112%", filter: "blur(8px)" }}
                  transition={{ duration: 0.75, delay: 0.12 + i * 0.11, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  {line.pre}
                  <em className="italic text-navy">{line.em}</em>
                </motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.p variants={item} className="mb-9 max-w-md text-[16px] leading-relaxed text-ink/80">
            I design, build and run the automation layer for growing businesses in
            any industry — and this page proves it on live systems, not mockups.
          </motion.p>
          <motion.div variants={item} className="mb-4 flex flex-wrap gap-3">
            <button onClick={openAudit} className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-bg transition hover:opacity-85">
              Get a free automation audit
            </button>
            <a href="#lab" className="rounded-full border border-paper2 bg-surface px-6 py-3 text-sm font-semibold text-ink transition hover:border-muted">
              Watch it run →
            </a>
          </motion.div>
          <motion.p variants={item} className="mb-8 font-mono text-[11px] leading-relaxed tracking-[0.08em] text-muted">
            Written, free, in 2 business days — replies within one.
            <span className="mx-2 opacity-50">·</span>
            <a href="#lab" className="underline decoration-paper2 underline-offset-2 transition hover:text-ink">
              20+ businesses automated · 10 industries · 12 live deployments · agents on schedule ↓
            </a>
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-muted [&>a]:whitespace-nowrap">
            <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer" className="hover:text-navy">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer" className="hover:text-navy">LinkedIn ↗</a>
            <a href="mailto:ronricmanguiat29@gmail.com" className="hover:text-navy">Email ↗</a>
            <a href="/Ronric-Manguiat-Resume.pdf" download className="hover:text-navy">Resume ↓</a>
            <span className="opacity-60">·</span>
            <span className="whitespace-nowrap opacity-60">PH · GMT+8 · working worldwide</span>
          </motion.div>
        </motion.div>

        {/* portrait card — the first photo, first page */}
        <motion.div className="relative mx-auto w-64 md:col-span-2 md:w-full md:max-w-sm" style={reduce ? undefined : { y: portY }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <motion.div
            onMouseMove={(e) => {
              if (reduce) return;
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
              <span>
                <span className="hidden [@media(hover:hover)]:inline">Run your cursor over me</span>
                <span className="[@media(hover:hover)]:hidden">Hello from Manila</span>
              </span>
              <span className="opacity-70">PH · 2026</span>
            </div>
          </motion.div>

          {/* holographic plinth */}
          <div aria-hidden className="relative mx-auto -mt-1 h-14 w-[88%]">
            <span className="holo-glow absolute inset-x-0 top-0 h-full" />
            <span className="holo-grid absolute inset-x-4 top-1 h-full" />
          </div>
        </motion.div>
        </motion.div>
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted">
        Scroll
      </p>
    </section>
  );
}
