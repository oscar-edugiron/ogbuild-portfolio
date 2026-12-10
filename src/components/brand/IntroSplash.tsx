"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "@/lib/gsap";
import { AnimatedLogo } from "./AnimatedLogo";
import { INTRO_KEY } from "./intro";

/**
 * First-visit splash. The inline <head> script adds `html.intro` (only when motion is
 * allowed and the visitor has not seen it), so the overlay covers the page from the
 * first paint. Here the logo plays its entrance, then the panel lifts away.
 */
const noop = () => () => {};
/** Whether the head script requested the splash. The server always renders it. */
const useIntroRequested = () =>
  useSyncExternalStore(
    noop,
    () => document.documentElement.classList.contains("intro"),
    () => true,
  );

export function IntroSplash() {
  const panel = useRef<HTMLDivElement>(null);
  const requested = useIntroRequested();
  const [done, setDone] = useState(false);
  const hydrated = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!requested) return;
    // Scripts are running: the timeline owns the splash now, not the CSS fallback.
    if (panel.current) panel.current.style.animation = "none";
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Private mode: the splash may show again next time, which is harmless.
    }
  }, [requested]);

  const finish = () => {
    const el = panel.current;
    const close = () => {
      document.documentElement.classList.remove("intro");
      window.dispatchEvent(new Event("og:intro-done"));
      setDone(true);
    };
    if (!el) return close();
    gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "expo.inOut", delay: 0.25, onComplete: close });
  };

  if (!requested || done) return null;

  return (
    <div ref={panel} aria-hidden="true" className="og-splash fixed inset-0 z-[100] place-items-center bg-yellow text-ink">
      <AnimatedLogo
        variant="full"
        interactive={false}
        intro={hydrated}
        onIntroComplete={finish}
        className="w-[min(78vw,44rem)] [--og-flash:#F5F2E9] [--og-paper:#FFD32A]"
      />
    </div>
  );
}
