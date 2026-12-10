"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Amazon SP-API Data Pipeline",
    description:
      "Direct Amazon Selling Partner API integration — no wrapper libraries. Daily automated pulls of sales, traffic, and FBA inventory for multiple brands, pushed to Google Sheets via GitHub Actions.",
    tags: ["Python", "SP-API", "GitHub Actions", "Google Sheets"],
  },
  {
    title: "MCP Analytics Server",
    description:
      "A Model Context Protocol server exposing live Amazon sales and inventory data as AI-assistant tools, with smart caching — ask a question in chat, get real marketplace numbers back.",
    tags: ["Python", "MCP", "AI Tooling", "Caching"],
  },
  {
    title: "Automated Weekly Brand Reports",
    description:
      "A reporting workflow that builds standardized weekly brand performance reports — headline metrics, daily tables, ASIN breakdowns, and stockout cross-references — from pipeline data.",
    tags: ["Automation", "Reporting", "Data Analysis"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-gray-500">03. Projects</h2>
        <h3 className="mb-12 text-4xl font-bold text-white md:text-5xl">
          Things I&apos;ve <span className="serif-accent text-accent-light">built</span>
        </h3>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.15}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex h-full flex-col rounded-2xl border border-gray-800 bg-surface p-6 transition hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
            >
              <div className="mb-4 text-3xl">📊</div>
              <h4 className="mb-3 text-lg font-semibold text-white">{project.title}</h4>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-xs text-accent-light">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
