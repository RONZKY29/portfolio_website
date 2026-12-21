"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* Portrait rendered as thousands of particles that scatter from the cursor
   and spring back home — photo fallback for mobile / reduced motion. */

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

      // sample the image
      const SW = 130;
      const SH = Math.round((SW * img.height) / img.width);
      const cv = document.createElement("canvas");
      cv.width = SW;
      cv.height = SH;
      const cx = cv.getContext("2d")!;
      cx.drawImage(img, 0, 0, SW, SH);
      const px = cx.getImageData(0, 0, SW, SH).data;

      const scale = Math.min(W / SW, H / SH) * 0.94;
      const home: number[] = [];
      const cols: number[] = [];
      for (let y = 0; y < SH; y++) {
        for (let x = 0; x < SW; x++) {
          const i = (y * SW + x) * 4;
          const a = px[i + 3];
          if (a < 40) continue;
          home.push((x - SW / 2) * scale, (SH / 2 - y) * scale, 0);
          cols.push(px[i] / 255, px[i + 1] / 255, px[i + 2] / 255);
        }
      }
      const N = home.length / 3;
      const pos = new Float32Array(home);
      const vel = new Float32Array(N * 2);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
      const mat = new THREE.PointsMaterial({
        size: scale * 1.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthTest: false,
      });
      const points = new THREE.Points(geo, mat);

      const scene = new THREE.Scene();
      scene.add(points);
      const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -10, 10);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      wrap.appendChild(renderer.domElement);

      // cursor in world coords (tracked on the whole window so it feels alive)
      let mx = 99999, my = 99999;
      const onMove = (e: MouseEvent) => {
        const r = wrap.getBoundingClientRect();
        mx = e.clientX - r.left - W / 2;
        my = -(e.clientY - r.top - H / 2);
      };
      const onLeave = () => { mx = 99999; my = 99999; };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseout", onLeave);

      const R = W * 0.22; // repulsion radius
      let t = 0;
      const tick = () => {
        t += 0.016;
        for (let i = 0; i < N; i++) {
          const i3 = i * 3, i2 = i * 2;
          const hx = home[i3], hy = home[i3 + 1];
          let x = pos[i3], y = pos[i3 + 1];
          const dx = x - mx, dy = y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = ((R - d) / R) * 7;
            vel[i2] += (dx / d) * f;
            vel[i2 + 1] += (dy / d) * f;
          }
          // spring home + damping + faint breathing
          vel[i2] += (hx - x) * 0.045;
          vel[i2 + 1] += (hy - y) * 0.045;
          vel[i2] *= 0.86;
          vel[i2 + 1] *= 0.86;
          pos[i3] = x + vel[i2] + Math.sin(t + i * 0.37) * 0.06;
          pos[i3 + 1] = y + vel[i2 + 1] + Math.cos(t * 0.8 + i * 0.53) * 0.06;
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
