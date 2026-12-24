"use client";

import { motion } from "framer-motion";

export default function TextReveal({
  children,
  className = "",
  as: Tag = "span",
}: {
  children: string;
  className?: string;
  as?: any;
}) {
  const words = children.split(" ");
  return (
    <Tag className={className} aria-label={children}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.055, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
