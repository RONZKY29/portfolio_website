"use client";

import { useEffect, useRef } from "react";

/* §04 — the technology universe: a quiet deep-space field behind the stack.
   Three star layers drift at different parallax speeds (cursor and scroll),
   a faint constellation web joins nearby stars, and soft midnight glows sit
   behind the technology groups. The cursor nudges and brightens nearby
   particles; hovering a technology (focusRef, set by the section) opens a
   larger illumination around it. Pauses off-screen; a single static frame
   under reduced motion; fewer particles and ambient-only on touch. */

type Focus = { x: number; y: number; on: number };

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

export default function SpaceField({ focusRef }: { focusRef: React.MutableRefObject<Focus> }) {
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
    type Star = { x: number; y: number; k: number; r: number; ph: number; sp: number };
    let stars: Star[] = [];
    let pairs: [number, number][] = [];

    const resize = () => {
      w = cv.offsetWidth;
      h = cv.offsetHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = [];
      const density = touch ? 0.5 : 1;
      const counts = [Math.round(((w * h) / 4200) * density), Math.round(((w * h) / 7200) * density), Math.round(((w * h) / 13000) * density)];
      counts.forEach((n, k) => {
        for (let i = 0; i < n; i++) {
          const seed = k * 10000 + i;
          stars.push({
            x: hash(seed) * w,
            y: hash(seed + 1) * h,
            k,
            r: [0.6, 0.95, 1.4][k] * (0.75 + hash(seed + 2) * 0.5),
            ph: hash(seed + 3) * Math.PI * 2,
            sp: 0.3 + hash(seed + 4) * 0.8,
          });
        }
      });
      /* constellation web among the nearest big stars */
      pairs = [];
      const near = stars.filter((s) => s.k === 2);
      for (let i = 0; i < near.length && pairs.length < 90; i++) {
        for (let j = i + 1; j < near.length; j++) {
          const a = near[i], b = near[j];
          const d2 = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
          if (d2 < 150 * 150 && hash(i * 31 + j) < 0.5) {
            pairs.push([stars.indexOf(a), stars.indexOf(b)]);
            break;
          }
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);

    /* cursor, canvas-relative, eased */
    const cur = { x: -9e3, y: -9e3, tx: -9e3, ty: -9e3, s: 0, ts: 0 };
    const onMove = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (inside) {
        if (cur.s < 0.01) { cur.x = e.clientX - r.left; cur.y = e.clientY - r.top; }
        cur.tx = e.clientX - r.left;
        cur.ty = e.clientY - r.top;
        cur.ts = 1;
      } else cur.ts = 0;
    };
    if (!reduce && !touch) window.addEventListener("mousemove", onMove, { passive: true });

    /* smoothed focus halo (hovered technology) */
    const foc = { x: 0, y: 0, s: 0 };

    let raf = 0;
    let visible = true;

    const frame = (now: number) => {
      const dark = document.documentElement.classList.contains("dark");
      const t = now * 0.001;
      const rectTop = cv.getBoundingClientRect().top;

      cur.x += (cur.tx - cur.x) * 0.12;
      cur.y += (cur.ty - cur.y) * 0.12;
      cur.s += (cur.ts - cur.s) * 0.07;
      const F = focusRef.current;
      foc.x += (F.x - foc.x) * 0.16;
      foc.y += (F.y - foc.y) * 0.16;
      foc.s += (F.on - foc.s) * 0.1;

      ctx.clearRect(0, 0, w, h);

      /* atmospheric glows behind the technology groups */
      const glows: [number, number, number][] = [
        [0.26, 0.38, 340],
        [0.74, 0.3, 300],
        [0.55, 0.78, 380],
      ];
      for (const [gx, gy, gr] of glows) {
        const g = ctx.createRadialGradient(gx * w, gy * h, 0, gx * w, gy * h, gr);
        if (dark) {
          g.addColorStop(0, "rgba(26,48,92,0.16)");
          g.addColorStop(1, "rgba(26,48,92,0)");
        } else {
          g.addColorStop(0, "rgba(168,190,220,0.22)");
          g.addColorStop(1, "rgba(168,190,220,0)");
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      /* focus illumination (hovered technology) */
      if (foc.s > 0.02) {
        const g = ctx.createRadialGradient(foc.x, foc.y, 0, foc.x, foc.y, 190);
        if (dark) {
          g.addColorStop(0, `rgba(77,159,255,${0.16 * foc.s})`);
          g.addColorStop(1, "rgba(77,159,255,0)");
        } else {
          g.addColorStop(0, `rgba(23,102,194,${0.14 * foc.s})`);
          g.addColorStop(1, "rgba(23,102,194,0)");
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      /* parallax offsets per layer: autonomous drift + cursor + scroll */
      const offs = [0, 1, 2].map((k) => {
        const drift = reduce ? 0 : t * (1.1 + k * 0.9);
        const px = (cur.s > 0.01 ? (cur.x - w / 2) * (0.004 + k * 0.006) : 0) + Math.sin(drift * 0.12) * (2 + k * 2);
        const py = rectTop * (0.015 + k * 0.03) + (cur.s > 0.01 ? (cur.y - h / 2) * (0.003 + k * 0.004) : 0);
        return [px, py] as const;
      });

      const starCol = dark ? "200,214,236" : "96,124,168";
      const webCol = dark ? "150,176,215" : "110,140,185";

      /* constellation web */
      ctx.lineWidth = 1;
      for (const [ai, bi] of pairs) {
        const a = stars[ai], b = stars[bi];
        const [ox, oy] = offs[2];
        const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * 0.5 + a.ph);
        ctx.strokeStyle = `rgba(${webCol},${(dark ? 0.07 : 0.1) * tw})`;
        ctx.beginPath();
        ctx.moveTo(a.x + ox, a.y + oy);
        ctx.lineTo(b.x + ox, b.y + oy);
        ctx.stroke();
      }

      /* stars */
      for (const s of stars) {
        const [ox, oy] = offs[s.k];
        let x = s.x + ox, y = s.y + oy;
        // wrap vertically/horizontally so parallax never empties an edge
        x = ((x % w) + w) % w;
        y = ((y % h) + h) % h;
        const tw = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
        let a = (dark ? 0.5 : 0.55) * tw * (0.5 + s.k * 0.25);
        // cursor response: brighten + slight pull
        if (cur.s > 0.02) {
          const d2 = (x - cur.x) ** 2 + (y - cur.y) ** 2;
          if (d2 < 150 * 150) {
            const f = Math.exp(-d2 / (2 * 80 * 80)) * cur.s;
            a += f * 0.5;
            x += (cur.x - x) * f * 0.06;
            y += (cur.y - y) * f * 0.06;
          }
        }
        if (foc.s > 0.02) {
          const d2 = (x - foc.x) ** 2 + (y - foc.y) ** 2;
          if (d2 < 200 * 200) a += Math.exp(-d2 / (2 * 110 * 110)) * foc.s * 0.6;
        }
        if (a <= 0.02) continue;
        ctx.globalAlpha = Math.min(0.95, a);
        ctx.fillStyle = `rgb(${starCol})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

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

    /* reduced motion: render one frame per theme change */
    const mo = reduce ? new MutationObserver(() => requestAnimationFrame(frame)) : null;
    mo?.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (reduce) raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      if (!reduce && !touch) window.removeEventListener("mousemove", onMove);
      io.disconnect();
      mo?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
