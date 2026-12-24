export default function TechMarquee() {
  const row = Array(6).fill("AUTOMATING THE FUTURE");
  return (
    <section className="overflow-hidden border-y border-paper2 py-6">
      <div className="marquee-slow flex w-max items-center gap-10">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="serif whitespace-nowrap text-6xl italic text-navy/85 md:text-7xl">
            {t} <span className="mx-6 align-middle text-3xl text-muted">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
