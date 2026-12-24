"use client";

import Reveal from "./Reveal";

const PRINCIPLES = [
  { icon: "⇄", title: "Reliable by design", description: "Scheduled retries, freshness checks and reconciliation keep business workflows dependable.", link: "#architecture", action: "Explore architecture" },
  { icon: "⛉", title: "Human oversight", description: "Approval gates, labeled data, inspectable tool calls and clear limits keep AI in service of the operator.", link: "#lab", action: "Inspect a real run" },
  { icon: "◳", title: "Business-first engineering", description: "Automate the repetitive work while preserving the decisions that need people.", link: "#work", action: "View case studies" },
];

export default function Trusted() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20" aria-label="Engineering principles">
      <Reveal>
        <p className="section-eyebrow">How I work</p>
        <h2 className="mb-8 text-4xl font-bold text-navy md:text-5xl">Systems with <span className="serif-accent">accountability.</span></h2>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {PRINCIPLES.map((item, index) => <Reveal key={item.title} delay={index * .08}><article className="principle-card">
          <span className="principle-icon" aria-hidden>{item.icon}</span>
          <h3>{item.title}</h3><p>{item.description}</p>
          <a href={item.link}>{item.action} ↗</a>
        </article></Reveal>)}
      </div>
    </section>
  );
}
