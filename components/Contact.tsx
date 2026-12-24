"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import ConversationModal from "./ConversationModal";

export default function Contact() {
  const [open, setOpen] = useState(false);
  return (
    <section id="contact" className="contact-signal overflow-hidden px-6 py-24">
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="contact-card">
            <div className="contact-visual" aria-hidden><div/><div/><div/><span>RM</span></div>
            <div className="relative z-10 max-w-3xl">
              <p className="section-eyebrow">Start a conversation</p>
              <h2 className="text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">
                Let&apos;s make your business <span className="serif-accent">work smarter.</span>
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                Tell me what your team spends too much time doing. I&apos;ll help identify where automation, better data and AI can make a real difference.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => setOpen(true)} className="signal-primary">Open project inquiry ↗</button>
                <a href="mailto:ronricmanguiat29@gmail.com" className="signal-secondary">Email me directly</a>
              </div>
              <p className="mt-5 text-[12px] text-muted">Philippines · UTC+8 · Available for projects</p>
            </div>
          </div>
        </Reveal>
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper2 pt-7 font-mono text-[11px] text-muted">
          <span>© 2026 Ronric Manguiat</span>
          <div className="flex flex-wrap gap-4">
            <a href="https://github.com/RONZKY29" target="_blank" rel="noopener noreferrer" className="hover:text-navy">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/ronricmanguiat" target="_blank" rel="noopener noreferrer" className="hover:text-navy">LinkedIn ↗</a>
            <a href="/Ronric-Manguiat-Resume.pdf" download className="hover:text-navy">Résumé ↓</a>
            <a href="#home" className="hover:text-navy">Back to top ↑</a>
          </div>
        </footer>
      </div>
      <ConversationModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
