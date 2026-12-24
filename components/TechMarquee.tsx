"use client";

import { useEffect, useRef } from "react";

export default function TechMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = window.scrollY, vel = 0, raf = 0;
    const tick = () => {
      const y = window.scrollY;
      vel = vel * 0.88 + (y - last) * 0.12;
      last = y;
      if (ref.current) ref.current.style.transform = `skewX(${Math.max(-10, Math.min(10, -vel * 0.35))}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = Array(6).fill("AUTOMATING THE FUTURE");
  return (
    <section className="overflow-hidden border-y border-paper2 py-6">
      <div ref={ref} className="marquee-slow flex w-max items-center gap-10 will-change-transform">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="serif whitespace-nowrap text-6xl italic text-navy/85 md:text-7xl">
            {t} <span className="mx-6 align-middle text-3xl text-muted">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
