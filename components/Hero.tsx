"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import MatrixBg from "./MatrixBg";

const ROLES = ["Automation Engineer", "Executive Virtual Assistant", "AI Systems Builder", "Business Transformer"];

function RoleCycler() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block min-w-[280px] align-bottom">
      {ROLES.map((r, k) => (
        <motion.span
          key={r}
          initial={false}
          animate={{ opacity: k === i ? 1 : 0, y: k === i ? 0 : 10, filter: k === i ? "blur(0px)" : "blur(6px)" }}
          transition={{ duration: 0.5 }}
          className={"serif-accent text-navy " + (k === i ? "relative" : "absolute left-0 top-0")}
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
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <MatrixBg />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-5">
        <motion.div variants={container} initial="hidden" animate="show" className="md:col-span-3">
          <motion.p variants={item} className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
            Collection &apos;26 &nbsp;·&nbsp; @ronzky29
          </motion.p>
          <motion.h1
            variants={item}
            className="serif mb-4 text-6xl font-medium leading-[1.02] tracking-tight text-navy md:text-[84px]"
            style={{ fontStyle: "italic" }}
          >
            Ronric Manguiat
          </motion.h1>
          <motion.p variants={item} className="mb-5 text-xl text-muted md:text-2xl">
            An <RoleCycler /> based in the Philippines.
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
            <a href="mailto:ronricmanguiat29@gmail.com" className="hover:text-navy">Email ↗</a>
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
          <div className="group overflow-hidden rounded-2xl border border-paper2 bg-surface shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>@ronzky29</span>
              <span>01 · Portrait</span>
            </div>
            <Image
              src="/ron.png"
              alt="Ronric Manguiat"
              width={543}
              height={724}
              priority
              className="w-full saturate-[0.92] transition duration-700 group-hover:scale-[1.03] group-hover:contrast-[1.25] group-hover:grayscale group-hover:invert-[0.06]"
            />
            <div className="flex items-center justify-between px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span className="group-hover:hidden">Hover for graphite</span>
              <span className="hidden group-hover:inline">Sketch reveal active</span>
              <span className="opacity-70">PH · 2026</span>
            </div>
          </div>
        </motion.div>
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted">
        Scroll
      </p>
    </section>
  );
}
