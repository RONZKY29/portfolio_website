"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MISSION =
  "Every business runs on repetitive work. I turn that work into systems — pipelines that pull the data, reports that write themselves, tools that answer before you ask. So the business grows while you sleep.";

export default function Mission() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = ref.current?.querySelectorAll("span");
    if (!words) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { color: "#374151" },
        {
          color: "#ffffff",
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
    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto max-w-5xl px-6 py-36">
      <p className="mb-6 font-mono text-sm text-accent-light">The mission</p>
      <p ref={ref} className="text-3xl font-bold leading-snug md:text-5xl md:leading-snug">
        {MISSION.split(" ").map((word, i) => (
          <span key={i}>{word} </span>
        ))}
      </p>
    </section>
  );
}
