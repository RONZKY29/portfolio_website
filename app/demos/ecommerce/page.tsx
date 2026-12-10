"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  emoji: string;
  stock: number;
  velocity: number; // units/day
};

const PRODUCTS: Product[] = [
  { id: 1, name: "Trail Runner Pro", price: 129, category: "Footwear", emoji: "👟", stock: 42, velocity: 6 },
  { id: 2, name: "Summit Backpack 30L", price: 89, category: "Gear", emoji: "🎒", stock: 11, velocity: 4 },
  { id: 3, name: "Thermal Flask 1L", price: 34, category: "Gear", emoji: "🥤", stock: 120, velocity: 9 },
  { id: 4, name: "Merino Base Layer", price: 58, category: "Apparel", emoji: "👕", stock: 7, velocity: 5 },
  { id: 5, name: "Camp Lantern Mini", price: 24, category: "Gear", emoji: "🏮", stock: 64, velocity: 3 },
  { id: 6, name: "Alpine Jacket", price: 189, category: "Apparel", emoji: "🧥", stock: 18, velocity: 2 },
];

export default function EcommerceDemo() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [category, setCategory] = useState("All");
  const categories = ["All", "Footwear", "Gear", "Apparel"];

  const shown = PRODUCTS.filter((p) => category === "All" || p.category === category);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = useMemo(
    () => Object.entries(cart).reduce((sum, [id, qty]) => sum + PRODUCTS.find((p) => p.id === +id)!.price * qty, 0),
    [cart]
  );
  const lowStock = PRODUCTS.filter((p) => p.stock / p.velocity < 7);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent-light">E-commerce sample</p>
        <h1 className="text-4xl font-bold text-white">Basecamp Outfitters</h1>
        <p className="mt-3 max-w-2xl text-gray-400">
          A storefront wired to the kind of automation I build for real brands: live inventory,
          sales velocity, and restock alerts — the same signals my Amazon SP-API pipelines track daily.
        </p>
      </div>

      {/* Automation strip */}
      <div className="mb-10 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber-400">⚡ Automated stockout alert</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {lowStock.map((p) => (
            <span key={p.id} className="rounded-full border border-amber-500/30 px-3 py-1 text-amber-200">
              {p.emoji} {p.name}: {Math.floor(p.stock / p.velocity)} days of cover left → reorder triggered
            </span>
          ))}
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                category === c ? "bg-white text-black" : "border border-gray-700 text-gray-300 hover:border-gray-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-sm text-accent-light">
          🛒 {cartCount} items · ${cartTotal.toFixed(2)}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-2xl border border-gray-800 bg-surface p-5"
            >
              <div className="mb-3 flex items-start justify-between">
                <span className="text-4xl">{p.emoji}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                    p.stock / p.velocity < 7 ? "bg-amber-500/15 text-amber-300" : "bg-emerald-500/10 text-emerald-300"
                  }`}
                >
                  {p.stock} in stock
                </span>
              </div>
              <h3 className="font-semibold text-white">{p.name}</h3>
              <p className="mb-4 text-xs text-gray-500">{p.category} · {p.velocity} sold/day</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-white">${p.price}</span>
                <button
                  onClick={() => setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }))}
                  className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white transition hover:bg-accent-light"
                >
                  Add to cart
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 rounded-2xl border border-gray-800 bg-surface p-6">
        <h2 className="mb-2 text-lg font-semibold text-white">What I&apos;d automate here</h2>
        <ul className="grid gap-2 text-sm text-gray-400 md:grid-cols-2">
          <li>→ Daily sales &amp; traffic pulls via marketplace APIs (Amazon SP-API, Shopify)</li>
          <li>→ Stockout prediction from sales velocity, with reorder alerts</li>
          <li>→ Weekly performance reports written and emailed automatically</li>
          <li>→ Chat-queryable data: &quot;how did we do last week?&quot; answered by AI</li>
        </ul>
      </div>
    </main>
  );
}
