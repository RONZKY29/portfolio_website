import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-28 text-center">
      <Reveal>
        <h2 className="mb-2 font-mono text-sm text-accent-light">04. Contact</h2>
        <h3 className="mb-6 text-3xl font-bold text-white md:text-4xl">
          Let&apos;s automate your business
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
        <p>Designed &amp; built by Ron Manguiat · {new Date().getFullYear()}</p>
      </footer>
    </section>
  );
}
