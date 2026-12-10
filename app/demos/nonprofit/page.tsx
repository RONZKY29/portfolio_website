"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const GOAL = 50000;
const START = 32750;

const CAMPAIGNS = [
  { emoji: "📚", name: "School Supplies Drive", raised: 8200, goal: 10000 },
  { emoji: "🍲", name: "Community Kitchen", raised: 15400, goal: 20000 },
  { emoji: "🌳", name: "Urban Tree Planting", raised: 9150, goal: 20000 },
];

export default function NonprofitDemo() {
  const [raised, setRaised] = useState(START);
  const [donated, setDonated] = useState<number | null>(null);
  const pct = Math.min(100, (raised / GOAL) * 100);

  const donate = (amt: number) => {
    setRaised((r) => r + amt);
    setDonated(amt);
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent-light">Non-profit sample</p>
        <h1 className="text-4xl font-bold text-white">Brighter Blocks Foundation</h1>
        <p className="mt-3 max-w-2xl text-gray-400">
          A donation platform with the back-office automated away: instant receipts, donor CRM
          sync, recurring-gift nudges, and impact reports that write themselves.
        </p>
      </div>

      <div className="mb-10 rounded-2xl border border-gray-800 bg-surface p-6">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500">2026 Annual Fund</p>
            <p className="text-4xl font-bold text-white">
              ${raised.toLocaleString()} <span className="text-base font-normal text-gray-500">of ${GOAL.toLocaleString()}</span>
            </p>
          </div>
          <span className="font-mono text-sm text-emerald-300">{pct.toFixed(1)}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-gray-800">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-emerald-400"
            animate={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {[25, 50, 100, 250].map((amt) => (
            <button
              key={amt}
              onClick={() => donate(amt)}
              className="rounded-full border border-gray-700 px-5 py-2 text-sm text-gray-200 transition hover:border-accent hover:bg-accent/10"
            >
              Give ${amt}
            </button>
          ))}
          {donated && (
            <motion.span
              key={raised}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-xs text-emerald-300"
            >
              ✓ ${donated} received → receipt emailed, CRM updated, thank-you queued
            </motion.span>
          )}
        </div>
      </div>

      <h2 className="mb-4 text-lg font-semibold text-white">Active campaigns</h2>
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {CAMPAIGNS.map((c) => {
          const p = (c.raised / c.goal) * 100;
          return (
            <div key={c.name} className="rounded-2xl border border-gray-800 bg-surface p-5">
              <div className="mb-2 text-3xl">{c.emoji}</div>
              <p className="font-semibold text-white">{c.name}</p>
              <p className="mb-3 font-mono text-xs text-gray-500">
                ${c.raised.toLocaleString()} / ${c.goal.toLocaleString()}
              </p>
              <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                <div className="h-full rounded-full bg-accent" style={{ width: `${p}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-gray-800 bg-surface p-6">
        <h2 className="mb-2 text-lg font-semibold text-white">What I&apos;d automate here</h2>
        <ul className="grid gap-2 text-sm text-gray-400 md:grid-cols-2">
          <li>→ Instant tax receipts and personalized thank-you emails</li>
          <li>→ Donor CRM sync with giving history and segments</li>
          <li>→ Recurring-gift reminders and lapsed-donor win-back campaigns</li>
          <li>→ Quarterly impact reports assembled from program data</li>
        </ul>
      </div>
    </main>
  );
}
