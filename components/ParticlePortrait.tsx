"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* Portrait rendered as thousands of flowing hair-like strands (like the
   reference video): each sampled pixel grows a filament that sways with
   noise and scatters from the cursor. Photo fallback for mobile/reduced motion. */

const SEGS = 3; // segments per strand

export default function ParticlePortrait() {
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
    let renderer: THREE.WebGLRenderer | null = null;
    let disposed = false;

    const img = new Image();
    img.src = "/ron.png";
    img.onload = () => {
      if (disposed) return;
      const W = wrap.offsetWidth;
      const H = wrap.offsetHeight;

      const SW = 92;
      const SH = Math.round((SW * img.height) / img.width);
      const cv = document.createElement("canvas");
      cv.width = SW; cv.height = SH;
      const cx2 = cv.getContext("2d")!;
      cx2.drawImage(img, 0, 0, SW, SH);
      const px = cx2.getImageData(0, 0, SW, SH).data;

      const scale = Math.min(W / SW, H / SH) * 0.9;

      // build strands
      const home: number[] = [];
      const dir: number[] = [];
      const len: number[] = [];
      const phase: number[] = [];
      const speed: number[] = [];
      const colByStrand: number[] = [];
      for (let y = 0; y < SH; y++) {
        for (let x = 0; x < SW; x++) {
          const i = (y * SW + x) * 4;
          if (px[i + 3] < 40) continue;
          const wx = (x - SW / 2) * scale;
          const wy = (SH / 2 - y) * scale;
          home.push(wx, wy);
          // flow direction: radial from portrait center + jitter (video look)
          const base = Math.atan2(wy, wx);
          dir.push(base + (Math.random() - 0.5) * 1.1);
          const lum = (px[i] + px[i + 1] + px[i + 2]) / 765;
          len.push(scale * (1.5 + (1 - lum) * 3.2 + Math.random() * 1.2));
          phase.push(Math.random() * Math.PI * 2);
          speed.push(0.6 + Math.random() * 1.1);
          colByStrand.push(px[i] / 255, px[i + 1] / 255, px[i + 2] / 255);
        }
      }
      const N = home.length / 2;
      const root = new Float32Array(home);
      const vel = new Float32Array(N * 2);

      // line segments: SEGS per strand, 2 verts per seg
      const VPS = SEGS * 2;
      const pos = new Float32Array(N * VPS * 3);
      const col = new Float32Array(N * VPS * 3);
      for (let s = 0; s < N; s++) {
        const r = colByStrand[s * 3], g = colByStrand[s * 3 + 1], b = colByStrand[s * 3 + 2];
        for (let v = 0; v < VPS; v++) {
          const k = (s * VPS + v) * 3;
          const fade = 1 - (Math.floor(v / 2) / SEGS) * 0.55; // tips fade out
          col[k] = r * fade + (1 - fade) * 0.95;
          col[k + 1] = g * fade + (1 - fade) * 0.94;
          col[k + 2] = b * fade + (1 - fade) * 0.9;
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
      });
      const lines = new THREE.LineSegments(geo, mat);
      const scene = new THREE.Scene();
      scene.add(lines);
      const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -10, 10);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      wrap.appendChild(renderer.domElement);

      let mx = 99999, my = 99999;
      const onMove = (e: MouseEvent) => {
        const r = wrap.getBoundingClientRect();
        mx = e.clientX - r.left - W / 2;
        my = -(e.clientY - r.top - H / 2);
      };
      const onLeave = () => { mx = 99999; my = 99999; };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseout", onLeave);

      const R = W * 0.16;
      let t = 0;
      const tick = () => {
        t += 0.016;
        for (let s = 0; s < N; s++) {
          const s2 = s * 2;
          const hx = home[s2], hy = home[s2 + 1];
          let x = root[s2], y = root[s2 + 1];
          const dx = x - mx, dy = y - my;
          const d2 = dx * dx + dy * dy;
          let agitate = 0;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = ((R - d) / R) * 3.4;
            vel[s2] += (dx / d) * f;
            vel[s2 + 1] += (dy / d) * f;
            agitate = (R - d) / R;
          }
          vel[s2] += (hx - x) * 0.055;
          vel[s2 + 1] += (hy - y) * 0.055;
          vel[s2] *= 0.83;
          vel[s2 + 1] *= 0.83;
          x += vel[s2]; y += vel[s2 + 1];
          root[s2] = x; root[s2 + 1] = y;

          // grow the filament with sway + curl
          const sway = Math.sin(t * speed[s] + phase[s]) * (0.22 + agitate * 1.4);
          const a0 = dir[s] + sway;
          const L = len[s] / SEGS;
          let pxx = x, pyy = y, ang = a0;
          const base = (s * VPS) * 3;
          for (let seg = 0; seg < SEGS; seg++) {
            const o = base + seg * 6;
            pos[o] = pxx; pos[o + 1] = pyy; pos[o + 2] = 0;
            ang += sway * 0.6 + 0.08 * Math.sin(t * 0.7 + phase[s] + seg);
            pxx += Math.cos(ang) * L;
            pyy += Math.sin(ang) * L;
            pos[o + 3] = pxx; pos[o + 4] = pyy; pos[o + 5] = 0;
          }
        }
        geo.attributes.position.needsUpdate = true;
        renderer!.render(scene, cam);
        raf = requestAnimationFrame(tick);
      };
      tick();

      (wrap as any).__cleanup = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseout", onLeave);
        geo.dispose(); mat.dispose();
      };
    };
    img.onerror = () => setFallback(true);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      (wrap as any).__cleanup?.();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  if (fallback) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/ron.png" alt="Ronric Manguiat" className="w-full rounded-3xl border border-paper2" />
    );
  }
  return <div ref={wrapRef} className="h-full w-full" aria-label="Ronric Manguiat" />;
}
