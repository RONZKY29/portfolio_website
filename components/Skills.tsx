"use client";

import Reveal from "./Reveal";

const GROUPS = [
  {
    icon: "⚙", kicker: "Automation & Pipelines · Core Stack",
    title: "APIs & Data Pipelines",
    desc: "Direct integrations with no wrapper libraries — scheduled, throttle-aware, self-healing.",
    items: ["Amazon SP-API", "Walmart & Shopify APIs", "REST & GraphQL", "GitHub Actions", "Python / Node.js", "PostgreSQL"],
  },
  {
    icon: "◈", kicker: "AI Systems · Production",
    title: "AI & MCP Tooling",
    desc: "Business data turned into tools AI assistants can call mid-conversation.",
    items: ["MCP Servers", "Claude / LLM apps", "AI reporting", "Chat-queryable data", "Smart caching"],
  },
  {
    icon: "▦", kicker: "Operations · End-to-End",
    title: "CRM & Ops Automation",
    desc: "CRMs that work the team instead of the other way around.",
    items: ["HubSpot", "Salesforce", "GoHighLevel", "ClickUp", "Zapier / Make", "Google Workspace"],
  },
];

export default function Skills() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">03 / Tech Stack</p>
        <h2 className="mb-12 text-4xl font-bold text-navy md:text-5xl">
          Tools &amp; <span className="serif-accent">technologies</span> I build with
        </h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.12}>
            <div className="h-full rounded-2xl border border-paper2 bg-surface p-7 transition hover:-translate-y-1">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-paper2 bg-blue-tint text-lg text-navy">
                  {g.icon}
                </span>
                <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] text-muted">
                  {g.kicker}
                </span>
              </div>
              <h3 className="serif mb-2 text-2xl text-navy" style={{ fontStyle: "italic" }}>{g.title}</h3>
              <p className="mb-6 text-[13px] leading-relaxed text-muted">{g.desc}</p>
              <div className="space-y-2.5">
                {g.items.map((t) => (
                  <div key={t} className="flex items-center justify-between rounded-xl border border-paper2 bg-bg px-4 py-2.5 text-[13px] text-ink transition hover:border-muted">
                    {t} <span className="text-muted">↗</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
