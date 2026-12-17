"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltCard({
  children,
  glow = "99, 102, 241",
  className = "",
}: {
  children: React.ReactNode;
  glow?: string; // rgb triplet
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 180, damping: 20 });
  const sy = useSpring(my, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [9, -9]);
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const glareX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(sy, [0, 1], ["0%", "100%"]);

  function onMove(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02 }}
        className="group relative h-full rounded-3xl"
      >
        {/* gradient border */}
        <div
          className="absolute -inset-px rounded-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `linear-gradient(135deg, rgba(${glow},0.65), transparent 40%, transparent 60%, rgba(${glow},0.35))`,
          }}
        />
        {/* glow bloom */}
        <div
          className="absolute -inset-3 -z-10 rounded-[2rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
          style={{ background: `radial-gradient(60% 60% at 50% 50%, rgba(${glow},0.35), transparent)` }}
        />
        <div className="relative h-full overflow-hidden rounded-3xl bg-surface/90 backdrop-blur">
          {/* moving glare */}
          <motion.div
            className="pointer-events-none absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
            style={{ left: glareX, top: glareY, background: `rgba(${glow},0.14)` }}
          />
          <div style={{ transform: "translateZ(30px)" }} className="relative h-full">
            {children}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
