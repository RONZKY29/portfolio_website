/* One switch for the public origin: set NEXT_PUBLIC_SITE_URL (e.g.
   https://ronric.dev) in Vercel env and redeploy — metadata, OG, sitemap,
   robots, JSON-LD and the contact-mail footer all follow. */
export const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-website-five-delta-67.vercel.app";
export const SITE_HOST = SITE.replace(/^https?:\/\//, "");
