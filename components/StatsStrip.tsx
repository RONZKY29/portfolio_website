"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { value: 15, suffix: "+", label: "businesses automated" },
  { value: 6, suffix: "", label: "industries served" },
  { value: 10, suffix: "k+", label: "manual hours eliminated" },
  { value: 1, suffix: "M+", label: "data points processed daily" },
];

function CountUp({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1600;
    const t0 = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);

  return (
    <span className="font-mono text-4xl font-bold text-white md:text-6xl">
      {value}
      <span className="text-accent-light">{suffix}</span>
    </span>
  );
}

export default function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="border-y border-gray-800/60 bg-surface/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <CountUp target={s.value} suffix={s.suffix} start={inView} />
            <p className="mt-2 text-xs uppercase tracking-widest text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
