"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* The chapter rail: a fixed right-edge indicator that crossfades the current
   section's number and label as you scroll — constant transition feedback
   without adding any ambient motion. Desktop only; observer-driven. */

const SECTIONS: [string, string, string][] = [
  ["home", "01", "Intro"],
  ["work", "02", "Work"],
  ["stack", "03", "Stack"],
  ["expertise", "04", "Expertise"],
  ["architecture", "05", "System"],
  ["lab", "06", "Lab"],
  ["highlights", "07", "Highlights"],
  ["about", "08", "About"],
  ["credentials", "09", "Credentials"],
  ["offer", "10", "Start"],
  ["contact", "11", "Contact"],
];

export default function SectionRail() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            const i = SECTIONS.findIndex(([id]) => id === e.target.id);
            if (i >= 0) setActive(i);
          }
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const [, num, label] = SECTIONS[active];

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
    >
      <div className="relative h-16 w-12 overflow-hidden text-right" aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={num}
            initial={reduce ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: -18, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="serif absolute inset-0 flex items-center justify-end text-4xl italic text-ink/25"
          >
            {num}
          </motion.span>
        </AnimatePresence>
      </div>
      <span aria-hidden className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted [writing-mode:vertical-rl]">
        {label}
      </span>
      <div className="flex flex-col items-center">
        {SECTIONS.map(([id, n, l], i) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={`${n} — ${l}`}
            aria-current={i === active ? "location" : undefined}
            className="flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span
              aria-hidden
              className={`block rounded-full transition-all duration-300 ${
                i === active ? "h-5 w-[3px] bg-accent" : "h-[5px] w-[5px] bg-muted/40 group-hover:bg-muted"
              }`}
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
