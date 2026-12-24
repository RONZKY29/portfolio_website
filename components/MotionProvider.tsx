"use client";

import { MotionConfig } from "framer-motion";

/* App-wide: framer transform/layout animations respect the OS
   prefers-reduced-motion setting (opacity still animates). */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
