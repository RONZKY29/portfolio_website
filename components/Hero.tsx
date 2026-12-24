"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const entrance = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const LINKS = [
  { title: "Data systems", sub: "APIs · ETL · analytics", href: "#architecture", cls: "orbit-link-data", icon: "⛁" },
  { title: "AI agents", sub: "MCP · tool execution", href: "#lab", cls: "orbit-link-ai", icon: "✧" },
  { title: "Business operations", sub: "CRM · reports · workflows", href: "#work", cls: "orbit-link-ops", icon: "⇄" },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 24 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 24 });

  return (
    <section id="home" className="signal-hero relative isolate overflow-hidden px-6 pb-10 pt-28 lg:pt-24">
      <div aria-hidden className="signal-grid" />
      <div aria-hidden className="signal-light" />
      <div className="signal-hero-inner relative z-10 mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial={reduced ? false : "hidden"}
          animate="show"
          className="min-w-0"
        >
          <motion.div variants={entrance} className="hero-kicker">
            <span className="hero-kicker-mark" aria-hidden />
            <span>Based in the Philippines · Working worldwide</span>
          </motion.div>
          <motion.h1 variants={entrance} className="hero-name serif">
            Ronric<br className="hidden lg:block" /> Manguiat<span className="hero-name-dot">.</span>
          </motion.h1>
          <motion.p variants={entrance} className="hero-role">
            Business Automation &amp;<br className="hidden sm:block" /> <span>AI Systems Engineer</span>
          </motion.p>
          <motion.p variants={entrance} className="hero-description">
            I connect data, AI and business operations into systems that run themselves — from marketplace integrations and analytics to intelligent agents and executive workflows.
          </motion.p>
          <motion.div variants={entrance} className="flex flex-wrap items-center gap-3">
            <a href="#lab" className="signal-primary">
              <span className="signal-play" aria-hidden>▶</span> Run an automation <span aria-hidden>↗</span>
            </a>
            <a href="#work" className="signal-secondary">Explore my work <span aria-hidden>↘</span></a>
          </motion.div>
          <motion.div variants={entrance} className="hero-socials">
            <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="/Ronric-Manguiat-Resume.pdf" download>Résumé ↓</a>
            <a href="#contact">Contact ↗</a>
          </motion.div>
        </motion.div>

        <motion.div initial={reduced ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="hero-visual">
          <div className="hero-orbit-plane" aria-hidden>
            <div className="hero-orbit hero-orbit-one"><i /></div>
            <div className="hero-orbit hero-orbit-two"><i /></div>
            <div className="hero-orbit hero-orbit-three" />
            <div className="hero-orbit-cross" />
          </div>
          <motion.div
            className="hero-portrait"
            style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry, transformPerspective: 1200 }}
            onPointerMove={(e) => {
              if (reduced || e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              x.set((e.clientX - r.left) / r.width - 0.5);
              y.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onPointerLeave={() => { x.set(0); y.set(0); }}
          >
            <div className="hero-portrait-top"><span>RM / Portfolio</span><span>PH · UTC+8</span></div>
            <div className="hero-photo">
              <Image src="/ron.png" alt="Ronric Manguiat" fill priority sizes="(max-width: 768px) 55vw, 300px" className="object-cover object-[center_38%]" />
              <div className="hero-photo-sheen" aria-hidden />
            </div>
            <div className="hero-portrait-bottom"><span>Business &amp; technology</span><span>2026</span></div>
          </motion.div>
          {LINKS.map((link) => (
            <a href={link.href} key={link.href} className={`hero-orbit-link ${link.cls}`}>
              <span className="orbit-icon" aria-hidden>{link.icon}</span>
              <span><strong>{link.title}</strong><small>{link.sub}</small></span>
              <span className="orbit-arrow" aria-hidden>↗</span>
            </a>
          ))}
        </motion.div>
      </div>
      <div className="hero-bottom mx-auto grid max-w-6xl grid-cols-2 gap-3 border-t border-paper2 pt-5 sm:grid-cols-3">
        <a href="#work"><span>01</span> <strong>Six case studies</strong><span aria-hidden>↗</span></a>
        <a href="#architecture"><span>02</span> <strong>Explore the pipeline</strong><span aria-hidden>↗</span></a>
        <a href="#lab"><span>03</span> <strong>Interactive Automation Lab</strong><span aria-hidden>↗</span></a>
      </div>
    </section>
  );
}
