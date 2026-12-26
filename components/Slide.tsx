"use client";

import { motion } from "framer-motion";

/* The inter-slide handoff: every section breathes in as it enters the viewport
   and recedes as it leaves (both directions, so the page feels alive on the
   way back up too). Observer-driven — no rAF. The app-wide MotionConfig
   reducedMotion="user" strips the transforms for reduced-motion users, leaving
   an opacity-only crossfade; no structural branch, so SSR and client agree. */
export default function Slide({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="slide-wrap"
      initial={{ opacity: 0.3, y: 20, scale: 0.992 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
