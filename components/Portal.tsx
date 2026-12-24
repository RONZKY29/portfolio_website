"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/* Renders children into document.body. Overlays that live inside sections
   wrapped by <Slide> need this: a mid-transition Slide has an active CSS
   transform, which makes position:fixed children resolve against the wrapper
   instead of the viewport. Portaling restores true fixed positioning. */
export default function Portal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(children, document.body);
}
