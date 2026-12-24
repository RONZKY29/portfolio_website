# Portfolio — progress record

Living log per the build spec. Newest first.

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
