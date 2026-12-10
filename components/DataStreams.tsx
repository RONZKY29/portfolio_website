"use client";

import { useEffect, useRef } from "react";

type Stream = {
  x: number;
  y: number;
  speed: number;
  length: number;
  hue: number;
  width: number;
};

export default function DataStreams() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const hues = [243, 265, 190]; // indigo, violet, cyan
    const streams: Stream[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * 2000,
      y: Math.random() * 1200,
      speed: 1 + Math.random() * 2.5,
      length: 60 + Math.random() * 160,
      hue: hues[Math.floor(Math.random() * hues.length)],
      width: 1 + Math.random() * 1.5,
    }));

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      // grid
      ctx.strokeStyle = "rgba(99,102,241,0.05)";
      ctx.lineWidth = 1;
      const grid = 80;
      for (let gx = 0; gx < w; gx += grid) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += grid) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      for (const s of streams) {
        s.x += s.speed;
        if (s.x - s.length > w) {
          s.x = -s.length;
          s.y = Math.random() * h;
        }
        const grad = ctx.createLinearGradient(s.x - s.length, s.y, s.x, s.y);
        grad.addColorStop(0, `hsla(${s.hue}, 90%, 65%, 0)`);
        grad.addColorStop(1, `hsla(${s.hue}, 90%, 70%, 0.55)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(s.x - s.length, s.y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // head glow
        ctx.fillStyle = `hsla(${s.hue}, 95%, 75%, 0.9)`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.width + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
      aria-hidden
    />
  );
}
