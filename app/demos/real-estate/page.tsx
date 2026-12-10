"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Listing = {
  id: number;
  title: string;
  city: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  emoji: string;
  status: "New" | "Price drop" | "Hot";
  daysOnMarket: number;
};

const LISTINGS: Listing[] = [
  { id: 1, title: "Modern Hillside Villa", city: "Austin", price: 785000, beds: 4, baths: 3, sqft: 2900, emoji: "🏡", status: "Hot", daysOnMarket: 3 },
  { id: 2, title: "Downtown Loft", city: "Denver", price: 435000, beds: 2, baths: 2, sqft: 1250, emoji: "🏙️", status: "New", daysOnMarket: 1 },
  { id: 3, title: "Lakeside Cottage", city: "Austin", price: 512000, beds: 3, baths: 2, sqft: 1800, emoji: "🛶", status: "Price drop", daysOnMarket: 34 },
  { id: 4, title: "Suburban Family Home", city: "Phoenix", price: 389000, beds: 4, baths: 2, sqft: 2200, emoji: "🏠", status: "New", daysOnMarket: 2 },
  { id: 5, title: "Desert Modern Build", city: "Phoenix", price: 649000, beds: 3, baths: 3, sqft: 2400, emoji: "🌵", status: "Hot", daysOnMarket: 5 },
  { id: 6, title: "Mountain View Condo", city: "Denver", price: 329000, beds: 1, baths: 1, sqft: 850, emoji: "⛰️", status: "Price drop", daysOnMarket: 41 },
];

const statusColor: Record<Listing["status"], string> = {
  New: "bg-emerald-500/15 text-emerald-300",
  "Price drop": "bg-amber-500/15 text-amber-300",
  Hot: "bg-rose-500/15 text-rose-300",
};

export default function RealEstateDemo() {
  const [city, setCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(800000);
  const [leads, setLeads] = useState<number[]>([]);

  const cities = ["All", "Austin", "Denver", "Phoenix"];
  const shown = LISTINGS.filter((l) => (city === "All" || l.city === city) && l.price <= maxPrice);
  const drops = LISTINGS.filter((l) => l.status === "Price drop");

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent-light">Real estate sample</p>
        <h1 className="text-4xl font-bold text-white">Keystone Realty</h1>
        <p className="mt-3 max-w-2xl text-gray-400">
          A listings portal fed by the kind of MLS/property-feed automation I build: new listings
          synced on a schedule, price-drop detection, and instant lead routing to agents&apos; CRM.
        </p>
      </div>

      <div className="mb-10 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber-400">⚡ Automated price-drop watcher</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {drops.map((l) => (
            <span key={l.id} className="rounded-full border border-amber-500/30 px-3 py-1 text-amber-200">
              {l.emoji} {l.title}: {l.daysOnMarket} days on market → matched buyers notified
            </span>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-6">
        <div className="flex gap-2">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                city === c ? "bg-white text-black" : "border border-gray-700 text-gray-300 hover:border-gray-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm text-gray-400">
          Max price
          <input
            type="range"
            min={300000}
            max={800000}
            step={25000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(+e.target.value)}
            className="accent-indigo-500"
          />
          <span className="font-mono text-accent-light">${(maxPrice / 1000).toFixed(0)}k</span>
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((l) => (
            <motion.div
              key={l.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-2xl border border-gray-800 bg-surface p-5"
            >
              <div className="mb-3 flex items-start justify-between">
                <span className="text-4xl">{l.emoji}</span>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${statusColor[l.status]}`}>{l.status}</span>
              </div>
              <h3 className="font-semibold text-white">{l.title}</h3>
              <p className="mb-3 text-xs text-gray-500">
                {l.city} · {l.beds} bd · {l.baths} ba · {l.sqft.toLocaleString()} sqft
              </p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-white">${l.price.toLocaleString()}</span>
                <button
                  onClick={() => setLeads((prev) => (prev.includes(l.id) ? prev : [...prev, l.id]))}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    leads.includes(l.id)
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-accent text-white hover:bg-accent-light"
                  }`}
                >
                  {leads.includes(l.id) ? "✓ Agent notified" : "Book a tour"}
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 rounded-2xl border border-gray-800 bg-surface p-6">
        <h2 className="mb-2 text-lg font-semibold text-white">What I&apos;d automate here</h2>
        <ul className="grid gap-2 text-sm text-gray-400 md:grid-cols-2">
          <li>→ MLS / property feed sync on a schedule — listings always current</li>
          <li>→ Price-drop &amp; days-on-market alerts matched to saved buyer searches</li>
          <li>→ Tour requests routed straight into the agency CRM with lead scoring</li>
          <li>→ Automated follow-up sequences so no lead goes cold</li>
        </ul>
      </div>
    </main>
  );
}
