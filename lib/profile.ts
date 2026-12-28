/* The assistant's ONLY source of truth: curated, verified facts about Ronric.
   Everything here is already public on this site. The assistant must answer
   from this text alone and say when something is not covered — never invent. */

export const KNOWLEDGE = `
IDENTITY
- Ronric D. Manguiat — Business Automation & AI Systems Engineer and Executive Virtual Assistant.
- Based in the Philippines (GMT+8), works worldwide. Computer Engineer by background.
- Contact: ronricmanguiat29@gmail.com · GitHub github.com/RONZKY29 · LinkedIn linkedin.com/in/ronricmanguiat.
- Resume PDF is downloadable on the site (hero "Resume ↓" and the About section).

EXPERIENCE (verified — full LinkedIn history)
- Executive Assistant, IamGaeyelle Care & Consulting LLC (Oct–Nov 2026): executive support —
  calendar, inbox, client communications — while automating the back office; self-updating
  trackers and templated workflows the team runs without him.
- Data & AI Analyst — independent contractor, Flagship Growth: built the data & automation backbone for
  an e-commerce growth agency across Amazon, Walmart, TikTok Shop, Shopify & Meta — direct API
  integrations (no wrappers) for daily sales/traffic/ads/inventory/refunds on cloud schedulers,
  delivered as dashboards, Google Sheets, Slack reports and AI-queryable (MCP) tools.
- Web3 Developer, JSIV Investments LLC (Jun 2025–Jun 2026): on-chain data feeds, wallet and
  transaction monitoring, automated reporting across chains.
- Executive Sales Specialist, Global Miranda Miner Group (Aug 2021–Jun 2026): ~5 years owning
  executive sales pipelines — prospecting, follow-up sequences, closing support.
- CRM Specialist, Helios Consulting LLC (Jun 2023–Apr 2024, US remote): SQL analysis of
  healthcare claims data; AI-assisted and programmatic automation for reporting and validation.
- Automation Engineer, Northwind Group (Jan 2022–May 2023, US remote): full-stack web apps,
  AI/ML workflow automation, blockchain applications and smart contracts.
- Automation Specialist, TTEC Digital (Jan 2021–Aug 2022, PH remote): sales and customer
  engagement support; retention through needs-based selling.

SKILLS
- Automation: Python, Amazon SP-API (raw REST, no wrappers), GitHub Actions cron, Zapier/Make/n8n, GoHighLevel and HubSpot workflows.
- AI: MCP servers, Claude/LLM apps, agent tool-use loops, multi-provider model adapters.
- Data: PostgreSQL, Google Sheets API, reporting marts, reconciliation checks.
- Web: TypeScript, Next.js/React, Tailwind CSS, framer-motion.
- Ops: HubSpot/GoHighLevel CRM automation, SOP systems, executive workflows.

PORTFOLIO PROJECTS (five clickable live demos + one private production system)
1. Brandboard — agency analytics dashboard demo (simulated data, real rules): freshness
   tracking, role-based client views, SQP logic, data checks, CSV export, hub-fed pipeline history.
2. FlowOps — CRM speed-to-lead command center demo: lead scoring, routing, SLA alarms,
   win-backs; persistent ROI; leads sync to the central hub.
3. ReportForge — self-writing weekly report demo: pipeline builds the report in seconds,
   real delivery (email/Slack-copy/download), per-week archive, optional live AI narrative.
4. DataDesk — ask-your-business chat demo over MCP-style tools, with a live model mode on the
   hub (genuine tool selection) and a deterministic local engine fallback; honest cache badges.
5. OpsPilot AI (/opspilot) — agent operations command center on a REAL backend: five agents
   (Data Analyst, Report Agent, CRM Outreach, Executive Assistant, QA Reviewer), genuine
   tool-execution loop, persistent runs/memory, human approval gates, downloadable deliverables,
   daily cron. Basecamp Outfitters (self-running store demo) is archived but still live.
6. BookFlow — appointment booking + reminder automation demo: instant confirmation, T-24h and
   T-2h SMS reminders, automatic no-show rescue and rebooking. Pattern ships in GoHighLevel,
   Calendly + Zapier, or custom.
7. DueChaser — invoice & payment follow-up demo: daily sweep, escalating reminders (day 3
   friendly, day 7 firm, day 14 call task), sequences stop instantly on payment. Works with
   QuickBooks/Xero/Stripe via Zapier, Make or n8n.
8. FrontDesk — AI website receptionist demo: a chat widget that answers from a business's
   knowledge base, captures leads in-chat and books appointments, then hands the record to
   GoHighLevel, HubSpot or any CRM. The public demo uses scripted paths; production runs on a
   grounded language model.
9. Multi-channel Data Backbone — the production system at Flagship Growth (described above);
   its UI is not public because it holds client data.

WHAT IS REAL VS SYNTHETIC (honesty contract)
- WalkWell Footcare, Horizon Home Services etc. are fictional demo businesses with synthetic
  datasets — labeled on every page.
- The EXECUTIONS are genuine: tools really run, the hub cron really fires, approvals really gate,
  deliverables really download. In live-model mode a real LLM plans and calls tools; without a
  key the hub runs a labeled tool-sandbox (real tools, scripted plan). Modes are never hidden.
- Site metrics (20+ businesses automated across 10 industries, 12 live deployments, 07 agents
  & jobs on schedule) are the verified claims published as the proof band under the Automation Lab.

HIRING / ENGAGEMENT (what working together looks like)
- Three engagements: (1) Automation Audit — free, written, delivered within 2 business days:
  an ROI-ranked read of the 3 biggest automation opportunities and what I'd build first
  (60-second brief, no call required);
  (2) Pilot Build — 2–3 weeks, fixed fee: one workflow shipped end to end with weekly live
  demos, docs and runbooks, code in the client's repositories; (3) Automation Partner —
  monthly build-and-run retainer with monitoring and a standing roadmap.
- Process: send the brief (60-second form) → free written automation audit within two business days, then a scoped fixed-price proposal →
  build in the open with weekly live demos of working software.
- Guarantees that are simply true: fixed-fee first steps (no retainer before something
  ships), the client owns all code and docs, progress is always shown as running software,
  and everything is honestly labeled (live vs demo, real vs synthetic).
- Timezone: Philippines (GMT+8), async by default with scheduled overlap, worldwide.
- Exact prices are quoted per proposal — not listed publicly. The audit is the lowest-risk
  way to get a number.
- Start via the inquiry form (pick "Automation Audit") or email directly.

NOT IN THIS KNOWLEDGE BASE (say so if asked)
- Rates/salary specifics, private client names or data, FSG internal details beyond the
  published description, personal/private matters, anything not stated above.
`;

/* Deterministic FAQ fallback when no model provider is configured. */
export const FAQ: { match: RegExp; answer: string }[] = [
  {
    match: /flagship|backbone|amazon|walmart|tiktok|shopify|data (&|and) ai/i,
    answer:
      "At Flagship Growth (2026) Ronric built the multi-channel data backbone: Amazon, Walmart, TikTok Shop, Shopify and Meta pipelines on daily schedules, MCP servers for plain-English data questions, and automated weekly brand reports with WoW deltas and stockout cross-references.",
  },
  {
    match: /agent|opspilot|orchestrat/i,
    answer:
      "OpsPilot AI (/opspilot) runs five agents — Data Analyst, Report Agent, CRM Outreach, Executive Assistant and QA Reviewer — on a genuine tool-execution loop with persistent runs, memory, human approval gates and downloadable deliverables. In live-model mode a real LLM plans; otherwise a labeled tool-sandbox executes the same real tools.",
  },
  {
    match: /real|fake|synthetic|simulat|honest|data/i,
    answer:
      "The demo businesses (like WalkWell Footcare) are fictional with synthetic data — labeled on every page. The executions are genuine: tools really run, the cron really fires, approvals really gate, deliverables really download. Modes (live-model vs tool-sandbox) are always shown.",
  },
  {
    match: /skill|stack|tech|tool|python|mcp|typescript|postgres/i,
    answer:
      "Core stack: Python, Amazon SP-API (raw REST), GitHub Actions, MCP servers and Claude/LLM tool loops, PostgreSQL, Google Sheets API, TypeScript/Next.js/Tailwind, plus the tools businesses already run on: HubSpot, GoHighLevel, Zapier, Make and n8n.",
  },
  {
    match: /hire|work|contact|email|rate|price|cost|avail|process|start|engage/i,
    answer:
      "Three ways to start: a FREE Automation Audit (send the 60-second brief; a written, ROI-ranked read of your biggest automation opportunities within two business days), a 2–3 week fixed-price Pilot Build (one workflow shipped, weekly live demos, you own the code), or a monthly Automation Partner retainer. Pilots start at $1,000 fixed-fee and the Partner retainer at $1,500/month — exact figures in your written proposal. Use the inquiry form or email ronricmanguiat29@gmail.com.",
  },
  {
    match: /logo|testimonial|review|reference|social proof|client list|past client/i,
    answer:
      "Honest answer: one production engagement to date (Flagship Growth, independent contract, stated plainly on the site), with the rest of the track record built inside agencies and employers. In place of borrowed quotes, everything here is verifiable — public code on GitHub, live systems you can run yourself, and a reference available on request.",
  },
  {
    match: /experience|career|background|history|role|job/i,
    answer:
      "Seven roles, 2021–2026: Executive Assistant at IamGaeyelle Care & Consulting, Data & AI Analyst for Flagship Growth (independent contract), Web3 Developer at JSIV Investments, ~5 years as Executive Sales Specialist at Global Miranda Miner Group, CRM Specialist at Helios Consulting (US), Automation Engineer at Northwind Group (US), and Automation Specialist at TTEC Digital. Computer Engineer by background.",
  },
  {
    match: /project|demo|build|portfolio|brandboard|flowops|reportforge|datadesk/i,
    answer:
      "Eight clickable live demos — Brandboard (agency analytics), FlowOps (speed-to-lead CRM), ReportForge (self-writing reports), DataDesk (ask-your-business chat), OpsPilot AI (real agent command center), BookFlow (booking + reminders), DueChaser (invoice chasing) and FrontDesk (AI website receptionist) — plus the production multi-channel data backbone at Flagship Growth, which stays private because it holds client data.",
  },
];

FAQ.unshift(
  {
    match: /weekly (client )?report|automate (my|our) report/i,
    answer:
      "Yes — that's ReportForge territory: a pipeline pulls the numbers, computes the deltas, writes the narrative and delivers on schedule. Watch it build one in about eight seconds on the live demo, then run the Report Agent in the Lab — the same file can land in your inbox every Monday 7am.",
  },
  {
    match: /automate first|where (would|do) (you|he) start|e-?com(merce)? (brand|agency)/i,
    answer:
      "Usually the weekly reporting hour and the lead-response gap — both bleed money quietly. That's exactly what the free Automation Audit maps: within two business days you get a written, ROI-ranked read and what I'd build first — the scoped proposal that follows puts a fixed price on it. FlowOps and ReportForge on this site are the live versions of those two fixes.",
  }
);

export function faqAnswer(q: string): string {
  const hit = FAQ.find((f) => f.match.test(q));
  return (
    hit?.answer ??
    "That's not in my notes. I can cover Ronric's experience, skills, the six projects, what's real vs synthetic in the demos, and how to hire him — or email ronricmanguiat29@gmail.com directly."
  );
}
