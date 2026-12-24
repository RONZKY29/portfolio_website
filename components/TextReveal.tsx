"use client";

import { useEffect, useRef, useState } from "react";

/* One observer per heading (not per word), plain CSS transitions, and a
   guaranteed visible end-state: mount-time in-view check, reduced-motion
   and no-IntersectionObserver fallbacks all set `on` immediately. */
export default function TextReveal({
  children,
  className = "",
  as: Tag = "span",
}: {
  children: string;
  className?: string;
  as?: any;
}) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) { setOn(true); return; }
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) { setOn(true); return; }
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight - 40 && r.bottom > 0) { setOn(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    const safety = window.setTimeout(() => setOn(true), 6000);
    return () => { io.disconnect(); window.clearTimeout(safety); };
  }, []);

  const words = children.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span
            className="inline-block"
            style={{
              opacity: on ? 1 : 0,
              transform: on ? "translateY(0)" : "translateY(110%)",
              filter: on ? "blur(0px)" : "blur(6px)",
              transition: `opacity 0.5s ease ${i * 0.055}s, transform 0.6s cubic-bezier(0.21,0.47,0.32,0.98) ${i * 0.055}s, filter 0.5s ease ${i * 0.055}s`,
            }}
          >
            {w}
          </span>
          {i < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
