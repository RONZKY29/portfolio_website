"use client";

import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

/* ---------- custom gradient icons ---------- */

function IconFrame({ id, glow, children }: { id: string; glow: string; children: React.ReactNode }) {
  return (
    <div
      className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-paper2"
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

const CrmIcon = () => (
  <IconFrame id="g4" glow="230, 73, 194">
    <circle cx="12" cy="7" r="3" stroke="url(#g4)" strokeWidth="1.8" />
    <path d="M5 20c.8-3.2 3.6-5 7-5s6.2 1.8 7 5" stroke="url(#g4)" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M19 4l1 1 2-2.5M2.5 5.5 4 7l2-2.5" stroke="url(#g4)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </IconFrame>
);

const SparkIcon = () => (
  <IconFrame id="g5" glow="240, 160, 94">
    <path d="M12 2l2.2 6.2L21 10l-6.8 1.8L12 18l-2.2-6.2L3 10l6.8-1.8L12 2z" stroke="url(#g5)" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M19 15l.9 2.5L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.5L19 15z" fill="url(#g5)" opacity="0.85" />
  </IconFrame>
);

/* ---------- data ---------- */

const systems = [
  {
    icon: <PipelineIcon />,
    glow: "99, 102, 241",
    title: "E-commerce API Pipelines",
    tagline: "Your store, on autopilot",
    description:
      "Direct integrations with marketplace and storefront APIs — Amazon SP-API, Shopify, Walmart — built raw, with zero wrapper libraries. Sales, traffic, inventory and refunds pull themselves on a schedule, reconcile the reporting lags platforms don't warn you about, and land as clean datasets your team can actually use. Stockout prediction and reorder alerts come standard.",
    chips: ["Scheduled self-running pulls", "Stockout prediction", "Throttle-aware retries"],
    stack: ["Amazon SP-API", "Shopify", "GitHub Actions", "Python"],
  },
  {
    icon: <CrmIcon />,
    glow: "230, 73, 194",
    title: "CRM Automations",
    tagline: "No lead left behind",
    description:
      "End-to-end CRM wiring across HubSpot, Salesforce, GoHighLevel and ClickUp: new leads scored and routed to the right owner in seconds, follow-up sequences that fire themselves, pipelines that update from real activity instead of memory, and win-back campaigns for contacts going cold — so the CRM works the team, not the other way around.",
    chips: ["Lead scoring & routing", "Auto follow-up sequences", "Cross-tool sync"],
    stack: ["HubSpot", "Salesforce", "GoHighLevel", "Zapier/Make"],
  },
  {
    icon: <ChipIcon />,
    glow: "34, 211, 238",
    title: "MCP Server Creation",
    tagline: "Data you can talk to",
    description:
      "Custom Model Context Protocol servers that turn your business data into tools an AI assistant can call mid-conversation. Ask \"how did we do last week?\" in plain English and the answer comes back from your live systems — smart-cached so repeat questions are instant and API rate limits stay untouched. Your data becomes a colleague you can question.",
    chips: ["Chat-queryable data", "Smart caching", "Any API as a tool"],
    stack: ["MCP", "Python", "Claude / LLM apps", "AI Tooling"],
  },
  {
    icon: <ReportIcon />,
    glow: "52, 211, 153",
    title: "Automated Reporting Engines",
    tagline: "Reports that write themselves",
    description:
      "Reporting systems that assemble the weekly story of a business without anyone touching a spreadsheet: headline metrics with week-over-week deltas, breakdowns per product or channel, and cross-references that flag when a sales dip is really an inventory problem — generated, formatted and delivered to inboxes or Slack on schedule.",
    chips: ["Self-assembling", "WoW deltas", "Scheduled delivery"],
    stack: ["Automation", "Google Sheets", "Slack/Email", "Data Analysis"],
  },
  {
    icon: <SparkIcon />,
    glow: "240, 160, 94",
    title: "…and whatever eats your hours",
    tagline: "Custom automation",
    description:
      "Web3 feeds, property/MLS syncs, donor platforms, booking systems, internal tools — if your team does it manually twice, I build the system that does it the third time. The five live demos below are exactly this: each one a working build of what automation looks like in a different industry.",
    chips: ["API-first", "Any industry", "Built to run unattended"],
    stack: ["REST & GraphQL", "Web3 RPCs", "Google Apps Script", "Node.js"],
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
    emoji: "📊",
    field: "Agency analytics",
    glow: "214, 255, 63",
    title: "Brandboard",
    description: "Amazon brand dashboard: Today strip, KPI tiles, forecast pace and severity-ranked recommendations — real freshness rules on simulated data.",
    href: "https://ronzky29.github.io/brandboard/",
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
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-muted">03. Projects</h2>
        <h3 className="mb-3 text-4xl font-bold text-navy md:text-5xl">
          What I <span className="serif-accent text-accent-light">build</span>
        </h3>
        <p className="mb-12 max-w-2xl text-muted">
          Systems that run businesses while nobody is watching — every one of them
          demonstrated live in the playground below.
        </p>
      </Reveal>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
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
                <h4 className="mb-3 text-xl font-semibold text-navy">{s.title}</h4>
                <p className="mb-5 flex-1 text-[13.5px] leading-relaxed text-muted">
                  {s.description}
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {s.chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border px-3 py-1 text-[11px] font-medium text-ink"
                      style={{ borderColor: `rgba(${s.glow},0.35)`, background: `rgba(${s.glow},0.08)` }}
                    >
                      ⚡ {c}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-paper2 pt-4">
                  {s.stack.map((t) => (
                    <span key={t} className="font-mono text-[11px] text-muted">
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
        <h3 className="mb-3 mt-28 text-3xl font-bold text-navy md:text-4xl">
          The <span className="serif-accent text-accent-light">playground</span> — one live build per industry
        </h3>
        <p className="mb-12 max-w-2xl text-muted">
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
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-paper2 text-2xl"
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
                  <h4 className="mb-2 text-lg font-semibold text-navy">{demo.title}</h4>
                  <p className="flex-1 text-[13.5px] leading-relaxed text-muted">{demo.description}</p>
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
