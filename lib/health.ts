/* Automated project health: deployment reachability + GitHub metadata for
   every live build. Runs from the daily cron and on-demand (cached 10 min)
   for the Lab board. A failing row IS the broken-link detector. */

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://portfolio-website-five-delta-67.vercel.app");

export const TARGETS: { name: string; url: string; repo?: string }[] = [
  { name: "Portfolio", url: SITE + "/", repo: "portfolio_website" },
  { name: "OpsPilot AI", url: SITE + "/opspilot", repo: "portfolio_website" },
  { name: "Brandboard", url: "https://ronzky29.github.io/brandboard/", repo: "brandboard" },
  { name: "FlowOps", url: "https://ronzky29.github.io/flowops/", repo: "flowops" },
  { name: "ReportForge", url: "https://ronzky29.github.io/reportforge/", repo: "reportforge" },
  { name: "DataDesk", url: "https://ronzky29.github.io/datadesk/", repo: "datadesk" },
  { name: "Basecamp (archived)", url: "https://ronzky29.github.io/basecamp-outfitters/", repo: "basecamp-outfitters" },
];

export type HealthRow = {
  name: string;
  url: string;
  ok: boolean;
  status: number;
  ms: number;
  stars?: number;
  pushedAt?: string;
};

export async function runHealth(): Promise<HealthRow[]> {
  const rows = await Promise.all(
    TARGETS.map(async (t): Promise<HealthRow> => {
      let ok = false, status = 0, ms = 0;
      const t0 = Date.now();
      try {
        const res = await fetch(t.url, { method: "GET", signal: AbortSignal.timeout(8000), headers: { "user-agent": "portfolio-hub-health" } });
        status = res.status;
        ok = res.ok;
      } catch {
        status = 0;
      }
      ms = Date.now() - t0;
      const row: HealthRow = { name: t.name, url: t.url, ok, status, ms };
      if (t.repo) {
        try {
          const gh = await fetch(`https://api.github.com/repos/RONZKY29/${t.repo}`, {
            signal: AbortSignal.timeout(8000),
            headers: { "user-agent": "portfolio-hub-health", accept: "application/vnd.github+json" },
          });
          if (gh.ok) {
            const d = await gh.json();
            row.stars = d.stargazers_count;
            row.pushedAt = d.pushed_at;
          }
        } catch {}
      }
      return row;
    })
  );
  return rows;
}
