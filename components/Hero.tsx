"use client";

import { motion } from "framer-motion";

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
          className="mb-4 text-5xl font-extrabold tracking-tight text-white md:text-7xl"
        >
          Ron Manguiat
        </motion.h1>
        <motion.h2
          variants={item}
          className="mb-6 bg-gradient-to-r from-accent-light via-purple-400 to-pink-400 bg-clip-text text-3xl font-bold text-transparent md:text-5xl"
        >
          I build data pipelines &amp; automation.
        </motion.h2>
        <motion.p variants={item} className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
          Data engineer specializing in e-commerce analytics, API integrations, and
          automated reporting systems that turn raw marketplace data into decisions.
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
