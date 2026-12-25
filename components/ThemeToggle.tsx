"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = (e: React.MouseEvent) => {
    const next = !dark;
    const apply = () => {
      setDark(next);
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
    };
    const doc = document as any;
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // circular wipe expanding from the toggle button — like the reference
      document.documentElement.style.setProperty("--vt-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--vt-y", `${e.clientY}px`);
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light/dark mode"
      className="flex items-center gap-1.5 rounded-full border border-paper2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:text-navy"
    >
      <Icon name={dark ? "moon" : "sun"} size={12} /> {dark ? "dark" : "light"}
    </button>
  );
}
