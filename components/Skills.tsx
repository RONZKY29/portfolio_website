"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "API Integrations & Pipelines",
    skills: ["Amazon SP-API", "REST & GraphQL", "Web3 RPCs", "Property/MLS feeds", "ETL", "GitHub Actions"],
  },
  {
    title: "AI & MCP Tooling",
    skills: ["MCP Servers", "Claude / LLM apps", "AI Reporting", "Chat-queryable data", "Smart caching"],
  },
  {
    title: "CRM & Ops Automation",
    skills: ["HubSpot", "Salesforce", "ClickUp", "GoHighLevel", "Zapier / Make", "Google Workspace"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-gray-500">02. Skills</h2>
        <h3 className="mb-12 text-4xl font-bold text-white md:text-5xl">
          Tools &amp; <span className="serif-accent text-accent-light">technologies</span> I build with
        </h3>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 0.15}>
            <div className="h-full rounded-2xl border border-gray-800 bg-surface p-6 transition hover:border-accent/50">
              <h4 className="mb-4 font-semibold text-white">{group.title}</h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.15 + si * 0.06, duration: 0.35 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="cursor-default rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent-light"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
