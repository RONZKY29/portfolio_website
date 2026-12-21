"use client";

import { useEffect, useRef, useState } from "react";

/* When the hero portrait finishes dissolving (scrolling down), fire a
   3-second shower of shooting stars that streak down into the next section. */

const COUNT = 26;

export default function MeteorBurst() {
  const [burst, setBurst] = useState(0);
  const armed = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const poll = () => {
      // poll scrollY (Lenis smooth-scroll does not emit window scroll events)
      const p = window.scrollY / (window.innerHeight * 0.7);
      if (p > 0.6 && armed.current) {
        armed.current = false;
        setBurst((b) => b + 1);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setBurst(0), 3000); // 3s show, then gone
      }
      if (p < 0.12) armed.current = true;
      raf = requestAnimationFrame(poll);
    };
    raf = requestAnimationFrame(poll);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <div key={burst} id="meteor-layer" data-burst={burst} className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      <style>{`
        @keyframes meteorFly {
          0% { transform: translate(0, 0) rotate(125deg); opacity: 0; }
          8% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) rotate(125deg); opacity: 0; }
        }
      `}</style>
      {burst > 0 && Array.from({ length: COUNT }).map((_, i) => {
        const left = 20 + Math.random() * 75; // start across the upper screen
        const top = -12 + Math.random() * 35;
        const dur = 1.1 + Math.random() * 1.1;
        const delay = Math.random() * 1.6; // all done within ~3s
        const len = 70 + Math.random() * 110;
        const dx = -(30 + Math.random() * 30);
        const dy = 70 + Math.random() * 40;
        return (
          <span
            key={i}
            className="absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: "2.5px",
              height: `${len}px`,
              background:
                "linear-gradient(to bottom, transparent, rgba(143,166,255,0.9), #ffffff)",
              borderRadius: "999px",
              filter: "drop-shadow(0 0 6px rgba(143,166,255,0.9))",
              // @ts-expect-error css vars
              "--dx": `${dx}vw`,
              "--dy": `${dy}vh`,
              animation: `meteorFly ${dur}s ${delay}s ease-in both`,
            }}
          />
        );
      })}
    </div>
  );
}
