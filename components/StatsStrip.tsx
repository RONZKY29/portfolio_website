"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const stats = [
  { n: "01", value: "15+", label: "Brands automated", sub: "across agency engagements · 2021–2026", href: "#about" },
  { n: "02", value: "09", label: "Live deployments", sub: "monitored on the Lab health board →", href: "#lab" },
  { n: "03", value: "06", label: "Platforms integrated", sub: "see stage 01 of the architecture →", href: "#architecture" },
  { n: "04", value: "07", label: "Agents & jobs on schedule", sub: "daily cron + live event bus →", href: "#lab" },
];

function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : value;
  const pad = m ? m[1].length : 0;
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setN(target); return; }
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting) || started) return;
      started = true;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1300);
        setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    const safety = window.setTimeout(() => { if (!started) setN(target); }, 6000);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.clearTimeout(safety); };
  }, [target]);
  return (
    <p ref={ref} className="serif mb-3 text-5xl text-navy" style={{ fontStyle: "italic" }}>
      <span aria-hidden="true">{String(n).padStart(pad, "0")}{suffix}</span>
      <span className="sr-only">{value}</span>
    </p>
  );
}

export default function StatsStrip() {
  return (
    <section id="highlights" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="mb-10 flex items-center gap-4">
          <span className="relative h-px flex-1 overflow-visible bg-paper2/50">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-transparent via-accent to-accent"
              style={{ boxShadow: "0 0 12px rgb(var(--accent) / 0.8)" }}
            />
          </span>
          <span className="rounded-full border border-paper2 bg-surface px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            07 · Highlights
          </span>
        </div>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.a
            href={s.href}
            key={s.n}
            initial={{ opacity: 0, y: 26, filter: "brightness(0.4)" }}
            whileInView={{ opacity: 1, y: 0, filter: "brightness(1)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.5 + i * 0.16, duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="block rounded-2xl border border-paper2 bg-surface p-6 transition hover:-translate-y-1 hover:border-muted">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                {s.n} · Highlight
              </p>
              <CountUp value={s.value} />
              <p className="text-sm font-semibold text-ink">{s.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{s.sub}</p>
              <span className="mt-4 block h-px w-8 bg-muted/50" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
