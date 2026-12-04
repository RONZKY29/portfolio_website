"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "Languages & Data",
    skills: ["Python", "SQL", "TypeScript", "Pandas", "REST APIs"],
  },
  {
    title: "Platforms & Tools",
    skills: ["Amazon SP-API", "Google Sheets API", "GitHub Actions", "Git", "MCP Servers"],
  },
  {
    title: "What I do",
    skills: ["Data Pipelines", "Report Automation", "E-commerce Analytics", "CI/CD", "ETL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm text-accent-light">02. Skills</h2>
        <h3 className="mb-12 text-3xl font-bold text-white md:text-4xl">What I work with</h3>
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
