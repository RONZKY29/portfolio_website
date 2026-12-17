"use client";

import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

/* ---------- custom gradient icons ---------- */

function IconFrame({ id, glow, children }: { id: string; glow: string; children: React.ReactNode }) {
  return (
    <div
      className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10"
      style={{ background: `linear-gradient(145deg, rgba(${glow},0.18), rgba(${glow},0.04))`, boxShadow: `0 0 24px rgba(${glow},0.25), inset 0 1px 0 rgba(255,255,255,0.08)` }}
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor={`rgb(${glow})`} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {children}
      </svg>
    </div>
  );
}

const PipelineIcon = () => (
  <IconFrame id="g1" glow="99, 102, 241">
    <path d="M3 5h4l3 7h4l3 7h4" stroke="url(#g1)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="3.5" cy="5" r="2" fill="url(#g1)" />
    <circle cx="12" cy="12" r="2" fill="url(#g1)" />
    <circle cx="20.5" cy="19" r="2" fill="url(#g1)" />
  </IconFrame>
);

const ChipIcon = () => (
  <IconFrame id="g2" glow="34, 211, 238">
    <rect x="6" y="6" width="12" height="12" rx="2.5" stroke="url(#g2)" strokeWidth="1.8" />
    <rect x="10" y="10" width="4" height="4" rx="1" fill="url(#g2)" />
    <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" stroke="url(#g2)" strokeWidth="1.8" strokeLinecap="round" />
  </IconFrame>
);

const ReportIcon = () => (
  <IconFrame id="g3" glow="52, 211, 153">
    <path d="M4 20V10M10 20V4M16 20v-8M21 20H3" stroke="url(#g3)" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M4 7l5-3 6 4 5-3" stroke="url(#g3)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
  </IconFrame>
);

/* ---------- data ---------- */

const systems = [
  {
    icon: <PipelineIcon />,
    glow: "99, 102, 241",
    title: "Amazon SP-API Data Pipeline",
    tagline: "The nervous system",
    description:
      "A production data pipeline speaking directly to Amazon's Selling Partner API — raw HTTP, zero wrapper libraries. Every morning it wakes itself on GitHub Actions, pulls sales, traffic and FBA inventory for a growing roster of brands, reconciles the lag windows Amazon doesn't tell you about, and lands clean datasets in Google Sheets before anyone's first coffee.",
    chips: ["Runs itself daily", "Multi-brand registry", "Throttle-aware retries"],
    stack: ["Python", "SP-API", "GitHub Actions", "Google Sheets"],
  },
  {
    icon: <ChipIcon />,
    glow: "34, 211, 238",
    title: "MCP Analytics Server",
    tagline: "Data you can talk to",
    description:
      "A Model Context Protocol server that turns live marketplace data into tools an AI assistant can call mid-conversation. Ask \"how did the brand do last week?\" in plain English and the answer comes back from real API data — smart-cached so repeat questions are instant and rate limits stay untouched.",
    chips: ["Chat-queryable", "6h smart cache", "Zero-dashboard analytics"],
    stack: ["Python", "MCP", "AI Tooling", "Caching"],
  },
  {
    icon: <ReportIcon />,
    glow: "52, 211, 153",
    title: "Automated Weekly Brand Reports",
    tagline: "Reports that write themselves",
    description:
      "A reporting engine that assembles the weekly story of a brand without a human touching a spreadsheet: headline metrics with week-over-week deltas, daily performance tables, per-ASIN breakdowns, and stockout cross-references that flag when a sales dip is really an inventory problem.",
    chips: ["Self-assembling", "WoW deltas", "Stockout detection"],
    stack: ["Automation", "Reporting", "Data Analysis"],
  },
];

const demos = [
  {
    emoji: "🛒",
    field: "E-commerce",
    glow: "74, 157, 90",
    title: "Basecamp Outfitters",
    description: "Live storefront where stock drains as 'customers' shop and purchase orders fire themselves.",
    href: "https://ronzky29.github.io/basecamp-outfitters/",
  },
  {
    emoji: "🏡",
    field: "Real estate",
    glow: "212, 175, 95",
    title: "Keystone Realty",
    description: "A living market — listings reprice, new homes hit the MLS feed, leads get scored and routed.",
    href: "https://ronzky29.github.io/keystone-realty/",
  },
  {
    emoji: "🩺",
    field: "Healthcare",
    glow: "14, 140, 127",
    title: "Northside Clinic",
    description: "Real scheduler with slots that fill, plus a front desk running check-ins and reminders solo.",
    href: "https://ronzky29.github.io/northside-clinic/",
  },
  {
    emoji: "💠",
    field: "Web3",
    glow: "34, 211, 238",
    title: "Ledgerline Treasury",
    description: "3D node mesh, live prices, alerts that fire, and an auto-rebalancer guarding allocations.",
    href: "https://ronzky29.github.io/ledgerline-treasury/",
  },
  {
    emoji: "💛",
    field: "Non-profit",
    glow: "232, 96, 60",
    title: "Brighter Blocks Foundation",
    description: "Donations streaming in live — receipts, donor wall and milestone alerts all automated.",
    href: "https://ronzky29.github.io/brighter-blocks/",
  },
];

/* ---------- section ---------- */

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-gray-500">03. Projects</h2>
        <h3 className="mb-3 text-4xl font-bold text-white md:text-5xl">
          Production <span className="serif-accent text-accent-light">systems</span>
        </h3>
        <p className="mb-12 max-w-2xl text-gray-400">
          Running in production for Flagship Growth, an Amazon agency — moving real
          marketplace data for real brands, every single day.
        </p>
      </Reveal>

      <div className="grid gap-7 lg:grid-cols-3">
        {systems.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12}>
            <TiltCard glow={s.glow} className="h-full">
              <div className="flex h-full flex-col p-7">
                {s.icon}
                <p
                  className="mb-1 font-mono text-[11px] uppercase tracking-[0.25em]"
                  style={{ color: `rgb(${s.glow})` }}
                >
                  {s.tagline}
                </p>
                <h4 className="mb-3 text-xl font-semibold text-white">{s.title}</h4>
                <p className="mb-5 flex-1 text-[13.5px] leading-relaxed text-gray-400">
                  {s.description}
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {s.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border px-3 py-1 text-[11px] font-medium text-gray-300"
                      style={{ borderColor: `rgba(${s.glow},0.35)`, background: `rgba(${s.glow},0.08)` }}
                    >
                      ⚡ {c}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-white/5 pt-4">
                  {s.stack.map((t) => (
                    <span key={t} className="font-mono text-[11px] text-gray-500">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Industry demos */}
      <Reveal>
        <h3 className="mb-3 mt-28 text-3xl font-bold text-white md:text-4xl">
          The <span className="serif-accent text-accent-light">playground</span> — one live build per industry
        </h3>
        <p className="mb-12 max-w-2xl text-gray-400">
          Five standalone websites I designed and built to show what automation looks like in
          your field. Each one is alive: real 3D, real interactions, and automation running
          on its own while you watch.
        </p>
      </Reveal>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((demo, i) => (
          <Reveal key={demo.href} delay={i * 0.08}>
            <a href={demo.href} target="_blank" rel="noopener noreferrer" className="block h-full">
              <TiltCard glow={demo.glow} className="h-full">
                <div className="flex h-full flex-col p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-2xl"
                      style={{
                        background: `linear-gradient(145deg, rgba(${demo.glow},0.2), rgba(${demo.glow},0.04))`,
                        boxShadow: `0 0 20px rgba(${demo.glow},0.3)`,
                      }}
                    >
                      {demo.emoji}
                    </span>
                    <span
                      className="rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider"
                      style={{
                        borderColor: `rgba(${demo.glow},0.4)`,
                        color: `rgb(${demo.glow})`,
                        background: `rgba(${demo.glow},0.07)`,
                      }}
                    >
                      {demo.field}
                    </span>
                  </div>
                  <h4 className="mb-2 text-lg font-semibold text-white">{demo.title}</h4>
                  <p className="flex-1 text-[13.5px] leading-relaxed text-gray-400">{demo.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs" style={{ color: `rgb(${demo.glow})` }}>
                    Enter live site
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </TiltCard>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
