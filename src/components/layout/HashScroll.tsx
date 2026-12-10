"use client";

import { useEffect } from "react";

/**
 * Coming back from a project page to /#work (or any section), move to that section once
 * the one-page portfolio has rendered; client navigation does not do it on its own here.
 */
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return null;
}
