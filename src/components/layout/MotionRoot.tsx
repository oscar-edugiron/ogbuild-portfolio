"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll reveals for the whole page, driven by data attributes:
 *  - data-reveal="up"      fade + short rise
 *  - data-reveal="lines"   masked lines ([data-line]) rise in sequence
 *  - data-reveal="clip"    media uncovered from the bottom; inner [data-clip-inner] settles
 *  - data-reveal="stagger" direct children rise one after another
 *  - data-draw             SVG strokes drawn in (hand-drawn arrows, route lines)
 *  - data-parallax="0.2"   element drifts vertically at that rate while crossing the viewport
 * Nothing runs when the visitor prefers reduced motion.
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const once = (el: Element, start = "top 86%") => ({ trigger: el, start, once: true });

        q('[data-reveal="up"]').forEach((el) => {
          gsap.from(el, { y: 40, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: once(el) });
        });

        q('[data-reveal="lines"]').forEach((el) => {
          gsap.from(el.querySelectorAll("[data-line]"), {
            yPercent: 130,
            rotate: 2,
            duration: 1.25,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: once(el, "top 88%"),
          });
        });

        q('[data-reveal="stagger"]').forEach((el) => {
          gsap.from(el.children, {
            y: 36,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: once(el),
          });
        });

        q('[data-reveal="clip"]').forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: once(el, "top 82%") });
          tl.from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
          const inner = el.querySelector("[data-clip-inner]");
          if (inner) tl.from(inner, { scale: 1.2, duration: 1.8, ease: "expo.out" }, 0.2);
        });

        // Hand-drawn strokes outside the hero (the hero draws its own during the intro).
        q("[data-draw]")
          .filter((path) => !path.closest("[data-hero]"))
          .forEach((path) => {
            const length = (path as unknown as SVGGeometryElement).getTotalLength?.() ?? 200;
            gsap.fromTo(
              path,
              { strokeDasharray: length, strokeDashoffset: length },
              {
                strokeDashoffset: 0,
                duration: 1.2,
                ease: "power2.inOut",
                scrollTrigger: once(path.closest("svg") ?? path, "top 85%"),
              },
            );
          });

        q("[data-parallax]").forEach((el) => {
          const rate = Number((el as HTMLElement).dataset.parallax) || 0.15;
          gsap.fromTo(
            el,
            { yPercent: rate * 100 },
            {
              yPercent: -rate * 100,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // Fonts can shift layout after load; recalculate trigger positions once they settle.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
