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
              I&apos;m a data engineer who loves turning messy, scattered data into clean
              pipelines and automated reports. Most of my recent work lives at the
              intersection of e-commerce and data — pulling live marketplace data via
              APIs, transforming it, and delivering it where teams actually look.
            </p>
            <p>
              I&apos;ve built direct integrations with the Amazon Selling Partner API,
              automated daily data pulls with GitHub Actions, and connected the results
              to Google Sheets and AI assistants so insights are one question away.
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
              <li>💼 Data &amp; automation for e-commerce brands</li>
              <li>🔌 API-first: no wrappers, raw integrations</li>
              <li>🤖 Building AI-assisted reporting workflows</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
