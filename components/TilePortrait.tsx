"use client";

import { useEffect, useRef, useState } from "react";

/* The portrait's second state: run the cursor over the photograph and it
   re-renders itself as a monochrome ASCII illustration — the same character
   language as the hero field — radiating out from where the cursor entered,
   then melts back to the photo on leave. Cells near the cursor pick up the
   accent, matching the background halo. Plain photo on mobile and under
   reduced motion. */

const RAMP = " ·:;=+*#%@";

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
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const cv = document.createElement("canvas");
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = "100%";
      cv.style.height = "auto";
      cv.style.display = "block";
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wrap.appendChild(cv);

      /* sample the photo's luminance on the character grid, once */
      const cell = Math.max(6, Math.round(W / 48));
      const cols = Math.ceil(W / cell);
      const rows = Math.ceil(H / cell);
      const sc = document.createElement("canvas");
      sc.width = cols;
      sc.height = rows;
      const sctx = sc.getContext("2d", { willReadFrequently: true })!;
      sctx.drawImage(img, 0, 0, cols, rows);
      const px = sctx.getImageData(0, 0, cols, rows).data;
      const lum = new Float32Array(cols * rows);
      const bgish = new Uint8Array(cols * rows); // the studio glow is blue-dominant
      for (let i = 0; i < cols * rows; i++) {
        const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
        const L = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        lum[i] = L;
        /* the blue studio glow, plus its near-black blue vignette corners */
        bgish[i] = (b > r + 16 && b > g + 12) || (L < 0.12 && b > r + 10 && b > g + 8) ? 1 : 0;
      }

      const maxD = Math.hypot(W, H);
      const S = 100; // softness of the reveal front
      let p = 0, target = 0;
      let ox = W / 2, oy = H / 2;
      let mx = -9e3, my = -9e3;
      let running = false;

      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-jbm").trim() || "monospace";

      /* window-level tracking with hysteresis: the card tilts under the
         cursor, so element enter/leave flaps at the edges — a 24px margin
         on the way out keeps the transform stable */
      const PAD = 24;
      const onWinMove = (e: MouseEvent) => {
        const r = cv.getBoundingClientRect();
        const lx = (e.clientX - r.left) * (W / r.width);
        const ly = (e.clientY - r.top) * (H / r.height);
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        const farOut =
          e.clientX < r.left - PAD || e.clientX > r.right + PAD || e.clientY < r.top - PAD || e.clientY > r.bottom + PAD;
        if (inside) {
          if (target !== 1) {
            ox = lx; oy = ly;
            target = 1;
            start();
          }
          mx = lx; my = ly;
        } else {
          mx = -9e3; my = -9e3;
          if (target === 1 && farOut) {
            ox = Math.max(0, Math.min(W, lx));
            oy = Math.max(0, Math.min(H, ly));
            target = 0;
          }
        }
      };
      const onDocLeave = () => {
        mx = -9e3; my = -9e3;
        target = 0;
      };
      window.addEventListener("mousemove", onWinMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onDocLeave);

      const drawPhoto = () => {
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(img, 0, 0, W, H);
      };

      const draw = (now: number) => {
        const dark = document.documentElement.classList.contains("dark");
        const surfRGB = dark ? "10,16,26" : "248,250,253";
        const inkCol = dark ? "rgb(196,216,240)" : "rgb(28,44,66)";
        const accCol = `rgb(${getComputedStyle(document.documentElement).getPropertyValue("--accent").trim().split(/\s+/).join(",")})`;
        drawPhoto();
        if (p <= 0.003) return;
        const sweep = p * (maxD + S);

        /* one radial pass covers the photo with the card surface… */
        const grad = ctx.createRadialGradient(ox, oy, Math.max(0, sweep - S), ox, oy, sweep);
        grad.addColorStop(0, `rgba(${surfRGB},1)`);
        grad.addColorStop(1, `rgba(${surfRGB},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, sweep, 0, Math.PI * 2);
        ctx.fill();

        /* …then each cell's glyph fades in with the same front */
        ctx.font = `${Math.round(cell * 0.92)}px ${fam}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const t = now * 0.0012;
        for (let r = 0; r < rows; r++) {
          const y = r * cell + cell / 2;
          for (let c = 0; c < cols; c++) {
            const x = c * cell + cell / 2;
            const d = Math.hypot(x - ox, y - oy);
            let rv = (sweep - d) / S;
            if (rv <= 0) continue;
            if (rv > 1) rv = 1;
            const k2 = r * cols + c;
            /* light theme draws only the FIGURE in ink — the blue studio glow
               stays white card, so it reads as a sparse line illustration */
            if (!dark && bgish[k2]) continue;
            const L = lum[k2];
            const covRaw = dark ? L : 1 - L;
            const cov = dark ? covRaw : Math.pow(Math.max(0, covRaw - 0.18) / 0.82, 1.35);
            if (cov < 0.05) continue;
            const chi = Math.min(RAMP.length - 1, Math.round(cov * (RAMP.length - 1)));
            if (chi === 0) continue;
            const tw = 0.88 + 0.12 * Math.sin(t * 2 + (c * 7 + r * 13) * 0.7);
            let aG = rv * (0.3 + 0.7 * cov) * tw;
            const hd2 = (x - mx) * (x - mx) + (y - my) * (y - my);
            if (hd2 < 4900) {
              ctx.fillStyle = accCol;
              aG = Math.min(1, aG + 0.25);
            } else {
              ctx.fillStyle = inkCol;
            }
            ctx.globalAlpha = Math.min(1, aG);
            ctx.fillText(RAMP[chi], x, y);
          }
        }
        ctx.globalAlpha = 1;
      };

      const tick = (now: number) => {
        p += (target - p) * 0.09;
        if (target === 0 && p < 0.004) {
          p = 0;
          drawPhoto();
          running = false;
          return;
        }
        draw(now);
        raf = requestAnimationFrame(tick);
      };
      const start = () => {
        if (!running) {
          running = true;
          raf = requestAnimationFrame(tick);
        }
      };

      drawPhoto();

      cleanup = () => {
        window.removeEventListener("mousemove", onWinMove);
        document.documentElement.removeEventListener("mouseleave", onDocLeave);
        cv.remove();
      };
    };
    img.onerror = () => setFallback(true);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  if (fallback) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/ron.jpg" width="576" height="768" loading="eager" alt="Ronric Manguiat" className="h-auto w-full" />
    );
  }
  return <div ref={wrapRef} role="img" className="w-full" aria-label="Ronric Manguiat" />;
}
