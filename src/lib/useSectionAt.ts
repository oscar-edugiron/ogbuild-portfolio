"use client";

import { useEffect, useState } from "react";

export type SectionTheme = "light" | "dark" | "yellow";

type State = { theme: SectionTheme; stop: string | null };

const THEMED = "section[data-theme], footer[data-theme]";

/**
 * Reports which themed section sits under a horizontal probe line, and the last
 * route stop (`data-stop`) that has crossed it. Used by the navbar and the route indicator
 * so they can switch colours as the page moves between ivory, black and yellow.
 */
export function useSectionAt(probe: number | "center"): State {
  const [state, setState] = useState<State>({ theme: "light", stop: null });

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const y = probe === "center" ? window.innerHeight / 2 : probe;
      let theme: SectionTheme = "light";
      let stop: string | null = null;

      document.querySelectorAll<HTMLElement>(THEMED).forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= y && rect.bottom > y) theme = section.dataset.theme as SectionTheme;
      });
      document.querySelectorAll<HTMLElement>("[data-stop]").forEach((section) => {
        if (section.getBoundingClientRect().top <= y) stop = section.dataset.stop ?? null;
      });

      setState((prev) => (prev.theme === theme && prev.stop === stop ? prev : { theme, stop }));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [probe]);

  return state;
}
