import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-gray-500">01. About</h2>
        <h3 className="mb-8 text-4xl font-bold text-white md:text-5xl">
          My <span className="serif-accent text-accent-light">story</span> so far
        </h3>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="group relative mb-12 overflow-hidden rounded-3xl border border-gray-800">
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
          <div className="space-y-4 text-gray-400">
            <p>
              I&apos;m an automation engineer. Whatever the industry — e-commerce,
              real estate, healthcare, web3, non-profits — the pattern is the same:
              scattered data, manual work, hours lost. I replace that with pipelines,
              integrations, and reports that run themselves.
            </p>
            <p>
              I&apos;ve built direct API integrations (no wrapper libraries), automated
              daily data pulls with GitHub Actions, wired CRMs end to end, and connected
              live business data to AI assistants so insights are one question away.
            </p>
            <p>
              When something gets done manually twice, I automate it the third time.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.25} className="md:col-span-2">
          <div className="rounded-2xl border border-gray-800 bg-surface p-6">
            <h4 className="mb-4 font-semibold text-white">Quick facts</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>📍 Based in the Philippines</li>
              <li>💼 Automation across 6+ industries</li>
              <li>🔌 API-first: no wrappers, raw integrations</li>
              <li>🤖 Building AI-assisted reporting workflows</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
