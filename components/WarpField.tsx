"use client";

import { useEffect, useRef } from "react";

/* §05→§06 — one continuous environment on ONE sticky viewport canvas.
   Behind the architecture and lab the particles are vertical light streaks
   (length, speed, brightness and width all follow each particle's depth);
   as #about scrolls in, the shared warp factor eases to zero and the same
   particles settle into a calm, twinkling starfield with cursor parallax.
   The lab's live runs briefly raise the intensity (rm-lab-run events).
   Pauses off-screen; a single static star frame under reduced motion;
   fewer particles and no cursor response on touch. */

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function WarpField() {
  const hostRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const host = hostRef.current;
    if (!cv || !host) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);

    let w = 0, h = 0;
    type P = { x: number; y: number; z: number; ph: number; sp: number };
    let ps: P[] = [];

    const resize = () => {
      w = cv.offsetWidth;
      h = cv.offsetHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / (touch ? 9500 : 5200));
      ps = Array.from({ length: n }, (_, i) => ({
        x: hash(i * 3 + 1),
        y: hash(i * 7 + 2),
        z: 0.18 + hash(i * 11 + 3) * 0.82,
        ph: hash(i * 13 + 5) * Math.PI * 2,
        sp: 0.4 + hash(i * 17 + 7) * 0.9,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    /* cursor (star-mode parallax only) */
    const cur = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
    const onMove = (e: MouseEvent) => {
      cur.tx = e.clientX;
      cur.ty = e.clientY;
      cur.ts = 1;
    };
    const onLeaveDoc = () => { cur.ts = 0; };
    if (!reduce && !touch) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeaveDoc);
    }

    /* the lab's live executions raise the intensity while they run */
    let boost = 0, boostT = 0;
    const onRun = (e: Event) => {
      boostT = (e as CustomEvent).detail?.on ? 1 : 0;
    };
    window.addEventListener("rm-lab-run", onRun);

    let raf = 0;
    let visible = true;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dark = document.documentElement.classList.contains("dark");
      const t = now * 0.001;

      /* warp follows the scroll: 1 deep in the lab, 0 once About is in view */
      let warp = 1;
      const about = document.getElementById("about");
      if (about) {
        const r = about.getBoundingClientRect();
        const vh = window.innerHeight;
        warp = reduce ? 0 : clamp01((r.top - vh * 0.22) / (vh * 0.95));
      }

      cur.x += (cur.tx - cur.x) * 0.1;
      cur.y += (cur.ty - cur.y) * 0.1;
      cur.s += (cur.ts - cur.s) * 0.06;
      boost += (boostT - boost) * 0.05;

      ctx.clearRect(0, 0, w, h);

      const star = 1 - warp;
      const intensity = (0.72 + warp * 0.38) * (1 + boost * 0.4);

      for (const p of ps) {
        /* motion: fast upward travel in warp, near-still drift as stars */
        const vy = (30 + p.z * 300) * Math.pow(warp, 1.6) * (1 + boost * 0.5) + 1.2 * star * p.z;
        p.y -= (vy * dt) / h;
        if (p.y < -0.06) { p.y += 1.12; p.x = hash(p.ph * 97 + now * 0.001); }

        let x = p.x * w;
        let y = p.y * h;
        /* cursor depth parallax, star mode only */
        if (star > 0.05 && cur.s > 0.02) {
          x += (cur.x - w / 2) * p.z * 0.02 * star * cur.s;
          y += (cur.y - h / 2) * p.z * 0.014 * star * cur.s;
        }

        const tw = reduce ? 0.85 : 0.6 + 0.4 * Math.sin(t * p.sp * (1 + star) + p.ph);
        const len = (10 + p.z * 64) * Math.pow(warp, 1.3) + (1 + p.z * 1.6);
        const wd = warp > 0.3 ? 0.8 + p.z * 1.1 : 0.9 + p.z * 1.3;

        let a = (dark ? 0.1 + p.z * 0.28 : 0.12 + p.z * 0.24) * intensity;
        a *= warp > 0.4 ? 0.75 + 0.25 * tw : 0.45 + 0.55 * tw;
        if (a <= 0.015) continue;

        const silver = Math.round(150 + p.z * 70);
        ctx.globalAlpha = Math.min(0.75, a);
        ctx.fillStyle = dark
          ? `rgb(${silver - 20},${silver},${Math.min(255, silver + 30)})`
          : `rgb(${Math.round(120 - p.z * 20)},${Math.round(148 - p.z * 10)},${Math.round(190)})`;
        ctx.fillRect(x, y, wd, len);
      }
      ctx.globalAlpha = 1;

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !document.hidden) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(host);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    const mo = reduce ? new MutationObserver(() => requestAnimationFrame(frame)) : null;
    mo?.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (reduce) raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("rm-lab-run", onRun);
      document.removeEventListener("visibilitychange", onVis);
      if (!reduce && !touch) {
        window.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      }
      io.disconnect();
      mo?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={hostRef} aria-hidden className="pointer-events-none absolute inset-0">
      <canvas ref={ref} className="sticky top-0 h-screen w-full" />
    </div>
  );
}
