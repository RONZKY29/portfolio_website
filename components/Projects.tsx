"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Amazon SP-API Data Pipeline",
    description:
      "Direct Amazon Selling Partner API integration — no wrapper libraries. Daily automated pulls of sales, traffic, and FBA inventory for multiple brands, pushed to Google Sheets via GitHub Actions.",
    tags: ["Python", "SP-API", "GitHub Actions", "Google Sheets"],
    href: "https://flagshipgrowth.com",
    linkLabel: "In production at flagshipgrowth.com ↗",
    external: true,
  },
  {
    title: "MCP Analytics Server",
    description:
      "A Model Context Protocol server exposing live Amazon sales and inventory data as AI-assistant tools, with smart caching — ask a question in chat, get real marketplace numbers back.",
    tags: ["Python", "MCP", "AI Tooling", "Caching"],
    href: "https://flagshipgrowth.com",
    linkLabel: "In production at flagshipgrowth.com ↗",
    external: true,
  },
  {
    title: "Automated Weekly Brand Reports",
    description:
      "A reporting workflow that builds standardized weekly brand performance reports — headline metrics, daily tables, ASIN breakdowns, and stockout cross-references — from pipeline data.",
    tags: ["Automation", "Reporting", "Data Analysis"],
    href: "https://flagshipgrowth.com",
    linkLabel: "In production at flagshipgrowth.com ↗",
    external: true,
  },
];

const demos = [
  {
    emoji: "🛒",
    field: "E-commerce",
    title: "Basecamp Outfitters",
    description: "Storefront with live inventory, sales velocity, and automated stockout alerts.",
    href: "https://ronzky29.github.io/basecamp-outfitters/",
  },
  {
    emoji: "🏡",
    field: "Real estate",
    title: "Keystone Realty",
    description: "Listings portal with feed sync, price-drop detection, and CRM lead routing.",
    href: "https://ronzky29.github.io/keystone-realty/",
  },
  {
    emoji: "🩺",
    field: "Healthcare",
    title: "Northside Clinic",
    description: "Patient booking flow with reminder sequences and self-filing intake forms.",
    href: "https://ronzky29.github.io/northside-clinic/",
  },
  {
    emoji: "💠",
    field: "Web3",
    title: "Ledgerline Treasury",
    description: "Live-updating on-chain treasury dashboard with whale and gas alerts.",
    href: "https://ronzky29.github.io/ledgerline-treasury/",
  },
  {
    emoji: "💛",
    field: "Non-profit",
    title: "Brighter Blocks Foundation",
    description: "Donation platform with instant receipts, donor CRM sync, and impact reports.",
    href: "https://ronzky29.github.io/brighter-blocks/",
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
            <motion.a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex h-full flex-col rounded-2xl border border-gray-800 bg-surface p-6 transition hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
            >
              <div className="mb-4 text-3xl">📊</div>
              <h4 className="mb-3 text-lg font-semibold text-white">{project.title}</h4>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-400">
                {project.description}
              </p>
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-xs text-accent-light">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-xs text-gray-500">{project.linkLabel}</span>
            </motion.a>
          </Reveal>
        ))}
      </div>

      {/* Industry demos */}
      <Reveal>
        <h3 className="mb-2 mt-24 text-3xl font-bold text-white md:text-4xl">
          One <span className="serif-accent text-accent-light">live demo</span> per industry
        </h3>
        <p className="mb-10 max-w-2xl text-gray-400">
          Click in and play with them — each is a working sample site showing exactly what I&apos;d
          automate for that field.
        </p>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((demo, i) => (
          <Reveal key={demo.href} delay={i * 0.1}>
            <a href={demo.href} target="_blank" rel="noopener noreferrer" className="block h-full">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex h-full flex-col rounded-2xl border border-gray-800 bg-surface p-6 transition hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-3xl">{demo.emoji}</span>
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-light">
                    {demo.field}
                  </span>
                </div>
                <h4 className="mb-2 text-lg font-semibold text-white">{demo.title}</h4>
                <p className="flex-1 text-sm leading-relaxed text-gray-400">{demo.description}</p>
                <span className="mt-5 font-mono text-xs text-accent-light">Visit live site ↗</span>
              </motion.div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
