"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]"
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
            className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-muted"
          >
            Automation · AI · Emerging Tech
          </motion.p>
          <motion.h1
            variants={item}
            className="mb-3 font-grotesk text-6xl font-bold tracking-tight text-navy md:text-8xl"
          >
            Ronric <span className="serif-accent text-accent-light">Manguiat</span>
          </motion.h1>
          <motion.h2
            variants={item}
            className="mb-6 min-h-[2em] text-2xl font-bold text-navy md:text-4xl"
          >
            <Typewriter />
          </motion.h2>
          <motion.p variants={item} className="mb-10 max-w-lg text-lg text-muted">
            I don&apos;t automate tasks — I <span className="serif-accent text-accent">transform businesses</span>.
            Every workflow mapped, the repetitive made automatic, AI layered where it earns
            its keep — while the quality your customers feel never drops.
          </motion.p>
          <motion.div variants={item} className="flex gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-7 py-3 font-semibold text-white transition hover:bg-accent-light hover:shadow-lg hover:shadow-accent/30"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-paper2 bg-surface px-7 py-3 font-semibold text-muted transition hover:border-accent hover:text-accent"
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
          <div className="group relative overflow-hidden rounded-3xl border border-paper2 shadow-lg shadow-navy/10">
            <Image
              src="/ron.png"
              alt="Ronric Manguiat"
              width={543}
              height={724}
              priority
              className="w-full saturate-[0.9] transition duration-700 group-hover:scale-105 group-hover:saturate-100"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full border border-paper2 bg-surface px-5 py-2 font-mono text-xs text-muted">
            automation engineer
          </div>
        </motion.div>
      </div>
    </section>
  );
}
