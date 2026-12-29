import { NextResponse } from "next/server";

/* Same-origin proxy for the public repo-proof cards. Visitors' browsers used
   to call api.github.com directly (unauthenticated → 403 on shared IPs);
   this route makes one upstream call per repo per hour via the fetch cache
   and every visitor shares it. */

const ALLOWED = new Set(["portfolio_website", "brandboard", "flowops", "reportforge", "datadesk"]);

export async function GET(req: Request) {
  const name = new URL(req.url).searchParams.get("repo") ?? "";
  if (!ALLOWED.has(name)) return NextResponse.json({ repo: null }, { status: 400 });
  try {
    const r = await fetch(`https://api.github.com/repos/RONZKY29/${name}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-repo-proof" },
      next: { revalidate: 3600 },
    });
    if (!r.ok) return NextResponse.json({ repo: null });
    const d = await r.json();
    return NextResponse.json({ repo: { name: d.name, pushed_at: d.pushed_at, html_url: d.html_url } });
  } catch {
    return NextResponse.json({ repo: null });
  }
}
