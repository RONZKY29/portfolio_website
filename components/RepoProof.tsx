"use client";

import { useEffect, useState } from "react";

/* Verifiability over testimonials: live last-push dates from the public
   GitHub API, read through the site's cached /api/gh proxy so visitors'
   browsers never hit GitHub's unauthenticated rate limit. Fails silent. */

const REPOS = ["portfolio_website", "brandboard", "flowops", "reportforge", "datadesk"];
type R = { name: string; pushed_at: string; html_url: string };

export default function RepoProof() {
  const [rows, setRows] = useState<R[] | null>(null);

  useEffect(() => {
    try {
      const c = sessionStorage.getItem("rm_repos");
      if (c) { setRows(JSON.parse(c)); return; }
    } catch {}
    Promise.all(
      REPOS.map((r) =>
        fetch(`/api/gh?repo=${r}`).then((x) => (x.ok ? x.json() : null)).then((d) => d?.repo ?? null).catch(() => null)
      )
    ).then((ds) => {
      const rs = ds.filter(Boolean).map((d: any) => ({ name: d.name, pushed_at: d.pushed_at, html_url: d.html_url }));
      if (rs.length) {
        setRows(rs);
        try { sessionStorage.setItem("rm_repos", JSON.stringify(rs)); } catch {}
      }
    });
  }, []);

  if (!rows?.length) return null;
  const ago = (iso: string) => {
    const d = Math.round((Date.now() - +new Date(iso)) / 864e5);
    return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
  };

  return (
    <div className="mt-10">
      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.25em] text-muted">
        Code is public — pushed dates read live from GitHub
      </p>
      <div className="flex flex-wrap gap-2.5">
        {rows.map((r) => (
          <a
            key={r.name}
            href={r.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper2 bg-surface px-4 py-1.5 font-mono text-[11px] text-muted transition hover:border-muted hover:text-ink"
          >
            {r.name} <span className="opacity-60">· pushed {ago(r.pushed_at)}</span> ↗
          </a>
        ))}
      </div>
    </div>
  );
}
