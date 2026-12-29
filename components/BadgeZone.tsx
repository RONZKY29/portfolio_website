"use client";

import dynamic from "next/dynamic";
import { ReactNode, useEffect, useRef, useState } from "react";

/* Decides which badge the visitor gets. Desktop with WebGL and no
   reduced-motion preference loads the physical lanyard badge lazily (the 3D
   chunk never ships to phones); everyone else keeps the lightweight CSS
   flip card. The IntersectionObserver feeds `active` so physics and
   rendering pause whenever the section is out of view. */

const LanyardBadge = dynamic(() => import("./LanyardBadge"), { ssr: false });

export default function BadgeZone({ fallback }: { fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const webgl = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    })();
    const ok =
      webgl &&
      window.innerWidth >= 768 &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(ok ? "3d" : "fallback");
    if (!ok || !ref.current) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "260px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {mode === "fallback" ? fallback : mode === "3d" ? <LanyardBadge active={active} /> : <div aria-hidden className="h-[464px]" />}
    </div>
  );
}
