"use client";

import { useEffect, useState } from "react";

/* True once the intro loader has finished (or was bypassed): entrance
   choreography gates on this so it plays AFTER the curtain lifts, not
   invisibly behind it. The Loader sets a class + fires an event; both are
   checked so mount order never matters. */
export default function useLoaderReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.classList.contains("loader-done")) {
      setReady(true);
      return;
    }
    const f = () => setReady(true);
    window.addEventListener("rm-loader-done", f);
    return () => window.removeEventListener("rm-loader-done", f);
  }, []);
  return ready;
}
