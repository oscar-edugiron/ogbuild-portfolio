"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { useSectionAt } from "@/lib/useSectionAt";
import { sections } from "./Navbar";

const stops = ["top", ...sections] as const;

/**
 * Fixed route indicator (large screens): the page as a bus line with one stop per section.
 * The line fills with scroll progress and the current stop lights up.
 */
export function RouteProgress() {
  const { t } = useLocale();
  const { theme, stop } = useSectionAt("center");
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const current = Math.max(0, stops.indexOf((stop ?? "top") as (typeof stops)[number]));
  const ink = theme === "dark" ? "text-ivory" : "text-ink";
  const lit = theme === "dark" ? "bg-yellow" : theme === "yellow" ? "bg-ink" : "bg-yellow";

  return (
    <nav
      aria-label={t.a11y.route}
      className={`fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 transition-colors duration-500 xl:flex ${ink}`}
    >
      <span className="meta [writing-mode:vertical-rl] rotate-180">
        {t.route.label} {site.route}
      </span>
      <div className="relative flex h-[38vh] flex-col items-center justify-between">
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current opacity-20" />
        <span
          ref={fill}
          className="absolute inset-y-0 left-1/2 w-0.5 origin-top -translate-x-1/2 scale-y-0 bg-current"
        />
        {stops.map((id, index) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={id === "top" ? t.a11y.home : t.nav[id]}
            aria-current={index === current ? "step" : undefined}
            className="group relative flex items-center"
          >
            <span
              className={`block size-3 border-2 border-current transition-colors duration-300 ${
                index <= current ? lit : "bg-transparent"
              } ${index === current ? "scale-125" : ""}`}
            />
            <span className="meta pointer-events-none absolute left-6 whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              {String(index).padStart(2, "0")} · {id === "top" ? t.a11y.home : t.nav[id]}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
