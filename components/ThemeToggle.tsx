"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light/dark mode"
      className="flex items-center gap-1.5 rounded-full border border-paper2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition hover:text-navy"
    >
      {dark ? "☾ dark" : "☀ light"}
    </button>
  );
}
