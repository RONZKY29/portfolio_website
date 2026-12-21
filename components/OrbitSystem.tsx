"use client";

import { useEffect, useRef } from "react";

/* Automation solar system, in real 3D:
   planets orbit on a tilted plane — swinging in front of and behind the core,
   scaling and dimming with depth — while dotted spokes track them live. */

type Tool = { label: string; slug: string; color: string; src?: string };

const RINGS: { radius: number; speed: number; tools: Tool[] }[] = [
  {
    radius: 0.25,
    speed: 0.55,
    tools: [
      { label: "Claude", slug: "claude", color: "#D97757" },
      { label: "OpenAI", slug: "openai", color: "#10A37F", src: "https://unpkg.com/simple-icons@9.21.0/icons/openai.svg" },
      { label: "Gemini", slug: "googlegemini", color: "#886FBF" },
    ],
  },
  {
    radius: 0.39,
    speed: -0.34,
    tools: [
      { label: "Amazon", slug: "amazon", color: "#FF9900", src: "https://unpkg.com/simple-icons@9.21.0/icons/amazon.svg" },
      { label: "Shopify", slug: "shopify", color: "#96BF48" },
      { label: "HubSpot", slug: "hubspot", color: "#FF7A59" },
      { label: "Salesforce", slug: "salesforce", color: "#00A1E0", src: "https://unpkg.com/simple-icons@9.21.0/icons/salesforce.svg" },
    ],
  },
  {
    radius: 0.53,
    speed: 0.22,
    tools: [
      { label: "Google Sheets", slug: "googlesheets", color: "#34A853" },
      { label: "Slack", slug: "slack", color: "#611F69", src: "https://unpkg.com/simple-icons@9.21.0/icons/slack.svg" },
      { label: "GitHub", slug: "github", color: "#24292F" },
      { label: "Zapier", slug: "zapier", color: "#FF4F00" },
      { label: "ClickUp", slug: "clickup", color: "#7B68EE" },
    ],
  },
];

const Y_SQUASH = 0.42; // tilt of the orbital plane

const FLAT = RINGS.flatMap((ring, ri) =>
  ring.tools.map((t, ti) => ({ ...t, ring: ri, phase: (Math.PI * 2 * ti) / ring.tools.length }))
);

export default function OrbitSystem() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const planetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spokeRefs = useRef<(SVGLineElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    const t0 = performance.now();

    const frame = (now: number) => {
      const t = reduced ? 0 : (now - t0) / 1000;
      const W = wrap.offsetWidth;
      const H = wrap.offsetHeight;
      const cx = W / 2;
      const cy = H / 2;
      const base = Math.min(W, 840);

      FLAT.forEach((p, i) => {
        const ring = RINGS[p.ring];
        const a = t * ring.speed + p.phase;
        const r = base * ring.radius;
        const x = Math.cos(a) * r;
        const depth = Math.sin(a); // -1 back … +1 front
        const y = depth * r * Y_SQUASH;
        const scale = 0.72 + 0.32 * ((depth + 1) / 2);
        const el = planetRefs.current[i];
        if (el) {
          el.style.transform = `translate(${cx + x}px, ${cy + y}px) translate(-50%, -50%) scale(${scale})`;
          el.style.zIndex = String(100 + Math.round(depth * 40));
          el.style.filter = `brightness(${0.72 + 0.28 * ((depth + 1) / 2)})`;
        }
        const ln = spokeRefs.current[i];
        if (ln) {
          ln.setAttribute("x1", String(cx));
          ln.setAttribute("y1", String(cy));
          ln.setAttribute("x2", String(cx + x));
          ln.setAttribute("y2", String(cy + y));
          ln.style.opacity = String(0.22 + 0.2 * ((depth + 1) / 2));
        }
        const dot = dotRefs.current[i];
        if (dot) {
          dot.setAttribute("cx", String(cx + x * 0.62));
          dot.setAttribute("cy", String(cy + y * 0.62));
        }
      });

      if (!reduced) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto my-4 h-[420px] w-full max-w-[840px] md:h-[700px]"
      aria-hidden
    >
      <style>{`
        @keyframes corePulse { 0%,100% { box-shadow: 0 0 40px rgba(36,71,255,.45), 0 0 90px rgba(36,71,255,.2); } 50% { box-shadow: 0 0 60px rgba(36,71,255,.7), 0 0 130px rgba(36,71,255,.3); } }
      `}</style>

      {/* tilted orbit rings */}
      {RINGS.map((ring, ri) => (
        <div
          key={ri}
          className="absolute left-1/2 top-1/2 rounded-full border border-paper2"
          style={{
            width: `calc(min(100%, 840px) * ${ring.radius * 2})`,
            aspectRatio: "1",
            transform: `translate(-50%, -50%) scaleY(${Y_SQUASH})`,
          }}
        />
      ))}

      {/* live spokes */}
      <svg className="absolute inset-0 h-full w-full" style={{ zIndex: 90 }}>
        {FLAT.map((p, i) => (
          <g key={p.label}>
            <line
              ref={(el) => { spokeRefs.current[i] = el; }}
              stroke="rgb(var(--muted) / 0.5)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <circle
              ref={(el) => { dotRefs.current[i] = el; }}
              r="3"
              fill={i % 2 ? "#D6FF3F" : "#8FA6FF"}
              style={{ filter: `drop-shadow(0 0 4px ${i % 2 ? "#D6FF3F" : "#8FA6FF"})` }}
            />
          </g>
        ))}
      </svg>

      {/* core */}
      <div
        className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-blue-soft/40 text-4xl md:h-36 md:w-36"
        style={{
          zIndex: 100,
          background: "radial-gradient(circle at 35% 30%, #4663FF, #2447FF 55%, #0F172A)",
          animation: "corePulse 3.5s ease-in-out infinite",
        }}
      >
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" aria-hidden>
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="white" strokeWidth="1.1" opacity="0.9" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="white" strokeWidth="1.1" opacity="0.9" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="white" strokeWidth="1.1" opacity="0.9" transform="rotate(-60 12 12)" />
          <circle cx="12" cy="12" r="2.1" fill="#D6FF3F" />
          <circle cx="12" cy="7.8" r="1" fill="white" />
          <circle cx="16.5" cy="14.5" r="1" fill="white" />
        </svg>
        <span className="absolute -bottom-7 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
          automation core
        </span>
      </div>

      {/* planets */}
      {FLAT.map((t, i) => (
        <div
          key={t.label}
          ref={(el) => { planetRefs.current[i] = el; }}
          className="absolute left-0 top-0 will-change-transform"
        >
          <span
            title={t.label}
            className="flex h-14 w-14 items-center justify-center rounded-full md:h-[68px] md:w-[68px]"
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
      ))}
    </div>
  );
}
