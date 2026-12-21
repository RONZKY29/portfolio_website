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
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="order-2 lg:order-1">
          <OrbitSystem />
        </div>
        <div className="order-1 lg:order-2">
          <p className="mb-6 font-mono text-sm uppercase tracking-[0.3em] text-accent-light">
            &gt;_ mission.exe
          </p>
          <p
            ref={ref}
            className="text-justify font-mono text-xl font-medium leading-relaxed tracking-tight md:text-2xl md:leading-relaxed"
            style={{ textAlignLast: "left" }}
          >
            {MISSION.split(" ").map((word, i) => (
              <span key={i}>{word} </span>
            ))}
            <span className="inline-block w-[0.6em] animate-pulse text-accent">▊</span>
          </p>
        </div>
      </div>
    </section>
  );
}
