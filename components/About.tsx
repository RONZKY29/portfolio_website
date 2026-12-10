import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm text-accent-light">01. About</h2>
        <h3 className="mb-8 text-3xl font-bold text-white md:text-4xl">A bit about me</h3>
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
          <div className="group relative mb-6 overflow-hidden rounded-2xl border border-accent/30">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
            <Image
              src="/ron.png"
              alt="Ron Manguiat"
              width={543}
              height={724}
              className="w-full transition duration-500 group-hover:scale-105"
              priority={false}
            />
            <div className="absolute inset-0 z-10 rounded-2xl shadow-[inset_0_0_60px_rgba(99,102,241,0.15)]" />
          </div>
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
