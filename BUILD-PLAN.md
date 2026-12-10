# MASTER BUILD PLAN — Ron Manguiat, Automation Engineer
*Cinematic portfolio website · v2 redesign*

---

## 1. Website Overview

A cinematic, futuristic single-page portfolio for **Ron Manguiat**, an automation
and data engineer who builds systems that make businesses run themselves.
The site itself is proof of craft: scroll-driven storytelling, AI-generated
cinematic video scenes featuring Ron, kinetic typography, and buttery-smooth motion.

- **Live URL:** https://portfolio-website-five-delta-67.vercel.app (Vercel, auto-deploy from GitHub `RONZKY29/portfolio_website`)
- **CTA:** email → ronricmanguiat29@gmail.com

## 2. Core Positioning

> **"I automate businesses so they can grow while they sleep."**

Ron isn't an "e-commerce guy" — he's an automation engineer who has shipped
systems across e-commerce, real estate, healthcare, web3, and both for-profit
and non-profit organizations. The common thread: raw data in, decisions and
hours-saved out.

One-liner for hero: **"I build automation that grows businesses."**
Sub: *Across e-commerce, real estate, healthcare, web3 and beyond — I turn
manual work into pipelines, and data into decisions.*

## 3. Brand Personality

- Calm confidence, engineer-not-influencer
- Cinematic and futuristic, never corporate or cheesy
- Precision: everything moves like a well-oiled pipeline

## 4. Visual Direction

- **Base:** near-black void (#060609), deep indigo surfaces
- **Accents:** electric indigo (#6366f1) → violet (#a78bfa) → cyan (#22d3ee) gradient
- **Light:** rim-lit subjects, holographic glows, subtle film grain overlay
- **Type:** huge display headlines (clamp 3rem–9rem), tight tracking; JetBrains Mono for labels/numbers

## 5. Higgsfield Asset Generation

Model: Seedance (image-to-video), 1080p, 8–12s clips, loop-friendly endings.
**Identity reference:** `Media/PROF-PIC.png` (Ron, professional headshot) used
for character consistency in all three scenes. Three separate scenes.

### Scene 1 — HERO ORBIT (hero background)
Ron stands confident in a black-void control room, surrounded by floating
holographic dashboards — sales charts, API request flows, CRM pipelines,
blockchain tickers. Slow 360° camera orbit. Indigo/violet rim lighting with a
hint of cyan. Cinematic, premium, calm confidence.

### Scene 2 — THE AUTOMATOR (pillars/story section)
Slow cinematic push-in on Ron at a dark desk at night. Multiple screens show
live code and data pipelines as streams of light flowing between industry
icons — a storefront, a house, a hospital cross, a blockchain node. The feeling
of a builder automating the world quietly.

### Scene 3 — THE IMPACT (final CTA section)
Ron walks toward camera down a dark corridor lined with glowing screens showing
businesses growing: charts climbing, order notifications firing, reports
assembling themselves. He stops in a relaxed hero pose. "Your business, on
autopilot" energy.

**Cost control:** quote credits with the Higgsfield tools and get Ron's OK
before generating. Store outputs in `public/assets/` as `scene1.mp4`,
`scene2.mp4`, `scene3.mp4` (H.264, muted, loop, playsinline).

## 6. Website Structure

1. **Hero** — Scene 1 video bg · kinetic headline "I build automation that grows businesses." · typewriter industries line (e-commerce → real estate → healthcare → web3 → non-profits) · CTA buttons
2. **Stats strip** — animated count-up numbers on scroll
3. **Mission** — huge kinetic typography statement
4. **Three Pillars** — cards: API Integrations & Pipelines · AI & MCP Tooling · Automated Reporting & CRM Ops
5. **Story** — Scene 2 video + narrative copy
6. **Tech arsenal** — marquee/grid: languages, CRMs, platforms
7. **Featured work** — 3 project cards (SP-API pipeline, MCP analytics server, weekly report automation)
8. **Final CTA** — Scene 3 video bg + "Let's automate your business" + email button
9. **Footer** — minimal, socials placeholder

## 7. Stats (invented, plausible — Ron can correct)

- **15+** businesses automated
- **6** industries served
- **10k+** hours of manual work eliminated
- **1M+** data points processed daily

## 8. Three Pillars (copy)

1. **API Integrations & Data Pipelines** — Direct, wrapper-free integrations:
   Amazon SP-API, marketplaces, MLS/property feeds, EHR/health data, web3 RPCs.
   Data lands clean, on schedule, every day.
2. **AI & MCP Tooling** — Custom Model-Context-Protocol servers and AI
   assistants that put live business data one question away.
3. **Automated Reporting & CRM Ops** — Reports that write themselves, CRMs
   that update themselves: HubSpot, Salesforce, ClickUp, GoHighLevel, Google
   Workspace — wired together end to end.

## 9. Tech Arsenal (marquee)

Python · TypeScript · JavaScript · SQL · Node.js · Next.js · React ·
GitHub Actions · REST & GraphQL APIs · Amazon SP-API · MCP ·
HubSpot · Salesforce · ClickUp · GoHighLevel · Zapier/Make ·
Google Sheets/Apps Script · PostgreSQL · Docker

## 10. Typography

- Display: Inter (800) at huge clamp sizes, -0.04em tracking
- Labels/numbers: JetBrains Mono
- Body: Inter 400, #9ca3af on dark

## 11. Animation & Interaction Direction

- **GSAP + ScrollTrigger** for scroll-driven scenes, pinning, kinetic type
- **Lenis** for buttery smooth scrolling
- Video sections: fixed/pinned video with content scrolling over; subtle scale
  and parallax on scroll
- Kinetic typography: words slide/clip-reveal line by line; mission statement
  words fill from gray to white as you scroll
- Count-up stats with mono font odometer feel
- Magnetic hover on buttons; 3D tilt on project cards
- Subtle grain overlay (CSS/SVG noise, 4% opacity) over everything
- Scroll progress bar retained

## 12. Scroll & Mobile Behavior

- Smooth scrub, no jank: transforms/opacity only, will-change hints
- Mobile: videos swap to lighter playback or poster frames if needed;
  typography scales via clamp; orbit/parallax reduced; hamburger not needed
  (single page, short nav)
- Respect `prefers-reduced-motion`: disable scrub/autoplay, show posters

## 13. Technical Implementation

- **Keep the existing repo/stack:** Next.js 14 on Vercel (auto-deploy stays).
  GSAP, ScrollTrigger and Lenis added as npm deps, used inside client
  components. (Template suggested static HTML; Next.js delivers the same
  result and keeps our automation.)
- Videos in `public/assets/`, loaded `muted autoplay loop playsinline
  preload="metadata"`, poster images extracted for instant paint
- Framer Motion stays for micro-interactions; GSAP owns scroll storytelling
- Performance: lazy-load below-fold videos, compressed H.264 ~5–8MB each

## 14. Build Order

1. Generate 3 Higgsfield scenes (after credit quote approval)
2. Add GSAP/ScrollTrigger/Lenis; global smooth scroll + grain overlay
3. Rebuild hero with Scene 1 + kinetic type
4. Stats strip, mission kinetic section
5. Pillars, Scene 2 story section, tech marquee
6. Projects, Scene 3 CTA section, footer
7. Mobile + reduced-motion pass, performance pass
8. Push → Vercel auto-deploys
