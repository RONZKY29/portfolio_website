"use client";

/* Automation solar system: a glowing core with tools orbiting on rings. */

const RINGS: { size: number; duration: number; reverse?: boolean; tools: { label: string; emoji: string }[] }[] = [
  {
    size: 220,
    duration: 22,
    tools: [
      { label: "Claude", emoji: "✳️" },
      { label: "GPT", emoji: "🤖" },
      { label: "MCP", emoji: "🧩" },
    ],
  },
  {
    size: 340,
    duration: 36,
    reverse: true,
    tools: [
      { label: "Amazon", emoji: "📦" },
      { label: "Shopify", emoji: "🛍️" },
      { label: "HubSpot", emoji: "🟠" },
      { label: "Salesforce", emoji: "☁️" },
    ],
  },
  {
    size: 460,
    duration: 52,
    tools: [
      { label: "Sheets", emoji: "📊" },
      { label: "Slack", emoji: "💬" },
      { label: "GitHub", emoji: "🐙" },
      { label: "Zapier", emoji: "⚡" },
      { label: "ClickUp", emoji: "✅" },
    ],
  },
];

export default function OrbitSystem() {
  return (
    <div className="relative mx-auto my-4 flex h-[340px] w-full max-w-[520px] items-center justify-center md:h-[520px]" aria-hidden>
      <style>{`
        @keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes orbitSpinRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes corePulse { 0%,100% { box-shadow: 0 0 40px rgba(36,71,255,.45), 0 0 90px rgba(36,71,255,.2); } 50% { box-shadow: 0 0 60px rgba(36,71,255,.7), 0 0 130px rgba(36,71,255,.3); } }
        @media (prefers-reduced-motion: reduce) { .orbit-ring, .orbit-ring * { animation: none !important; } }
      `}</style>

      {/* core */}
      <div
        className="absolute z-10 flex h-24 w-24 items-center justify-center rounded-full border border-blue-soft/40 text-3xl md:h-28 md:w-28"
        style={{
          background: "radial-gradient(circle at 35% 30%, #4663FF, #2447FF 55%, #0F172A)",
          animation: "corePulse 3.5s ease-in-out infinite",
        }}
      >
        ⚛️
        <span className="absolute -bottom-7 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
          automation core
        </span>
      </div>

      {/* rings */}
      {RINGS.map((ring, ri) => {
        const scale = `min(${ring.size}px, ${(ring.size / 520) * 100}vw)`;
        return (
          <div
            key={ri}
            className="orbit-ring absolute rounded-full border border-paper2"
            style={{
              width: scale,
              height: scale,
              animation: `${ring.reverse ? "orbitSpinRev" : "orbitSpin"} ${ring.duration}s linear infinite`,
            }}
          >
            {ring.tools.map((t, ti) => {
              const angle = (360 / ring.tools.length) * ti;
              return (
                <div
                  key={t.label}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `rotate(${angle}deg) translateX(calc(${scale} / 2))` }}
                >
                  {/* layer 1: cancel the ring's spin */}
                  <div
                    style={{
                      animation: `${ring.reverse ? "orbitSpin" : "orbitSpinRev"} ${ring.duration}s linear infinite`,
                    }}
                  >
                    {/* layer 2: cancel this chip's static angle, center the orb */}
                    <div style={{ transform: `translate(-50%, -50%) rotate(${-angle}deg)` }}>
                      <span
                        title={t.label}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-paper2 text-xl md:h-14 md:w-14 md:text-2xl"
                        style={{
                          background:
                            "radial-gradient(circle at 30% 26%, rgba(255,255,255,0.95), rgba(255,255,255,0.18) 22%, transparent 45%), radial-gradient(circle at 50% 55%, rgb(var(--surface)), rgb(var(--line)))",
                          boxShadow:
                            "inset 0 -10px 16px rgb(var(--ink) / 0.18), inset 0 2px 4px rgba(255,255,255,0.35), 0 12px 24px rgb(var(--heading) / 0.28), 0 0 18px rgba(36,71,255,0.3)",
                          textShadow: "0 3px 6px rgba(0,0,0,0.3)",
                        }}
                      >
                        {t.emoji}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
