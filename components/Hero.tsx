"use client";

import { motion } from "framer-motion";
import Typewriter from "./Typewriter";
import Particles from "./Particles";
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
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* animated gradient blobs */}
      <motion.div
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <DataStreams />
      <Particles count={35} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <motion.p variants={item} className="mb-4 font-mono text-sm text-accent-light">
          Hi, my name is
        </motion.p>
        <motion.h1
          variants={item}
          className="animated-gradient-text mb-4 text-5xl font-extrabold tracking-tight md:text-7xl"
        >
          Ron Manguiat
        </motion.h1>
        <motion.h2
          variants={item}
          className="mb-6 min-h-[2.5em] text-3xl font-bold text-white md:min-h-[1.25em] md:text-5xl"
        >
          <Typewriter />
        </motion.h2>
        <motion.p variants={item} className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
          I build automation that grows businesses — across e-commerce, real estate,
          healthcare, web3 and beyond. Manual work becomes pipelines; data becomes
          decisions.
        </motion.p>
        <motion.div variants={item} className="flex justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-light hover:shadow-lg hover:shadow-accent/30"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-gray-700 px-6 py-3 font-semibold text-gray-300 transition hover:border-accent hover:text-white"
          >
            Get in touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
