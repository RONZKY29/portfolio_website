"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Magnetic from "./Magnetic";
import useLoaderReady from "./useLoaderReady";
import Icon from "./Icon";

const links = [
  { href: "#home", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#architecture", label: "System" },
  { href: "#lab", label: "Lab" },
  { href: "#about", label: "About" },
  { href: "#offer", label: "Services" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const ready = useLoaderReady();
  useEffect(() => {
    const ids = ["home", "work", "expertise", "architecture", "lab", "about", "credentials", "offer", "contact"];
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "credentials" ? "about" : e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ x: "-50%", y: -40, opacity: 0 }}
      animate={ready ? { x: "-50%", y: 0, opacity: 1 } : { x: "-50%", y: -40, opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      className="fixed left-1/2 top-4 z-50 w-max"
    >
      <div className="flex items-center gap-1 rounded-full border border-paper2 bg-surface/85 px-2 py-1.5 shadow-md shadow-black/10 backdrop-blur-md dark:shadow-lg dark:shadow-black/25">
        <a
          href="#home"
          className="mx-1 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-bg"
          aria-label="Home"
        >
          <span className="serif text-[13px] italic">R.</span>
        </a>
        <div className="hidden items-center lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.slice(1) ? "true" : undefined}
              className={`relative rounded-full px-2.5 py-1.5 text-[12.5px] transition hover:text-navy ${active === l.href.slice(1) ? "font-semibold text-navy" : "text-muted"}`}
            >
              {active === l.href.slice(1) && (
                <motion.span
                  layoutId="nav-active"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-blue-tint"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10 inline-grid">
                <span aria-hidden className="invisible font-semibold [grid-area:1/1]">{l.label}</span>
                <span className="[grid-area:1/1]">{l.label}</span>
              </span>
            </a>
          ))}
        </div>
        <button
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="nav-menu"
          aria-label={menu ? "Close section menu" : "Open section menu"}
          className="flex h-7 w-8 items-center justify-center rounded-full text-sm text-muted transition hover:text-navy lg:hidden"
        >
          <Icon name={menu ? "close" : "menu"} size={15} />
        </button>
        <span className="mx-1 hidden h-4 w-px bg-paper2 lg:block" />
        <ThemeToggle />
        <Magnetic className="ml-1" strength={0.25}>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { type: "Automation Audit" } }))}
            className="block rounded-full bg-navy px-4 py-1.5 text-[13px] font-semibold text-bg transition hover:opacity-85"
          >
            Start a project
          </button>
        </Magnetic>
      </div>
      {menu && (
        <div id="nav-menu" className="mt-2 flex flex-col rounded-2xl border border-paper2 bg-surface/95 p-2 shadow-xl shadow-black/25 backdrop-blur-md lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenu(false)}
              aria-current={active === l.href.slice(1) ? "true" : undefined}
              className={`rounded-full px-4 py-2 text-[13.5px] transition ${active === l.href.slice(1) ? "bg-blue-tint font-semibold text-navy" : "text-muted"}`}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
