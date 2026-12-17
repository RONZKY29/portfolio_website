"use client";

/* Automation solar system: a glowing core with tools orbiting on rings. */

type Tool = { label: string; slug: string; color: string; src?: string };

const RINGS: { size: number; duration: number; reverse?: boolean; tools: Tool[] }[] = [
  {
    size: 220,
    duration: 22,
    tools: [
      { label: "Claude", slug: "claude", color: "#D97757" },
      { label: "OpenAI", slug: "openai", color: "#10A37F", src: "https://unpkg.com/simple-icons@9.21.0/icons/openai.svg" },
      { label: "Gemini", slug: "googlegemini", color: "#886FBF" },
    ],
  },
  {
    size: 340,
    duration: 36,
    reverse: true,
    tools: [
      { label: "Amazon", slug: "amazon", color: "#FF9900", src: "https://unpkg.com/simple-icons@9.21.0/icons/amazon.svg" },
      { label: "Shopify", slug: "shopify", color: "#96BF48" },
      { label: "HubSpot", slug: "hubspot", color: "#FF7A59" },
      { label: "Salesforce", slug: "salesforce", color: "#00A1E0", src: "https://unpkg.com/simple-icons@9.21.0/icons/salesforce.svg" },
    ],
  },
  {
    size: 460,
    duration: 52,
    tools: [
      { label: "Google Sheets", slug: "googlesheets", color: "#34A853" },
      { label: "Slack", slug: "slack", color: "#611F69", src: "https://unpkg.com/simple-icons@9.21.0/icons/slack.svg" },
      { label: "GitHub", slug: "github", color: "#24292F" },
      { label: "Zapier", slug: "zapier", color: "#FF4F00" },
      { label: "ClickUp", slug: "clickup", color: "#7B68EE" },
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
            {/* dotted spokes from the core to each planet */}
            {ring.tools.map((t, ti) => {
              const angle = (360 / ring.tools.length) * ti;
              return (
                <div
                  key={"spoke-" + t.label}
                  className="absolute left-1/2 top-1/2 origin-left"
                  style={{
                    width: `calc(${scale} / 2)`,
                    height: 0,
                    borderTop: "1.5px dashed rgb(var(--muted) / 0.35)",
                    transform: `rotate(${angle}deg)`,
                  }}
                >
                  <span
                    className="absolute h-1.5 w-1.5 rounded-full"
                    style={{ left: "62%", top: -3.5, background: ti % 2 ? "#D6FF3F" : "#8FA6FF", boxShadow: "0 0 6px currentColor" }}
                  />
                </div>
              );
            })}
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
                        className="flex h-12 w-12 items-center justify-center rounded-full md:h-14 md:w-14"
                        style={{
                          background: `radial-gradient(circle at 30% 26%, rgba(255,255,255,0.8), rgba(255,255,255,0.12) 26%, transparent 48%), radial-gradient(circle at 50% 58%, color-mix(in srgb, ${t.color}, white 12%), color-mix(in srgb, ${t.color}, black 38%))`,
                          border: "1px solid rgba(255,255,255,0.25)",
                          boxShadow: `inset 0 -10px 16px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.4), 0 12px 24px rgb(var(--heading) / 0.28), 0 0 20px ${t.color}55`,
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={t.src ?? `https://cdn.simpleicons.org/${t.slug}/white`}
                          alt={t.label}
                          width={26}
                          height={26}
                          loading="lazy"
                          style={{ filter: `${t.src ? "invert(1) " : ""}drop-shadow(0 2px 3px rgba(0,0,0,0.35))` }}
                        />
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
