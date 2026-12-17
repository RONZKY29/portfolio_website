"use client";

import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import DataStreams from "./DataStreams";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
};

export default function Hero() {
  return (
    <section className="halftone relative flex min-h-screen items-center overflow-hidden px-6 pt-20">
      <motion.div
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <DataStreams />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-5">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="md:col-span-3"
        >
          <motion.p
            variants={item}
            className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-gray-500"
          >
            Automation · Data · AI
          </motion.p>
          <motion.h1
            variants={item}
            className="mb-3 font-serif text-6xl font-medium tracking-tight text-white md:text-8xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Ronric <span className="serif-accent text-accent-light">Manguiat</span>
          </motion.h1>
          <motion.h2
            variants={item}
            className="mb-6 min-h-[2em] text-2xl font-bold text-white md:text-4xl"
          >
            <Typewriter />
          </motion.h2>
          <motion.p variants={item} className="mb-10 max-w-lg text-lg text-gray-400">
            Crafting systems with <span className="serif-accent text-white">clarity &amp; motion</span> —
            across e-commerce, real estate, healthcare, web3 and beyond. Manual work
            becomes pipelines; data becomes decisions.
          </motion.p>
          <motion.div variants={item} className="flex gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:bg-accent-light hover:text-white"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-gray-700 px-7 py-3 font-semibold text-gray-300 transition hover:border-accent hover:text-white"
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto w-64 md:col-span-2 md:w-full md:max-w-sm"
        >
          <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-gray-800">
            <video
              src="/hero.mp4"
              autoPlay
              muted
              loop
              playsInline
              poster="/ron.png"
              className="h-full w-full origin-top-left scale-[1.24] object-cover saturate-[0.85] transition duration-700 group-hover:saturate-100"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-40 bg-gradient-to-tl from-bg via-bg/70 to-transparent" />
          </div>
          <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full border border-gray-800 bg-surface px-5 py-2 font-mono text-xs text-gray-400">
            automation engineer
          </div>
        </motion.div>
      </div>
    </section>
  );
}
