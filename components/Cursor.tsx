"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 250, damping: 22 });
  const ry = useSpring(y, { stiffness: 250, damping: 22 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setOn(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      setHot(!!t.closest("a,button,[role=button],input,select,textarea,.cursor-grab"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!on) return null;
  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[300] h-1.5 w-1.5 rounded-full bg-navy"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        animate={{ scale: hot ? 2.2 : 1, opacity: hot ? 0.9 : 0.45 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed z-[300] h-7 w-7 rounded-full border border-navy/60"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
      />
    </>
  );
}
