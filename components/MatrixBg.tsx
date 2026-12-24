"use client";

import { useEffect, useRef } from "react";

/* Faint scattered code-glyphs backdrop, like the replica's hero. */
export default function MatrixBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const CHARS = "01{}[]<>=/+*#$%&@!?;:ABCDEFXYZ";
    let w = 0, h = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    type G = { x: number; y: number; ch: string; a: number; da: number };
    let glyphs: G[] = [];

    const resize = () => {
      w = cv.offsetWidth; h = cv.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      glyphs = Array.from({ length: Math.floor((w * h) / 4200) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        ch: CHARS[Math.floor(Math.random() * CHARS.length)],
        a: Math.random() * 0.5,
        da: (Math.random() * 0.8 + 0.2) * 0.01 * (Math.random() < 0.5 ? 1 : -1),
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    const ink = () =>
      document.documentElement.classList.contains("dark") ? "170,196,226" : "35,70,110";

    const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-jbm").trim();
    let raf = 0;
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `11px ${fam || "monospace"}`;
      const col = ink();
      for (const g of glyphs) {
        g.a += g.da;
        if (g.a > 0.5 || g.a < 0.03) {
          g.da *= -1;
          if (Math.random() < 0.12) g.ch = CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        const dark = document.documentElement.classList.contains("dark");
        ctx.fillStyle = `rgba(${col},${Math.max(0, g.a) * (dark ? 0.22 : 0.34)})`;
        ctx.fillText(g.ch, g.x, g.y);
      }
      raf = requestAnimationFrame(tick);
    };
    if (!document.hidden) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
