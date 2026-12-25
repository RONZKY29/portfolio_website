# Portfolio — progress record

Living log per the build spec. Newest first.

## 2026-12-25 — Automation Lab, AI assistant, health monitoring, full career

- Automation Lab section (#lab): run a REAL agent automation inline with
  streaming execution events + downloadable deliverable; cross-app event bus;
  scheduled-pipeline history (kind-aware rendering); live project health board.
- AI portfolio assistant: floating widget grounded ONLY on lib/profile.ts
  (curated verified facts); live-provider mode with honest badge, deterministic
  FAQ fallback, "not in my notes" refusals; visitor questions are NEVER logged.
- Health monitoring: lib/health.ts checks all 7 deployments + GitHub metadata;
  /api/health (10-min cache) + daily cron snapshot; failures = broken-link
  detection, surfaced as events.
- Inquiries now persist with rules-based auto-categorization on every path,
  rate-limited BEFORE any write; modal copy discloses storage.
- Full verified career on the timeline, resume PDF (still one page) and
  assistant KB: 7 roles, 2021–2026 (adds Helios Consulting, Northwind Group,
  TTEC Digital).
- 16 adversarial-review fixes: assistant/DataDesk event privacy, Lab foreign-run
  guard, honest cron checks (no hardcoded passes), ingest-before-Monday-agent,
  env-derived health origin, live regions + Escape + reduced-motion in new UI,
  KB internal consistency, kind-aware pipeline rows.
- Loader 1.8s, theme wipe 0.5s. Screenshot auto-refresh stays a local pipeline
  (not feasible on serverless) — documented limitation.

## 2026-12-25 — Automation hub + OpsPilot AI (real agents)

- Central hub inside this Vercel app: shared deterministic world
  (lib/world.ts), storage layer with Postgres-or-labeled-ephemeral fallback
  (lib/db.ts), rate limits + daily token budget (lib/api.ts).
- Real agent engine (lib/agents.ts): 5 agents, 7 genuinely-executing tools,
  live Anthropic tool-use loop when ANTHROPIC_API_KEY exists, labeled
  tool-sandbox otherwise; persistent memory; approval gates; downloadable
  deliverables; per-run step/token records.
- OpsPilot AI command center at /opspilot — replaces Basecamp as the featured
  05 case study (Basecamp repo + site stay live as an archived demo).
- Vercel Cron (07:00 UTC daily): real ingest + reconciliation checks into
  pipeline_runs; Monday weekly-report agent run.
- Demo fronts wired to the hub with graceful fallback + honest mode badges:
  DataDesk live model-based tool selection (+hub cache), ReportForge live AI
  narrative + server archive, FlowOps lead sync to shared layer, Brandboard
  real pipeline execution history panel.
- Brandboard fixes: month-goal NaN guard (empty month-to-date), date-aware
  recommendation peaks (no more Black Friday in December).
- See AGENTS.md for architecture + the honesty contract.
- Multi-provider adapter (lib/llm.ts): live mode now runs on ANY of
  ANTHROPIC_API_KEY (paid) / GROQ_API_KEY (free) / GEMINI_API_KEY (free) /
  LLM_API_KEY+LLM_BASE_URL — provider named on every run; OpenAI-compatible
  path proven end-to-end against a mock server (tool calls parsed, tools
  executed, results fed back, final grounded).
- Owner setup pending: ONE model key (Groq free tier is enough), CRON_SECRET,
  and optional Neon DATABASE_URL in Vercel, then redeploy.

## 2026-12-25 — Phase 3 premium pass + fully-functional demos

**Portfolio (this repo)**
- SystemFlow is now the signature animated data-flow: measured SVG edges,
  traveling packets (SMIL, negative begins so none stack at origin), tablist
  semantics, logo chips. Edge geometry uses offsetLeft/Top so entrance
  transforms can't skew it (verified aligned at t=1.2s).
- Real brand logos (simple-icons paths, local module) in TechEco with glow
  hovers — light-theme contrast handled via color-mix; dark keeps raw brand hex.
- Hero: cursor-tilt + glare + scanlines + holographic plinth under the
  portrait; cinematic masked name reveal (em-based descender allowance);
  role titles on their own line in a grid stack (no wrap/clip/gap);
  rAF-throttled depth parallax; reduced-motion honored app-wide via
  MotionConfig + useReducedMotion in cyclers.
- Screenshot treatment: lighter overlays, no duplicate title, stacked
  no-flash carousel, higher-quality lightbox, captions verified against
  real captures (brandboard tabs, ReportForge finished report, DataDesk
  mid-answer). Backbone views fully fictionalized (no client figures).
- Career timeline rail (tablist), numbering fixed (05 System → 06 Highlights
  → 07 About → 08 Credentials), System in nav (full row now lg+ to avoid
  768px overflow), serif R. monogram.
- 23 adversarial-verify findings fixed, including Tailwind /12 /8 /4 alpha
  classes that silently didn't compile, FlipBadge keyboard access, lightbox
  Escape routing, star/scanline reduced-motion, contrast bumps.

**Demo apps (all five, each pushed to its own repo)**
- DataDesk: real deterministic answer engine (one 120-day dataset all tools
  read), range parsing, per-product/compare/ads/inventory/help intents,
  6h-TTL cache with persisted session stats, honest fallback, reset.
- ReportForge: delivery buttons now work (mailto, Slack clipboard, download),
  per-week report archive restored on reload, normalized product shares,
  persisted Monday-7AM schedule toggle with next-run countdown.
- FlowOps: lifetime ROI persists, closed leads restore, pipeline cards
  clickable (manual advance/win), pause/resume simulation, log export.
- Basecamp: order history modal + downloadable receipts, PO-en-route badges,
  pause/resume shoppers, demo reset.
- Brandboard: Explore chips swap the expansion pitch, CTA links to contact,
  Sync-now restates the 2 preliminary days, products CSV export, View-as
  role persists.
- All five passed a scripted puppeteer click-through (zero page errors).

## 2026-12-25 — Resend backend + LinkedIn (follow-up release)

- Contact form now submits to `/app/api/contact/route.ts`: validation, honeypot,
  per-instance rate limit (5/hr/IP), Resend REST delivery with reply-to.
  States: sending / sent (success panel) / error (+ direct-email fallback).
  Without `RESEND_API_KEY` the route returns 503 and the client falls back to a
  pre-filled mailto — no fake success ever. **Pending: Ron adds RESEND_API_KEY
  in Vercel → Settings → Environment Variables, then redeploy.**
- Email field added (required, validated); budget pills included in delivery.
- LinkedIn (linkedin.com/in/ronricmanguiat) added to hero socials, contact
  footer, and the resume PDF contact line.
- Resume regenerated: education line removed per Ron (decided: no education
  background on resume; About header now "Engineering & Career Highlights").
- Milestones gallery: **dropped per Ron** — projects are the highlight.
- Certifications: Ron to earn real ones (list provided in chat); nothing
  fabricated; Credentials stays verified-project-work meanwhile.

## 2026-12-25 — GPT audit pass (this release)

**Fixed (critical)**
- Broken heading reveals: `TextReveal` rewritten — one IntersectionObserver per heading
  (was per-word framer `whileInView`, which left words at `opacity: 0` in production),
  CSS transitions, mount-time in-view check, reduced-motion/no-IO fallbacks, 6s safety.
- Loader middle initial corrected to **Ronric D. Manguiat**.
- Modal scroll locks actually work now: Lenis preventDefaults wheel events, so
  `overflow: hidden` alone was a no-op — all dialog overlays now carry
  `data-lenis-prevent`; inner panels scroll natively (`overscroll-contain`).
- MatrixBg: visibilitychange handler could double the rAF loop (background-tab open);
  now cancels before restarting and never starts hidden.

**Added**
- Real screenshots: 18 captures of the five live demos (3 per case study) +
  3 sanitized architecture views for the production backbone → cards, modal
  carousel with image thumbnails, and click-to-enlarge fullscreen lightbox.
- Technology Ecosystem (#stack): filterable tool grid; each tool opens a dialog
  listing its verified builds.
- System Architecture (#architecture): 6-stage animated pipeline
  (Sources → APIs → Processing → Storage → AI → Delivery), expandable stages
  with tech + linked live builds.
- Resume: `public/Ronric-Manguiat-Resume.pdf` generated from the site's verified
  career data; wired to the About button and a hero `Resume ↓` link.
- Highlights: animated count-up tiles; claims tightened to verifiable facts
  (15+ brands automated · 09 public deployments · 06 platforms integrated · 24/7).
- Accessibility: shared `useModalA11y` (focus save/restore, Tab trap, Escape,
  scroll lock) on all three dialogs; aria-current nav; mobile nav disclosure menu;
  skip-to-content link; aria-live carousel; aria-hidden decorative glyphs;
  loader focus trap + `role="status"`; accordion aria-controls.
- Contact dialog: budget range pills, labeled/required fields, disabled send until
  valid, honest "opens your email app" note (no fake submission success).
- SEO: Open Graph + Twitter metadata with `og.png`, canonical, `icon.svg` favicon,
  `robots.txt`, `sitemap.xml`.

**Known gaps / needs Ron**
- LinkedIn URL (hero/footer link withheld until provided).
- Milestones gallery (#9): waiting on authorized photos — not built.
- Real certifications for Credentials (#10): section currently shows verified
  project work only; no certificates invented.
- Contact backend (#11): form composes a mailto by design; a real
  endpoint (e.g. Vercel route + Resend) needs an API key decision.
- Education line on resume shows the degree only (no institution/year yet).

**Earlier (Dec 2026)**
- Editorial replica of the reference video: loader, floating pill nav, serif hero
  with role cycler, tile-disassembly portrait, case-study modals, expertise
  accordion, credentials filters, draggable trust notes, starfield contact,
  circular theme wipe (View Transitions), brightness-ramp entrances, beam divider,
  accordion sweep, floating ticket. Dark/light themes, Lenis smooth scroll.

## 2026-12-25 — Commercial layer, scroll choreography, 20-finding hardening
The "museum, not a store" verdict answered end to end, plus Ron's ask for slide-to-slide motion.
- **Perf floor**: ron.png (1.8MB) → ron.jpg (71KB); 15MB of unused mp4s cut; three.js, gsap gone
  (SmoothScroll rewritten on a bare rAF + lenis); Google Fonts @import → next/font self-hosting;
  Mission/ParticlePortrait/TechMarquee deleted.
- **Hero sells outcomes**: rotating job titles replaced by three outcome lines; primary CTA
  "Get a free automation audit" opens the inquiry modal pre-typed via an open-inquiry event;
  secondary "Watch it run →" jumps to the Lab.
- **Offer section (10 / Working together)**: Audit (featured) / Pilot / Partner, 3-step process,
  risk-reversal strip, 6-question FAQ. No invented prices — fixed quotes within two business days.
- **Proof translation**: every case card leads with a buyer hook; backbone study first and labeled
  "In production · client work" (login-gated copy made explicit); "View source ↗" on demo modals;
  closing CTA per modal pre-selects the matching inquiry type.
- **Honest trust**: Trusted reframed to first-person verifiable facts (Jun–Oct 2026 engagement);
  stats tiles now link to their evidence; "24/7" slogan replaced by "07 agents & jobs on schedule".
- **Scroll choreography** (Ron: "every slide lacks transition"): Slide handoff wrapper
  (sections breathe in/out both directions), SectionThread pipeline connectors drawing between
  slides, SectionRail chapter indicator (ghost number crossfade + dot track, xl+). All
  observer-driven, reduced-motion safe.
- **Verify pass (17 + portal)**: refcounted modal scroll-lock (modal→modal handoff), overlays
  portaled to body (fixed-inside-transform bug, proven by test before/after), MatrixBg canvas font
  from next/font var, real ron.jpg dims, Trusted replica wording no longer mislabels OpsPilot/Lab,
  Offer FAQ retainer consistency, truthful relay caption, CountUp sr-only values, honesty-copy
  contrast to AA, tool-sandbox → "demo plan" display label, KB metric drift, pre-approval draft
  tense, JSON-LD Person/WebSite.

## 2026-12-25 — premium interaction wave (Ron's GPT brief, curated) + 17-finding fix pass
- **Tech constellation** (lg+): the stack grid becomes a live network — 12 nodes clustered by
  category, 34 edges computed from which tools actually ship together per build; hover/focus
  traces connections with animated dashes, category filters dim instead of remove (counter
  wording adapts), grid remains below lg. Keyboard: filtered nodes leave tab order.
- **Nav**: active pill slides between sections (layoutId spring), bold-width reserved so links
  never jitter; "Start a project" is magnetic. **Hero**: controlled scroll parallax (copy -44px,
  portrait +64px), tilt now respects reduced motion. **Lab**: run button ping + live step accent
  while executing; log keyboard-scrollable. **Offer/Projects**: hover lift hierarchy, slow
  ken-burns previews. hoverOnlyWhenSupported kills sticky tap-hover site-wide.
- **Loader rework** (Ron: 4s minimum, words were unreadable): true 4s gated on elapsed time
  (was ending at 3.57s via rounding), ease-in-out count, one word per second with fast fades
  (readable), scroll locked under the curtain, SR gets one static announcement instead of
  4s of churn. Fixed a **permanent Tab trap** (listener survived the overlay; now guarded +
  removed on finish). Entrance choreography (nav drop, headline reveals, portrait rise) now
  gates on a loader-done signal so first-time visitors actually SEE it — it used to finish
  behind the curtain. Already-live from earlier: SystemFlow data particles, circular theme wipe.

## 2026-12-25 — Beat-Flagship wave: conversion core, engine rooms, verifiability (15 verify findings fixed)
Three-lens panel (CEO buyer, designer, CRO) compared the live site against flagshipgrowth.com.
Verdict: they win on borrowed trust; we win on verifiable execution — if the proof lands fast
and never looks dead. Built:
- **Offer ladder, coherent**: the Automation Audit is FREE (written, 2 business days, no call);
  Pilot starts with the paid deep-dive; Partner monthly. Same words in hero, cards, FAQ, modal
  and assistant KB. Reply promise: one business day, everywhere.
- **Never-dead proof**: lib/seed.json holds four GENUINE runs recorded on the live hub + the
  health snapshot; the Lab replays them labeled "recorded earlier on this hub" when the store
  is cold (it always is without Neon — per-instance memory), swaps to live on action. Seeded
  health rows get a "last full pass" label.
- **Conversion mechanics**: hero proof strip + reply promise, post-run CTA bridge in the Lab,
  nav/Skills CTAs open the inquiry modal from anywhere (portaled), stat-led case cards
  (5→1, <50s, ~8s, 0 SQL, 05) — every number demo-measured; FlowOps sim tightened to 20–50s
  and ReportForge copy aligned to ~8s IN THE DEMOS so claims and demos agree.
- **Design authority**: engine-room token override — Lab + SystemFlow render as full-bleed dark
  consoles in BOTH themes; Icon.tsx (15 stroke icons) replaces every OS emoji; bigger hero type.
- **Verifiability rail**: RepoProof pulls live last-push dates from the GitHub API; field notes
  (3 real operational lessons) in Trusted; "Why no client logos?" owned in FAQ + assistant.
- Verify pass: 12 honesty/a11y + 3 runtime findings fixed (KB sold the retired paid audit;
  24h vs business-day promise clash; fabricated brandboard roles; confetti fired on open;
  stuck success modal; highlighter leak into dark bands; 6 contrast failures to AA).
