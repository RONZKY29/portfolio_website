"use client";

import { motion } from "framer-motion";

/* The data thread: between every two slides a line draws downward and lands
   on a glowing node — the page itself reads as a pipeline, one stage handing
   off to the next. Re-draws in both scroll directions. */
export default function SectionThread() {
  return (
    <div aria-hidden className="pointer-events-none flex flex-col items-center">
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: false, margin: "-8% 0px -8% 0px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="h-14 w-px origin-top bg-gradient-to-b from-transparent via-accent/50 to-accent"
      />
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, margin: "-8% 0px -8% 0px" }}
        transition={{ delay: 0.4, duration: 0.3, ease: "easeOut" }}
        className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.8)]"
      />
    </div>
  );
}
