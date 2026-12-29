"use client";

import { useEffect, useRef } from "react";
import useLoaderReady from "./useLoaderReady";

/* §01 — the hero's living backdrop: a grid-aligned field of code glyphs.
   Per-cell visibility follows a precomputed noise gradient (patchy pools of
   light, dimmed behind the copy so the headline keeps contrast), characters
   quietly mutate on their own, and a soft halo around the cursor brightens
   and excites nearby cells. A radial brightness wave reveals the field once
   the loader lifts. One static frame under reduced motion; ambient-only on
   touch devices. */

const CHARS = "01{}[]<>=/+*#%&@!?;:~^·";

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const ready = useLoaderReady();
  const revealStart = useRef<number | null>(null);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    if (ready && revealStart.current === null) {
      revealStart.current = performance.now();
      kick.current();
    }
  }, [ready]);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(hover: none)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);

    let w = 0, h = 0, cols = 0, rows = 0, cell = 18, maxR = 0;
    type C = { ch: number; base: number; ph: number; sp: number; pop: number };
    let cells: C[] = [];

    /* glyph atlas — row 0 ink, row 1 accent; rebuilt on theme change/resize */
    const atlas = document.createElement("canvas");
    const atlasCtx = atlas.getContext("2d")!;
    let ap = 0;            // atlas cell size in device px
    let alphaScale = 0.5;
    let themeDark = document.documentElement.classList.contains("dark");

    const buildAtlas = () => {
      themeDark = document.documentElement.classList.contains("dark");
      const ink = themeDark ? "rgb(170,196,226)" : "rgb(35,70,110)";
      const acc = `rgb(${getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().split(/\s+/).join(",")})`;
      alphaScale = themeDark ? 0.52 : 0.62;
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-jbm").trim() || "monospace";
      ap = Math.ceil(cell * dpr);
      atlas.width = CHARS.length * ap;
      atlas.height = 2 * ap;
      atlasCtx.setTransform(1, 0, 0, 1, 0, 0);
      atlasCtx.clearRect(0, 0, atlas.width, atlas.height);
      atlasCtx.font = `${Math.round(cell * 0.62 * (ap / cell))}px ${fam}`;
      atlasCtx.textAlign = "center";
      atlasCtx.textBaseline = "middle";
      for (let i = 0; i < CHARS.length; i++) {
        atlasCtx.fillStyle = ink;
        atlasCtx.fillText(CHARS[i], i * ap + ap / 2, ap / 2);
        atlasCtx.fillStyle = acc;
        atlasCtx.fillText(CHARS[i], i * ap + ap / 2, ap + ap / 2);
      }
    };

    const resize = () => {
      w = cv.offsetWidth; h = cv.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = Math.max(15, Math.min(24, Math.round(Math.sqrt((w * h) / (touch ? 2600 : 4300)))));
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      maxR = Math.hypot(w, h);
      cells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const n = 0.55 * noise(c * 0.09, r * 0.09) + 0.45 * noise(c * 0.028 + 31, r * 0.028 + 17);
          /* keep the copy block readable: a soft dim pocket where the text sits */
          const dxu = c / cols - 0.27, dyu = r / rows - 0.48;
          const copyDamp = w > 760
            ? 0.4 + 0.6 * Math.min(1, Math.hypot(dxu / 0.36, dyu / 0.52))
            : 0.55 + 0.45 * Math.min(1, Math.hypot((c / cols - 0.5) / 0.55, dyu / 0.55));
          cells.push({
            ch: Math.floor(hash(c, r * 7) * CHARS.length),
            base: Math.pow(Math.max(0, n), 1.7) * copyDamp,
            ph: hash(c * 3, r) * Math.PI * 2,
            sp: 0.4 + hash(c, r * 13) * 0.9,
            pop: 0,
          });
        }
      }
      buildAtlas();
    };
    resize();
    window.addEventListener("resize", resize);

    /* cursor halo — position and strength both eased */
    const halo = { x: -9e3, y: -9e3, tx: -9e3, ty: -9e3, s: 0, ts: 0 };
    const onMove = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (inside) {
        if (halo.s < 0.01) { halo.x = e.clientX - r.left; halo.y = e.clientY - r.top; }
        halo.tx = e.clientX - r.left;
        halo.ty = e.clientY - r.top;
        halo.ts = 1;
      } else halo.ts = 0;
    };
    const onLeave = () => { halo.ts = 0; };
    if (!reduce && !touch) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
    }

    let raf = 0;
    const frame = (now: number) => {
      const isDark = document.documentElement.classList.contains("dark");
      if (isDark !== themeDark) buildAtlas();

      const started = revealStart.current;
      const revealT = reduce ? 1 : started === null ? 0 : easeOutCubic(Math.min(1, (now - started) / 1600));
      ctx.clearRect(0, 0, w, h);
      if (revealT <= 0.001) {
        if (!reduce) raf = requestAnimationFrame(frame);
        return;
      }
      const sweep = revealT * (maxR + 260);

      halo.x += (halo.tx - halo.x) * 0.14;
      halo.y += (halo.ty - halo.y) * 0.14;
      halo.s += (halo.ts - halo.s) * 0.08;

      const ox = w * 0.3, oy = h * 0.46;
      const t = now * 0.001;
      const sigma2 = 2 * 95 * 95;

      if (!reduce) {
        /* quiet ambient mutations… */
        const m = Math.max(1, Math.round(cells.length * 0.0013));
        for (let i = 0; i < m; i++) {
          const k = (Math.random() * cells.length) | 0;
          cells[k].ch = (Math.random() * CHARS.length) | 0;
          cells[k].pop = 1;
        }
        /* …and excited ones near the cursor */
        if (halo.s > 0.08) {
          for (let i = 0; i < 7; i++) {
            const a = Math.random() * Math.PI * 2, d = Math.random() * 110;
            const c = Math.round((halo.x + Math.cos(a) * d) / cell);
            const r = Math.round((halo.y + Math.sin(a) * d) / cell);
            if (c >= 0 && c < cols && r >= 0 && r < rows) {
              const k = r * cols + c;
              cells[k].ch = (Math.random() * CHARS.length) | 0;
              cells[k].pop = 1;
            }
          }
        }
      }

      for (let r = 0; r < rows; r++) {
        const y = r * cell;
        const cyc = y + cell / 2;
        for (let c = 0; c < cols; c++) {
          const k = r * cols + c;
          const s = cells[k];
          const x = c * cell;
          const cxc = x + cell / 2;

          const dist = Math.hypot(cxc - ox, cyc - oy);
          let rv = (sweep - dist) / 240;
          if (rv <= 0) continue;
          if (rv > 1) rv = 1;
          const front = revealT < 1 ? Math.max(0, 1 - Math.abs(dist - sweep) / 150) * 0.3 * (1 - revealT) : 0;

          const shimmer = reduce ? 1 : 0.74 + 0.26 * Math.sin(t * s.sp + s.ph);
          let boost = 0;
          if (halo.s > 0.02) {
            const hd2 = (cxc - halo.x) * (cxc - halo.x) + (cyc - halo.y) * (cyc - halo.y);
            if (hd2 < 66000) boost = Math.exp(-hd2 / sigma2) * halo.s;
          }
          if (s.pop > 0.01) s.pop *= 0.9; else s.pop = 0;

          let a = (s.base * shimmer * alphaScale + front + s.pop * 0.3) * rv + boost * (0.5 + s.base * 0.5) * rv;
          if (a <= 0.015) continue;
          if (a > 0.85) a = 0.85;

          const sx = s.ch * ap;
          ctx.globalAlpha = a;
          if (boost > 0.12) {
            ctx.drawImage(atlas, sx, ap, ap, ap, x, y, cell, cell);
            if (boost < 0.75) {
              ctx.globalAlpha = a * (1 - boost);
              ctx.drawImage(atlas, sx, 0, ap, ap, x, y, cell, cell);
            }
          } else {
            ctx.drawImage(atlas, sx, 0, ap, ap, x, y, cell, cell);
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!reduce) raf = requestAnimationFrame(frame);
    };

    kick.current = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);

    /* reduced motion renders single frames — keep them in the right theme */
    const mo = reduce
      ? new MutationObserver(() => kick.current())
      : null;
    mo?.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      mo?.disconnect();
      if (!reduce && !touch) {
        window.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
