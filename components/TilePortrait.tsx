"use client";

import { useEffect, useRef, useState } from "react";

/* The portrait as a solid object that DISASSEMBLES under the cursor —
   image tiles fly apart with spin where you touch, and spring back
   together the moment you leave. Plain photo on mobile/reduced motion. */

const COLS = 26;

export default function TilePortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth < 768
    ) {
      setFallback(true);
      return;
    }

    let raf = 0;
    let dead = false;
    let cleanup = () => {};
    const img = new Image();
    img.src = "/ron.jpg";
    img.onload = () => {
      if (dead || wrap.childElementCount > 0) return;
      const W = wrap.offsetWidth;
      const H = Math.round((W * img.height) / img.width);
      const cv = document.createElement("canvas");
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = "100%";
      cv.style.height = "auto";
      cv.style.display = "block";
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wrap.appendChild(cv);

      const ts = W / COLS;                       // tile size (display px)
      const ROWS = Math.ceil(H / ts);
      const sts = img.width / COLS;              // tile size (source px)
      type Tile = { hx: number; hy: number; sx: number; sy: number;
        dx: number; dy: number; vx: number; vy: number; rot: number; vr: number };
      const tiles: Tile[] = [];
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
          tiles.push({
            hx: c * ts, hy: r * ts,
            sx: c * sts, sy: r * (img.height / ROWS),
            dx: 0, dy: 0, vx: 0, vy: 0, rot: 0, vr: 0,
          });
      const sth = img.height / ROWS;

      let mx = -9999, my = -9999;
      const onMove = (e: MouseEvent) => {
        const rect = cv.getBoundingClientRect();
        mx = (e.clientX - rect.left) * (W / rect.width);
        my = (e.clientY - rect.top) * (H / rect.height);
      };
      const onLeave = () => { mx = -9999; my = -9999; };
      cv.addEventListener("mousemove", onMove);
      cv.addEventListener("mouseleave", onLeave);

      const R = W * 0.3;                         // disassembly radius
      const tick = () => {
        ctx.clearRect(0, 0, W, H);
        for (const t of tiles) {
          const cx = t.hx + ts / 2 + t.dx;
          const cy = t.hy + ts / 2 + t.dy;
          const ddx = cx - mx, ddy = cy - my;
          const d2 = ddx * ddx + ddy * ddy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = ((R - d) / R) * 4.2;
            t.vx += (ddx / d) * f;
            t.vy += (ddy / d) * f;
            t.vr += (ddx > 0 ? 1 : -1) * f * 0.012;
          }
          // spring home + damping
          t.vx += -t.dx * 0.085;
          t.vy += -t.dy * 0.085;
          t.vr += -t.rot * 0.09;
          t.vx *= 0.82; t.vy *= 0.82; t.vr *= 0.8;
          t.dx += t.vx; t.dy += t.vy; t.rot += t.vr;

          const moving = Math.abs(t.dx) + Math.abs(t.dy) > 0.4;
          const px = t.hx + t.dx, py = t.hy + t.dy;
          if (!moving && Math.abs(t.rot) < 0.01) {
            // settled: draw slightly oversized to hide seams
            ctx.drawImage(img, t.sx, t.sy, sts, sth, px - 0.5, py - 0.5, ts + 1, ts + 1);
          } else {
            const scale = Math.max(0.55, 1 - (Math.abs(t.dx) + Math.abs(t.dy)) / (R * 1.6));
            ctx.save();
            ctx.translate(px + ts / 2, py + ts / 2);
            ctx.rotate(t.rot);
            ctx.scale(scale, scale);
            ctx.drawImage(img, t.sx, t.sy, sts, sth, -ts / 2, -ts / 2, ts, ts);
            ctx.restore();
          }
        }
        raf = requestAnimationFrame(tick);
      };
      tick();

      cleanup = () => {
        cv.removeEventListener("mousemove", onMove);
        cv.removeEventListener("mouseleave", onLeave);
        cv.remove();
      };
    };
    img.onerror = () => setFallback(true);

    return () => { dead = true; cancelAnimationFrame(raf); cleanup(); };
  }, []);

  if (fallback) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/ron.jpg" width="576" height="768" loading="eager" alt="Ronric Manguiat" className="h-auto w-full" />
    );
  }
  return <div ref={wrapRef} role="img" className="w-full" aria-label="Ronric Manguiat" />;
}
