# AGENTS.md — the automation hub architecture

How the portfolio's live automation layer is built, what is real, and what is
deliberately synthetic. Companion to `PROGRESS.md`.

## Topology

```
GitHub Pages fronts                     Vercel (this repo)
┌────────────┐  fetch/CORS   ┌──────────────────────────────────┐
│ Brandboard ├──────────────►│  /api/pipeline   /api/events     │
│ FlowOps    ├──────────────►│  /api/leads      /api/datadesk   │
│ DataDesk   ├──────────────►│  /api/reportforge                │
│ ReportForge├──────────────►│  /api/ops/run · runs · approve   │
└────────────┘               │  /api/cron/daily  (Vercel Cron)  │
                             │        lib/agents.ts  ◄─ engine  │
         /opspilot (UI) ────►│        lib/world.ts   ◄─ dataset │
                             │        lib/db.ts      ◄─ storage │
                             └──────────────────────────────────┘
                                   │                    │
                             Anthropic API        Postgres (Neon)
                             (ANTHROPIC_API_KEY)  (DATABASE_URL, optional)
```

## What is real vs synthetic (the honesty contract)

- **Synthetic**: the business itself. WalkWell Footcare is fictional; its
  120-day daily dataset is generated deterministically in `lib/world.ts`.
  Every app and tool reads this ONE world, so every number agrees everywhere.
- **Real**: everything that executes. Tool calls genuinely run and return the
  computed data. In live-model mode the model genuinely plans and calls tools
  (Anthropic Messages API, tool use loop, max 6 steps). The cron genuinely
  fires daily and writes run records. Approvals genuinely gate. Reports are
  genuinely archived and downloadable. Nothing shown is a faked execution.
- **Modes are labeled, always**: `live-model` vs `tool-sandbox` on every run;
  `durable` vs `ephemeral` on every API response and in the OpsPilot header.
  Outreach drafts are stored for approval and are NEVER sent anywhere.

## The agent engine (`lib/agents.ts`)

- Tool registry with JSON-schema inputs: `query_sales`, `query_ads`,
  `query_inventory`, `list_prospects`, `draft_outreach`, `save_memory`,
  `save_report`. Every tool executes server-side against `lib/world.ts`
  or the store.
- Agents: Data Analyst, Report Agent, CRM Outreach Agent (approval-gated),
  Executive Assistant, QA Reviewer (adversarially recomputes the Analyst's
  numbers). Each has a mission, a tool allowlist, and a sandbox plan.
- Live loop: Messages API with `tools`, iterating on `stop_reason ===
  "tool_use"`; every tool call and model thought is appended to the run's
  `steps` as it happens; tokens tracked per run and against the daily budget.
- Memory: `save_memory` persists facts per agent; recalled into the system
  prompt of later runs.
- Errors: API failures mark the run `error` with the detail in steps; the
  loop is capped (6 steps, 1200 tokens/step).

## Guardrails for a public demo

- Per-IP daily rate limits per surface (ops 12, datadesk 25, report 10…).
- Global daily token budget (`HUB_DAILY_TOKENS`, default 300k) — spent budget
  returns 429 with a plain explanation; sandbox mode keeps working.
- `DEMO_DISABLED=1` kill switch. `CRON_SECRET` honored when set.
- The key lives only in Vercel env vars; the client never sees it.

## Owner setup (one time)

1. ONE model key, any of these (priority order), in Vercel → Settings →
   Environment Variables:
   - `ANTHROPIC_API_KEY` — paid, best quality (default model `claude-haiku-5-5`)
   - `GROQ_API_KEY` — FREE tier (console.groq.com), default `llama-3.3-70b-versatile`
   - `GEMINI_API_KEY` — FREE tier (aistudio.google.com), default `gemini-2.0-flash`
   - `LLM_API_KEY` + `LLM_BASE_URL` — any other OpenAI-compatible host
   `HUB_MODEL` overrides the model id. The active provider's name is shown
   on every run (`live-groq`, `live-anthropic`, …) — modes are never anonymous.
2. `CRON_SECRET` (any random string) — arms the daily scheduled pipeline
   (it fails closed without one).
3. Optional but recommended: Vercel → Storage → create a Neon Postgres and
   connect it to the project (injects `DATABASE_URL`) → durable runs,
   memory, reports, events, pipeline history.
4. Redeploy. The OpsPilot badges flip green.

## Dependencies

- `pg` (Postgres client). No AI SDK — providers are called with fetch through
  `lib/llm.ts` (Anthropic native tool_use + an OpenAI-compatible adapter for
  Groq/Gemini/custom, proven against a mock server end-to-end).
- Next.js 14 app router; API routes are `runtime="nodejs"`,
  `maxDuration` 30–60s.
