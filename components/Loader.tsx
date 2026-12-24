"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WORDS = ["Create", "Automate", "Transform", "Deliver"];

/* Tells the page the curtain is up (or was never shown): Hero/Nav entrances
   gate on this so the choreography plays in front of the visitor. */
function signalDone() {
  document.documentElement.classList.add("loader-done");
  window.dispatchEvent(new Event("rm-loader-done"));
}

export default function Loader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [word, setWord] = useState(0);
  const timers = useRef<{ raf: number; word?: ReturnType<typeof setInterval> }>({ raf: 0 });
  const skipRef = useRef<HTMLButtonElement>(null);
  const trapRef = useRef<((e: KeyboardEvent) => void) | null>(null);

  const finish = () => {
    cancelAnimationFrame(timers.current.raf);
    clearInterval(timers.current.word);
    if (trapRef.current) {
      document.removeEventListener("keydown", trapRef.current);
      trapRef.current = null;
    }
    document.body.style.overflow = "";
    sessionStorage.setItem("rm_loaded", "1");
    setDone(true);
    signalDone();
  };

  useEffect(() => {
    if (
      sessionStorage.getItem("rm_loaded") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDone(true);
      signalDone();
      return;
    }
    const t0 = performance.now();
    const DUR = 3000; // cinematic but brisk — Skip stays one keypress away
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const tick = (t: number) => {
      const raw = Math.min(1, (t - t0) / DUR);
      setN(raw < 1 ? Math.min(99, Math.floor(ease(raw) * 100)) : 100);
      if (raw < 1) timers.current.raf = requestAnimationFrame(tick);
      else finish();
    };
    timers.current.raf = requestAnimationFrame(tick);
    // 4 words across 3s: 0.25s in, ~0.25s held fully legible, 0.25s out
    timers.current.word = setInterval(() => setWord((x) => (x + 1) % WORDS.length), 750);
    skipRef.current?.focus();
    const trap = (e: KeyboardEvent) => {
      // guard on the button existing: the trap disarms itself once the overlay leaves
      if (e.key === "Tab" && skipRef.current) {
        e.preventDefault();
        skipRef.current.focus();
      }
    };
    trapRef.current = trap;
    document.addEventListener("keydown", trap);
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(timers.current.raf);
      clearInterval(timers.current.word);
      if (trapRef.current) document.removeEventListener("keydown", trapRef.current);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="rm-loader fixed inset-0 z-[200] flex flex-col bg-[#070B12] text-[#fafafa]"
        >
          <p role="status" className="sr-only">Loading portfolio</p>
          <div className="flex items-center justify-between px-6 py-4 font-mono text-[11px] uppercase tracking-[0.3em] text-[#8a8a8a]">
            <span>Portfolio&nbsp;&nbsp;·&nbsp;&nbsp;Ronric D. Manguiat</span>
            <button ref={skipRef} onClick={finish} className="tracking-[0.2em] hover:text-white">Skip ↗</button>
          </div>

          <div aria-hidden className="flex flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={word}
                initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                animate={{ opacity: 0.9, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(10px)", y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="serif-accent text-5xl md:text-6xl"
              >
                {WORDS[word]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div aria-hidden className="px-6 pb-6">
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
