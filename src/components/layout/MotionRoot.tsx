"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll reveals for the whole page, driven by data attributes:
 *  - data-reveal="up"     fade + short rise
 *  - data-reveal="lines"  masked lines ([data-line]) rise in sequence
 *  - data-reveal="clip"   media uncovered from the bottom, inner [data-clip-inner] settles
 *  - data-reveal="stagger" direct children fade up one after another
 * Nothing runs when the visitor prefers reduced motion.
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const trigger = (el: Element, start = "top 86%") => ({ trigger: el, start, once: true });

        q('[data-reveal="up"]').forEach((el) => {
          gsap.from(el, { y: 36, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: trigger(el) });
        });

        q('[data-reveal="lines"]').forEach((el) => {
          gsap.from(el.querySelectorAll("[data-line]"), {
            yPercent: 150,
            duration: 1.2,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: trigger(el, "top 88%"),
          });
        });

        q('[data-reveal="stagger"]').forEach((el) => {
          gsap.from(el.children, {
            y: 28,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: trigger(el),
          });
        });

        q('[data-reveal="clip"]').forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: trigger(el, "top 82%") });
          tl.from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
          const inner = el.querySelector("[data-clip-inner]");
          if (inner) tl.from(inner, { scale: 1.18, duration: 1.8, ease: "expo.out" }, 0.2);
        });

        // Fonts can shift layout after load; recalculate trigger positions once they settle.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
