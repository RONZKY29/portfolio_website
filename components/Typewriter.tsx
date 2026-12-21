"use client";

import { useEffect, useState } from "react";

const phrases = [
  "end to end.",
  "with AI that earns its keep.",
  "into emerging tech.",
  "without breaking what works.",
  "while quality holds.",
];

export default function Typewriter() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) setTimeout(() => setDeleting(true), 1800);
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setPhraseIndex((i) => (i + 1) % phrases.length);
          }
        }
      },
      deleting ? 35 : 70
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex]);

  return (
    <span>
      Transforming business{" "}
      <span className="bg-gradient-to-r from-accent via-blue-soft to-accent bg-clip-text text-transparent">
        {text}
      </span>
      <span className="animate-pulse text-accent-light">|</span>
    </span>
  );
}
