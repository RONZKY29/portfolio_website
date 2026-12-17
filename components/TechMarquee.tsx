const tech = [
  "Python", "TypeScript", "JavaScript", "SQL", "Node.js", "Next.js", "React",
  "GitHub Actions", "REST APIs", "GraphQL", "Amazon SP-API", "MCP",
  "HubSpot", "Salesforce", "ClickUp", "GoHighLevel", "Zapier", "Make",
  "Google Apps Script", "PostgreSQL", "Docker",
];

export default function TechMarquee() {
  const row = [...tech, ...tech];
  return (
    <section className="overflow-hidden border-y border-paper2/60 py-10">
      <div className="marquee flex w-max gap-10">
        {row.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-mono text-lg text-muted transition hover:text-accent-light"
          >
            {t} <span className="mx-3 text-paper2">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
