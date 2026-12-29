"use client";

import { useEffect, useRef } from "react";

/* §08 atmosphere — an illuminated space environment, not scattered dots.
   The glow and the densest stars anchor to the collaboration pass's real
   position (#collab-pass), so the composition holds on every viewport. */

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

type Star = {
  x: number; y: number;        // field stars: px; cluster stars: unit offsets from the anchor
  z: number;                   // depth 0.2–1
  r: number;
  tw: number;                  // twinkle phase
  ts: number;                  // twinkle speed
  halo: boolean;
  cluster: boolean;
};

export default function ContactSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    let w = 0, h = 0, dpr = 1;
    let stars: Star[] = [];
    let raf = 0;
    let running = true;
    let visible = true;
    let t = 0;
    const cur = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = [];
      const field = Math.round((w * h) / (touch ? 7000 : 4200));
      for (let i = 0; i < field; i++) {
        const z = 0.2 + hash(i * 3.7) * 0.8;
        const big = hash(i * 9.1) > 0.93;
        stars.push({
          x: hash(i * 1.3) * w,
          y: hash(i * 2.9) * h,
          z,
          r: (0.5 + hash(i * 5.3) * 0.9) * (big ? 2 : 1) * (0.6 + z * 0.7),
          tw: hash(i * 7.7) * Math.PI * 2,
          ts: 0.4 + hash(i * 11.3) * 1.1,
          halo: big,
          cluster: false,
        });
      }
      /* the cluster around the pass: unit offsets, biased toward the center */
      const cl = Math.round(field * (touch ? 0.35 : 0.5));
      for (let i = 0; i < cl; i++) {
        const a = hash(i * 13.1) * Math.PI * 2;
        const d = Math.pow(hash(i * 17.9), 1.6);
        const z = 0.45 + hash(i * 19.3) * 0.55; // cluster stars sit nearer
        const big = hash(i * 23.7) > 0.82;
        stars.push({
          x: Math.cos(a) * d,
          y: Math.sin(a) * d * 0.72,
          z,
          r: (0.6 + hash(i * 29.1) * 1.1) * (big ? 2.1 : 1.15) * z,
          tw: hash(i * 31.7) * Math.PI * 2,
          ts: 0.5 + hash(i * 37.3) * 1.3,
          halo: big,
          cluster: true,
        });
      }
    };

    /* anchor = the pass's center in canvas space; falls back to mid-lower */
    const anchor = () => {
      const el = document.getElementById("collab-pass");
      const cr = canvas.getBoundingClientRect();
      if (!el) return { ax: w * 0.5, ay: h * 0.56, aw: Math.min(w, h) * 0.3 };
      const r = el.getBoundingClientRect();
      return {
        ax: r.left + r.width / 2 - cr.left,
        ay: r.top + r.height / 2 - cr.top,
        aw: Math.max(r.width, 220),
      };
    };

    const draw = () => {
      const dark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, w, h);
      const { ax, ay, aw } = anchor();
      cur.x += (cur.tx - cur.x) * 0.06;
      cur.y += (cur.ty - cur.y) * 0.06;
      const px = (cur.x - 0.5) * 2, py = (cur.y - 0.5) * 2;

      /* volumetric wash + concentrated glow behind the pass */
      const wash = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, Math.max(w, h) * 0.75);
      wash.addColorStop(0, dark ? "rgba(52,92,165,0.14)" : "rgba(165,192,230,0.22)");
      wash.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);

      const glowR = aw * (dark ? 2.5 : 2.2);
      const glow = ctx.createRadialGradient(ax, ay, 0, ax, ay, glowR);
      if (dark) {
        glow.addColorStop(0, "rgba(130,176,255,0.3)");
        glow.addColorStop(0.35, "rgba(96,142,220,0.14)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
      } else {
        glow.addColorStop(0, "rgba(120,160,225,0.26)");
        glow.addColorStop(0.4, "rgba(140,172,225,0.1)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      /* stars */
      for (const s of stars) {
        let x: number, y: number;
        if (s.cluster) {
          x = ax + s.x * aw * 2.1;
          y = ay + s.y * aw * 1.7;
        } else {
          x = s.x; y = s.y;
        }
        x += px * s.z * (touch ? 0 : 14);
        y += py * s.z * (touch ? 0 : 9);
        if (x < -8 || x > w + 8 || y < -8 || y > h + 8) continue;

        const twinkle = reduce ? 0.85 : 0.62 + 0.38 * Math.sin(t * s.ts + s.tw);
        /* keep the headline pocket readable (upper center) */
        const pdx = (x - w * 0.5) / (w * 0.42), pdy = (y - h * 0.24) / (h * 0.15);
        const pocket = Math.max(0, 1 - 0.75 * Math.exp(-(pdx * pdx + pdy * pdy)));
        const near = Math.exp(-(((x - ax) ** 2) + ((y - ay) ** 2)) / (2 * (aw * 1.6) ** 2));
        const boost = 0.55 + near * 0.75; // stars near the pass burn brighter
        const a = (dark ? 0.5 : 0.52) * s.z * twinkle * pocket * boost;
        if (a <= 0.015) continue;

        if (s.halo) {
          const hr = s.r * 7;
          const hg = ctx.createRadialGradient(x, y, 0, x, y, hr);
          hg.addColorStop(0, dark ? `rgba(168,200,250,${a * 0.5})` : `rgba(110,148,210,${a * 0.42})`);
          hg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = hg;
          ctx.beginPath(); ctx.arc(x, y, hr, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = dark
          ? `rgba(${205 + Math.round(s.z * 40)},${218 + Math.round(s.z * 30)},255,${a})`
          : `rgba(${90 + Math.round(s.z * 30)},${120 + Math.round(s.z * 30)},${185},${a})`;
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
      }

      /* fade toward the outer edges */
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.38, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, dark ? "rgba(2,5,12,0.6)" : "rgba(226,234,244,0.5)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    };

    const loop = () => {
      if (!running || !visible) return;
      t += 0.016;
      draw();
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) {
      draw();
      /* re-render the static frame when the theme flips or the layout moves */
      const mo = new MutationObserver(() => draw());
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      const ro = new ResizeObserver(() => { build(); draw(); });
      ro.observe(canvas);
      const tm = setTimeout(draw, 1200); // after the pass's entrance settles
      return () => { mo.disconnect(); ro.disconnect(); clearTimeout(tm); };
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
    });
    io.observe(canvas);
    const onVis = () => {
      running = document.visibilityState === "visible";
      if (running && visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
    };
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e: MouseEvent) => {
      cur.tx = e.clientX / window.innerWidth;
      cur.ty = e.clientY / window.innerHeight;
    };
    if (!touch) window.addEventListener("mousemove", onMove, { passive: true });
    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (!touch) window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="h-full w-full" />;
}
