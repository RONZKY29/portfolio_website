"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OrbitSystem from "./OrbitSystem";

gsap.registerPlugin(ScrollTrigger);

const MISSION =
  "I don’t automate a department — I transform the whole operation. Every workflow mapped, the repetitive made automatic, AI and emerging tech layered in where they earn their keep. The business runs faster, and the quality your customers feel never drops.";

export default function Mission() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = ref.current?.querySelectorAll("span");
    if (!words) return;
    let ctx: gsap.Context;
    const build = () => {
      ctx?.revert();
      const cs = getComputedStyle(document.documentElement);
      const from = cs.getPropertyValue("--mission-from").trim();
      const to = cs.getPropertyValue("--mission-to").trim();
      ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { color: from },
        {
          color: to,
          stagger: 0.06,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 75%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
      });
    };
    build();
    const mo = new MutationObserver(build);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { mo.disconnect(); ctx?.revert(); };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-36">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <OrbitSystem />
        </div>
        <div className="order-1 md:order-2">
          <p className="mb-6 font-mono text-sm text-accent-light">The mission</p>
          <p ref={ref} className="text-3xl font-bold leading-snug md:text-4xl md:leading-snug">
            {MISSION.split(" ").map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
