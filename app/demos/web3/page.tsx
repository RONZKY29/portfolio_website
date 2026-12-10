"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Token = { symbol: string; name: string; emoji: string; price: number; change: number };

const BASE: Token[] = [
  { symbol: "ETH", name: "Ethereum", emoji: "💠", price: 3420.5, change: 2.4 },
  { symbol: "SOL", name: "Solana", emoji: "🟣", price: 148.2, change: -1.2 },
  { symbol: "MATIC", name: "Polygon", emoji: "🔷", price: 0.92, change: 4.8 },
  { symbol: "LINK", name: "Chainlink", emoji: "🔗", price: 18.6, change: 0.7 },
];

const ALERTS = [
  { icon: "🐋", text: "Whale alert: 2,400 ETH moved to exchange → risk flag raised" },
  { icon: "⛽", text: "Gas dipped below 12 gwei → queued treasury transactions executed" },
  { icon: "📊", text: "Daily portfolio report compiled and posted to the team channel" },
];

export default function Web3Demo() {
  const [tokens, setTokens] = useState(BASE);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTokens((prev) =>
        prev.map((t) => {
          const drift = (Math.random() - 0.5) * 0.006;
          return { ...t, price: t.price * (1 + drift), change: t.change + drift * 100 };
        })
      );
      setTick((n) => n + 1);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const portfolio = 50 * tokens[0].price + 800 * tokens[1].price + 40000 * tokens[2].price + 1500 * tokens[3].price;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-accent-light">Web3 sample</p>
        <h1 className="text-4xl font-bold text-white">Ledgerline Treasury</h1>
        <p className="mt-3 max-w-2xl text-gray-400">
          A live-updating treasury dashboard of the kind I wire to on-chain data: RPC feeds,
          price oracles, whale watchers, and gas-aware transaction scheduling. (Prices below are
          simulated — watch them move.)
        </p>
      </div>

      <div className="mb-8 rounded-2xl border border-gray-800 bg-surface p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-gray-500">Total portfolio value</p>
        <motion.p
          key={Math.round(portfolio)}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          className="animated-gradient-text mt-1 text-5xl font-bold"
        >
          ${portfolio.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </motion.p>
        <p className="mt-2 font-mono text-xs text-gray-500">refreshing every 2s · update #{tick}</p>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tokens.map((t) => (
          <div key={t.symbol} className="rounded-2xl border border-gray-800 bg-surface p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-2xl">{t.emoji}</span>
              <span className="font-mono text-xs text-gray-500">{t.symbol}</span>
            </div>
            <motion.p key={t.price.toFixed(2)} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} className="text-xl font-bold text-white">
              ${t.price >= 1 ? t.price.toFixed(2) : t.price.toFixed(4)}
            </motion.p>
            <p className={`font-mono text-xs ${t.change >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
              {t.change >= 0 ? "▲" : "▼"} {Math.abs(t.change).toFixed(2)}%
            </p>
          </div>
        ))}
      </div>

      <div className="mb-12 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-amber-400">⚡ Automation feed (last 24h)</p>
        <div className="space-y-2">
          {ALERTS.map((a) => (
            <p key={a.text} className="text-sm text-amber-100/90">
              {a.icon} {a.text}
            </p>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-800 bg-surface p-6">
        <h2 className="mb-2 text-lg font-semibold text-white">What I&apos;d automate here</h2>
        <ul className="grid gap-2 text-sm text-gray-400 md:grid-cols-2">
          <li>→ On-chain data pulls via RPC nodes &amp; price oracle APIs</li>
          <li>→ Whale-movement and depeg alerts to Slack/Telegram</li>
          <li>→ Gas-aware scheduling: execute when fees are cheap</li>
          <li>→ Daily treasury reports generated and distributed automatically</li>
        </ul>
      </div>
    </main>
  );
}
