import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-muted">01. About</h2>
        <h3 className="mb-8 text-4xl font-bold text-navy md:text-5xl">
          My <span className="serif-accent text-accent-light">story</span> so far
        </h3>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="group relative mb-12 overflow-hidden rounded-3xl border border-paper2">
          <video
            src="/automator.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="h-[280px] w-full origin-top-left scale-[1.24] object-cover saturate-[0.9] transition duration-700 group-hover:scale-[1.26] md:h-[420px]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-72 bg-gradient-to-tl from-bg via-bg/80 to-transparent" />
          <div className="absolute bottom-5 left-6">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-light">
              The automator · after hours
            </p>
          </div>
        </div>
      </Reveal>
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal delay={0.1} className="md:col-span-3">
          <div className="space-y-4 text-muted">
            <p>
              I&apos;m a business transformation engineer. I don&apos;t show up to automate
              one task — I map how the whole operation actually runs, then rebuild it:
              the repetitive becomes automatic, scattered data becomes one source of
              truth, and AI is wired in only where it genuinely earns its keep.
            </p>
            <p>
              In practice that means direct API integrations with no wrapper libraries,
              pipelines that wake themselves on schedule, CRMs that work the team instead
              of the other way around, and MCP servers that let anyone question live
              business data in plain English — a migration into emerging tech that never
              gambles with the workflows already making money.
            </p>
            <p>
              The rule every build answers to: the business gets faster, and the quality
              your customers feel never drops.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.25} className="md:col-span-2">
          <div className="rounded-2xl border border-paper2 bg-surface p-6">
            <h4 className="mb-4 font-semibold text-navy">Quick facts</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li>📍 Based in the Philippines</li>
              <li>🏢 Whole-business transformation, not point fixes</li>
              <li>🔌 API-first: no wrappers, raw integrations</li>
              <li>🤖 AI &amp; MCP layered where they earn their keep</li>
              <li>🛡️ Workflow quality guarded at every step</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
