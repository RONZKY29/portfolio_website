"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* Solid portrait that DISSOLVES INTO PARTICLES as you scroll down
   (and reassembles scrolling back) — like the reference video.
   Photo-only fallback for mobile / reduced motion. */

export default function ParticlePortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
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
      // canvas is bigger than the card so particles can fly past its edges
      const PAD = 1.9;
      const CW = W * PAD, CH = H * PAD;

      const SW = 150;
      const SH = Math.round((SW * img.height) / img.width);
      const cv = document.createElement("canvas");
      cv.width = SW; cv.height = SH;
      const c2 = cv.getContext("2d")!;
      c2.drawImage(img, 0, 0, SW, SH);
      const px = c2.getImageData(0, 0, SW, SH).data;

      const scale = Math.min(W / SW, H / SH);
      const home: number[] = [];
      const cols: number[] = [];
      const dirx: number[] = [];
      const diry: number[] = [];
      const distf: number[] = [];
      const phase: number[] = [];
      for (let y = 0; y < SH; y++) {
        for (let x = 0; x < SW; x++) {
          const i = (y * SW + x) * 4;
          if (px[i + 3] < 40) continue;
          const wx = (x - SW / 2) * scale;
          const wy = (SH / 2 - y) * scale;
          home.push(wx, wy, 0);
          cols.push(px[i] / 255, px[i + 1] / 255, px[i + 2] / 255);
          // scatter direction: radial + upward bias + randomness (wind)
          const a = Math.atan2(wy, wx) + (Math.random() - 0.5) * 1.3;
          dirx.push(Math.cos(a) * 0.7 + (Math.random() - 0.5) * 0.6);
          diry.push(Math.sin(a) * 0.7 + 0.55 + Math.random() * 0.5);
          distf.push(0.45 + Math.random() * 1.1);
          phase.push(Math.random() * Math.PI * 2);
        }
      }
      const N = home.length / 3;
      const pos = new Float32Array(home);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));

      // round dot sprite
      const dot = document.createElement("canvas");
      dot.width = dot.height = 64;
      const dctx = dot.getContext("2d")!;
      const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.7, "rgba(255,255,255,1)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      dctx.fillStyle = grad;
      dctx.beginPath(); dctx.arc(32, 32, 32, 0, Math.PI * 2); dctx.fill();

      const mat = new THREE.PointsMaterial({
        size: scale * 1.35,
        vertexColors: true,
        map: new THREE.CanvasTexture(dot),
        transparent: true,
        alphaTest: 0.2,
        opacity: 1,
        depthTest: false,
      });
      const points = new THREE.Points(geo, mat);
      const scene = new THREE.Scene();
      scene.add(points);

      // shooting-star streaks: one trailing segment per particle
      const spos = new Float32Array(N * 6);
      const sgeo = new THREE.BufferGeometry();
      sgeo.setAttribute("position", new THREE.BufferAttribute(spos, 3));
      const smat = new THREE.LineBasicMaterial({
        color: 0xaebdff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthTest: false,
      });
      const streaks = new THREE.LineSegments(sgeo, smat);
      scene.add(streaks);
      const cam = new THREE.OrthographicCamera(-CW / 2, CW / 2, CH / 2, -CH / 2, -10, 10);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(CW, CH);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      Object.assign(renderer.domElement.style, {
        position: "absolute",
        left: `${-(CW - W) / 2}px`,
        top: `${-(CH - H) / 2}px`,
        pointerEvents: "none",
      });
      wrap.appendChild(renderer.domElement);

      const maxR = W * 1.05; // how far particles fly
      let t = 0;
      const tick = () => {
        t += 0.016;
        // scroll progress: dissolve over the first ~70% of the hero's height
        const sp = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.7)));
        const p = sp * sp * (3 - 2 * sp); // smoothstep
        // crossfade: solid photo gone by p=0.18
        if (imgRef.current) imgRef.current.style.opacity = String(Math.max(0, 1 - p * 6));
        mat.opacity = p < 0.02 ? 0 : Math.max(0, 1 - p * 0.85);
        if (p < 0.02) smat.opacity = 0;
        mat.size = scale * (1.35 + p * 2.2); // dots grow as they fly

        if (mat.opacity > 0) {
          const spread = Math.pow(p, 1.5) * maxR;
          const streak = p * p * 110;
          for (let i = 0; i < N; i++) {
            const i3 = i * 3;
            const wig = p * (1 - p) * 26;
            const x = home[i3] + dirx[i] * spread * distf[i] + Math.sin(t * 1.3 + phase[i]) * wig;
            const y = home[i3 + 1] + diry[i] * spread * distf[i] + Math.cos(t * 1.1 + phase[i] * 1.7) * wig;
            pos[i3] = x;
            pos[i3 + 1] = y;
            // trail behind the direction of travel — shooting star
            const i6 = i * 6;
            spos[i6] = x; spos[i6 + 1] = y; spos[i6 + 2] = 0;
            spos[i6 + 3] = x - dirx[i] * streak * distf[i];
            spos[i6 + 4] = y - diry[i] * streak * distf[i];
            spos[i6 + 5] = 0;
          }
          geo.attributes.position.needsUpdate = true;
          sgeo.attributes.position.needsUpdate = true;
          smat.opacity = Math.max(0, p * 0.5 * (1.1 - p));
        }
        renderer!.render(scene, cam);
        raf = requestAnimationFrame(tick);
      };
      tick();

      (wrap as any).__cleanup = () => { geo.dispose(); mat.dispose(); sgeo.dispose(); smat.dispose(); };
    };
    img.onerror = () => setFallback(true);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      (wrap as any).__cleanup?.();
      if (renderer) { renderer.dispose(); renderer.domElement.remove(); }
    };
  }, []);

  if (fallback) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src="/ron.png" alt="Ronric Manguiat" className="w-full rounded-3xl border border-paper2" />
    );
  }
  return (
    <div ref={wrapRef} className="relative h-full w-full" aria-label="Ronric Manguiat">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src="/ron.png"
        alt="Ronric Manguiat"
        className="h-full w-full rounded-3xl border border-paper2 object-cover shadow-lg shadow-navy/20"
      />
    </div>
  );
}
