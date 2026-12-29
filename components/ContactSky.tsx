"use client";

import { useEffect, useRef } from "react";

/* §08 — the finale sky: a deeper, more atmospheric space than §06's calm
   starfield. Three depth layers of blue-white stars with natural twinkle and
   cursor parallax, a concentrated illumination behind the collaboration
   pass, a soft volumetric wash, darker outer edges, and dimmed pockets
   behind the headline and the contact controls so copy stays readable.
   Pauses off-screen; one static frame under reduced motion; fewer stars on
   touch. */

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

export default function ContactSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);

    let w = 0, h = 0;
    type S = { x: number; y: number; z: number; r: number; ph: number; sp: number; big: boolean };
    let stars: S[] = [];

    const resize = () => {
      w = cv.offsetWidth;
      h = cv.offsetHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / (touch ? 7000 : 3600));
      stars = Array.from({ length: n }, (_, i) => {
        const z = 0.2 + hash(i * 3 + 1) * 0.8;
        return {
          x: hash(i * 7 + 2),
          y: hash(i * 11 + 3),
          z,
          r: (0.5 + z * 1.1) * (hash(i * 13 + 5) > 0.92 ? 1.9 : 1),
          ph: hash(i * 17 + 7) * Math.PI * 2,
          sp: 0.35 + hash(i * 19 + 11) * 1.0,
          big: hash(i * 13 + 5) > 0.92,
        };
      });
    };
    resize();
    window.addEventListener("resize", resize);

    const cur = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
    const onMove = (e: MouseEvent) => {
      cur.tx = e.clientX;
      cur.ty = e.clientY;
      cur.ts = 1;
    };
    const onLeave = () => { cur.ts = 0; };
    if (!reduce && !touch) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    /* readable pockets: headline and contact controls */
    const pocket = (x: number, y: number, cx: number, cy: number, rx: number, ry: number, depth: number) => {
      const dx = (x - cx * w) / (rx * w);
      const dy = (y - cy * h) / (ry * h);
      return 1 - depth * Math.exp(-(dx * dx + dy * dy));
    };

    let raf = 0;
    let visible = true;

    const frame = (now: number) => {
      const dark = document.documentElement.classList.contains("dark");
      const t = now * 0.001;

      cur.x += (cur.tx - cur.x) * 0.09;
      cur.y += (cur.ty - cur.y) * 0.09;
      cur.s += (cur.ts - cur.s) * 0.06;

      ctx.clearRect(0, 0, w, h);

      /* volumetric wash + concentrated illumination behind the pass */
      const wash = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      wash.addColorStop(0, dark ? "rgba(58,98,170,0.1)" : "rgba(165,192,230,0.2)");
      wash.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w * 0.5, h * 0.56, 0, w * 0.5, h * 0.56, Math.min(w, h) * 0.46);
      glow.addColorStop(0, dark ? "rgba(120,170,255,0.2)" : "rgba(120,165,230,0.3)");
      glow.addColorStop(0.55, dark ? "rgba(90,140,230,0.08)" : "rgba(130,170,225,0.12)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      /* stars */
      for (const s of stars) {
        let x = s.x * w;
        let y = s.y * h;
        if (cur.s > 0.02) {
          x += (cur.x - w / 2) * s.z * 0.022 * cur.s;
          y += (cur.y - h / 2) * s.z * 0.015 * cur.s;
        }
        const tw = reduce ? 0.8 : 0.5 + 0.5 * Math.sin(t * s.sp + s.ph);
        let a = (dark ? 0.22 + s.z * 0.5 : 0.25 + s.z * 0.42) * (0.45 + 0.55 * tw);
        a *= pocket(x, y, 0.5, 0.27, 0.4, 0.16, 0.8);
        a *= pocket(x, y, 0.5, 0.74, 0.34, 0.1, 0.6);
        if (a <= 0.02) continue;
        ctx.globalAlpha = Math.min(0.95, a);
        ctx.fillStyle = dark
          ? (s.big ? "rgb(235,243,255)" : "rgb(196,214,242)")
          : "rgb(96,126,172)";
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      /* darker outer edges */
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.52, Math.min(w, h) * 0.42, w * 0.5, h * 0.52, Math.max(w, h) * 0.78);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, dark ? "rgba(2,5,12,0.55)" : "rgba(28,40,60,0.12)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !document.hidden) raf = requestAnimationFrame(frame);
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(cv);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);

    const mo = reduce ? new MutationObserver(() => requestAnimationFrame(frame)) : null;
    mo?.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (reduce) raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      if (!reduce && !touch) {
        window.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
      }
      io.disconnect();
      mo?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
