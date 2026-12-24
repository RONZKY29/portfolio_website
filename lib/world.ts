/* The shared synthetic business world — ONE deterministic dataset every app,
   tool and agent reads, so every number agrees everywhere. 120 days of daily
   sales/ads/sessions per product for WalkWell Footcare (fictional brand),
   plus inventory. Synthetic data; the computations over it are genuine. */

export const PRODUCTS: [string, number, number][] = [
  ["Metatarsal Pads (2-pack)", 0.24, 19],
  ["Neuroma Pads", 0.20, 19],
  ["Heel Wedges", 0.18, 19],
  ["Arch Support Sleeves", 0.14, 19],
  ["Gel Toe Separators", 0.13, 17],
  ["Plantar Night Splint", 0.11, 29],
];

export const STOCK: Record<string, number> = {
  "Metatarsal Pads (2-pack)": 2050,
  "Neuroma Pads": 820,
  "Heel Wedges": 240,
  "Arch Support Sleeves": 1130,
  "Gel Toe Separators": 1480,
  "Plantar Night Splint": 610,
};

function rng(seed: number) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

export type Day = {
  ago: number;
  date: string;
  prods: { n: string; u: number; s: number }[];
  units: number;
  sales: number;
  sessions: number;
  spend: number;
  adSales: number;
};

let cached: Day[] | null = null;
let cachedOn = "";

export function world(): Day[] {
  const today = new Date().toISOString().slice(0, 10);
  if (cached && cachedOn === today) return cached;
  const r = rng(4242);
  const days: Day[] = [];
  const DAYS = 120;
  for (let i = DAYS; i >= 0; i--) {
    const d = new Date(Date.now() - i * 864e5);
    const dow = d.getDay();
    const wk = dow === 0 || dow === 6 ? 1.22 : 1;
    const season = 1 + ((DAYS - i) / DAYS) * 0.18;
    const base = 252 * wk * season * (0.88 + r() * 0.24);
    const prods = PRODUCTS.map(([n, share, price]) => {
      const u = Math.max(1, Math.round(base * share * (0.85 + r() * 0.3)));
      return { n, u, s: u * price };
    });
    const units = prods.reduce((a, p) => a + p.u, 0);
    const sales = prods.reduce((a, p) => a + p.s, 0);
    days.push({
      ago: i,
      date: d.toISOString().slice(0, 10),
      prods,
      units,
      sales,
      sessions: Math.round(units * (10.2 + r() * 2.2)),
      spend: sales * (0.15 + r() * 0.035),
      adSales: sales * (0.15 + r() * 0.035) * (4.6 + r() * 1.3),
    });
  }
  cached = days;
  cachedOn = today;
  return days;
}

export type Span = {
  daysN: number;
  from: string;
  to: string;
  units: number;
  sales: number;
  sessions: number;
  spend: number;
  adSales: number;
  prods: Record<string, { u: number; s: number }>;
};

export function span(agoA: number, agoB: number): Span {
  const ds = world().filter((d) => d.ago <= agoA && d.ago >= agoB);
  const agg: Span = {
    daysN: ds.length,
    from: ds[0]?.date ?? "",
    to: ds[ds.length - 1]?.date ?? "",
    units: 0,
    sales: 0,
    sessions: 0,
    spend: 0,
    adSales: 0,
    prods: {},
  };
  for (const d of ds) {
    agg.units += d.units;
    agg.sales += d.sales;
    agg.sessions += d.sessions;
    agg.spend += d.spend;
    agg.adSales += d.adSales;
    for (const p of d.prods) {
      agg.prods[p.n] = agg.prods[p.n] || { u: 0, s: 0 };
      agg.prods[p.n].u += p.u;
      agg.prods[p.n].s += p.s;
    }
  }
  return agg;
}

export function inventory() {
  const wk = span(7, 1);
  return PRODUCTS.map(([n]) => {
    const weeklyU = wk.prods[n]?.u ?? 1;
    const stock = STOCK[n];
    return {
      product: n,
      stock,
      weeklyUnits: weeklyU,
      weeksOfCover: Math.round((stock / weeklyU) * 10) / 10,
      recommendedReplenishment:
        stock / weeklyU < 3 ? Math.round((weeklyU * 6 - stock) / 10) * 10 : 0,
    };
  });
}

/* FlowOps-side synthetic prospects for the CRM agent */
export const PROSPECTS = [
  { name: "Harbor Dental Group", niche: "dental clinics", pain: "no-show rate", size: "3 locations" },
  { name: "Peak Plumbing Co.", niche: "home services", pain: "slow lead response", size: "11 techs" },
  { name: "Cedar & Sage Spa", niche: "wellness studios", pain: "manual rebooking", size: "2 studios" },
  { name: "Northgate Realty", niche: "real estate teams", pain: "lead leakage", size: "14 agents" },
  { name: "Bluefin Analytics", niche: "e-commerce agencies", pain: "report assembly time", size: "9 clients" },
];
