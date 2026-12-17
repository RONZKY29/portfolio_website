import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32 text-center">
      {/* Cinematic background video */}
      <video
        src="/impact.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute left-0 top-0 h-full w-full origin-top-left scale-[1.24] object-cover opacity-35 saturate-[0.85]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg via-bg/60 to-bg" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-80 bg-gradient-to-tl from-bg via-bg/80 to-transparent" />

      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-gray-500">04. Contact</h2>
          <h3 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Let&apos;s <span className="serif-accent text-accent-light">automate</span> your business
          </h3>
          <p className="mb-10 text-gray-400">
            A pipeline, an API integration, a CRM that updates itself, reports that write
            themselves — whatever eats your team&apos;s hours, I can automate it. My inbox
            is always open.
          </p>
          <a
            href="mailto:ronricmanguiat29@gmail.com"
            className="inline-block rounded-lg bg-accent px-8 py-4 font-semibold text-white transition hover:bg-accent-light hover:shadow-lg hover:shadow-accent/30"
          >
            Say hello
          </a>
        </Reveal>
        <footer className="mt-28 border-t border-gray-800 pt-8 text-sm text-gray-600">
          <p>Designed &amp; built by Ronric Manguiat · {new Date().getFullYear()}</p>
        </footer>
      </div>
    </section>
  );
}
