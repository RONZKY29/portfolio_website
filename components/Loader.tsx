"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WORDS = ["Create", "Automate", "Transform", "Deliver"];

export default function Loader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [word, setWord] = useState(0);
  const timers = useRef<{ raf: number; word?: ReturnType<typeof setInterval> }>({ raf: 0 });
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (
      sessionStorage.getItem("rm_loaded") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) { setDone(true); return; }
    const t0 = performance.now();
    const DUR = 1800; // one beat per word, then done — eased so the count lands, not rushes
    const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
    const tick = (t: number) => {
      const p = Math.min(100, Math.round(easeOut(Math.min(1, (t - t0) / DUR)) * 100));
      setN(p);
      if (p < 100) timers.current.raf = requestAnimationFrame(tick);
      else finish();
    };
    timers.current.raf = requestAnimationFrame(tick);
    timers.current.word = setInterval(() => setWord((x) => (x + 1) % WORDS.length), 450);
    skipRef.current?.focus();
    const trap = (e: KeyboardEvent) => { if (e.key === "Tab") { e.preventDefault(); skipRef.current?.focus(); } };
    document.addEventListener("keydown", trap);
    return () => { cancelAnimationFrame(timers.current.raf); clearInterval(timers.current.word); document.removeEventListener("keydown", trap); };
  }, []);

  const finish = () => {
    cancelAnimationFrame(timers.current.raf);
    clearInterval(timers.current.word);
    sessionStorage.setItem("rm_loaded", "1");
    setDone(true);
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          role="status"
          aria-label="Loading portfolio"
          className="rm-loader fixed inset-0 z-[200] flex flex-col bg-[#070B12] text-[#fafafa]"
        >
          <div className="flex items-center justify-between px-6 py-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#8a8a8a]">
            <span>Portfolio&nbsp;&nbsp;·&nbsp;&nbsp;Ronric D. Manguiat</span>
            <button ref={skipRef} onClick={finish} className="tracking-[0.2em] hover:text-white">Skip ↗</button>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={word}
                initial={{ opacity: 0, filter: "blur(8px)" }}
                animate={{ opacity: 0.85, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.4 }}
                className="serif-accent text-5xl md:text-6xl"
              >
                {WORDS[word]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="px-6 pb-6">
            <div className="mb-3 flex items-end justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#8a8a8a]">
                Loading interactive experience
              </span>
              <span className="serif text-7xl leading-none md:text-8xl">
                {String(n).padStart(3, "0")}
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#1e1e1e]">
              <div className="h-full bg-[#4D9FFF]" style={{ width: `${n}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
