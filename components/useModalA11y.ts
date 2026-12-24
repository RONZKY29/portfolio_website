"use client";

import { useEffect, useRef } from "react";

/* Shared dialog behavior: Escape to close, body scroll lock, focus on open
   ([data-autofocus] preferred), Tab containment, and focus restore on close.
   Overlays must also carry data-lenis-prevent so Lenis (which preventDefaults
   wheel events and scrolls programmatically) ignores events inside them. */
let locks = 0;

export default function useModalA11y(open: boolean, onClose: () => void, panelId: string) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const panel = () => document.getElementById(panelId);
    const focusables = () => {
      const p = panel();
      if (!p) return [] as HTMLElement[];
      return Array.from(
        p.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      );
    };
    const raf = requestAnimationFrame(() => {
      const p = panel();
      const target =
        p?.querySelector<HTMLElement>("[data-autofocus]") ?? focusables()[0];
      target?.focus();
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { closeRef.current(); return; }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      const inside = panel()?.contains(document.activeElement) ?? false;
      if (!inside) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    locks++;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      locks = Math.max(0, locks - 1);
      if (locks === 0) {
        document.body.style.overflow = "";
        prev?.focus(); // only when no other dialog took over
      }
    };
  }, [open, panelId]);
}
