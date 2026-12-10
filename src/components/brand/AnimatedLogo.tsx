"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { LOGO_PATHS as P, LOGO_VIEWBOX, ROUTE_PATH } from "./logoPaths";

type Props = {
  /** full = complete lock-up; compact = OG.BUILD wordmark with its route line. */
  variant?: "full" | "compact";
  className?: string;
  /** Accessible name. Omit when a parent link or heading already names the logo. */
  label?: string;
  /** Plays "Ideas en movimiento" on hover, click and tap. */
  interactive?: boolean;
  /** Plays the longer entrance (used by the first-visit splash) once mounted. */
  intro?: boolean;
  onIntroComplete?: () => void;
};

/*
 * Colours come from CSS custom properties so the logo adapts to each surface:
 *   --og-ink    letters, line, badge (defaults to currentColor)
 *   --og-paper  stars and the surface showing through (defaults to brand yellow)
 *   --og-flash  the light that runs along the route (defaults to brand yellow)
 */
const ink = "var(--og-ink, currentColor)";
const paper = "var(--og-paper, #FFD32A)";
const flash = "var(--og-flash, #FFD32A)";

/** "Ideas en movimiento": impulse, launch, light along the route, final stop, settle (~2 s). */
function motionTimeline(root: SVGSVGElement) {
  const q = gsap.utils.selector(root);
  const arrow = q("[data-og='arrow']");
  const beams = q("[data-og='flash']");
  const station = q("[data-og='station-end']");
  const core = q("[data-og='station-core']");

  return gsap
    .timeline({ paused: true })
    .to(arrow, { x: -16, duration: 0.3, ease: "power2.inOut" }, 0)
    .to(arrow, { x: 26, duration: 0.42, ease: "power3.in" }, 0.3)
    .to(arrow, { x: 0, duration: 0.8, ease: "back.out(1.7)" }, 0.74)
    .fromTo(
      beams,
      { strokeDashoffset: 0.16, opacity: 1 },
      { strokeDashoffset: -1, duration: 0.72, ease: "power1.inOut" },
      0.52,
    )
    .set(beams, { opacity: 0 }, 1.24)
    .to(core, { opacity: 1, duration: 0.1, ease: "none" }, 1.18)
    .to(station, { scale: 1.14, svgOrigin: "1610 442", duration: 0.16, ease: "power2.out" }, 1.18)
    .to(station, { scale: 1, svgOrigin: "1610 442", duration: 0.5, ease: "power3.out" }, 1.34)
    .to(core, { opacity: 0, duration: 0.55, ease: "power2.out" }, 1.4);
}

export function AnimatedLogo({
  variant = "compact",
  className = "",
  label,
  interactive = true,
  intro = false,
  onIntroComplete,
}: Props) {
  const root = useRef<SVGSVGElement>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const full = variant === "full";

  useGSAP(
    () => {
      const svg = root.current;
      if (!svg) return;
      motion.current = motionTimeline(svg);

      if (!intro) return;
      const q = gsap.utils.selector(svg);
      const allowed = window.matchMedia(MOTION_OK).matches;
      if (!allowed) {
        onIntroComplete?.();
        return;
      }

      const entrance = gsap
        .timeline({ defaults: { ease: "expo.out" }, onComplete: () => onIntroComplete?.() })
        .from(q("[data-og-word]"), { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.08 }, 0)
        .from(q("[data-og='route']"), { scaleX: 0, svgOrigin: "197 464", duration: 0.8, ease: "power3.inOut" }, 0.3)
        .from(q("[data-og='station-start'], [data-og='station-end']"), { opacity: 0, duration: 0.3, stagger: 0.45 }, 0.3)
        .from(q("[data-og-sub]"), { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.55)
        .add(motionTimeline(svg).paused(false), 0.95)
        .from(q("[data-og='stars'] path"), { opacity: 0, duration: 0.3, stagger: 0.06 }, 1.1);
      // Initial states are now applied: the SVG can be shown (it is hidden by CSS until then).
      gsap.set(svg, { visibility: "visible" });
      return () => entrance.kill();
    },
    { scope: root, dependencies: [intro] },
  );

  const play = () => {
    const tl = motion.current;
    if (!tl || tl.isActive() || !window.matchMedia(MOTION_OK).matches) return;
    tl.restart();
  };

  const events = interactive ? { onPointerEnter: play, onClick: play } : {};

  return (
    <svg
      ref={root}
      viewBox={LOGO_VIEWBOX[variant]}
      className={`block overflow-visible ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      {...events}
    >
      <g data-og-word fill={ink}>
        <path data-og="o" d={P.o} fillRule="evenodd" />
      </g>
      <g data-og-word fill={ink}>
        <path data-og="g" d={P.g} fillRule="evenodd" />
        <path data-og="arrow" d={P.arrow} fillRule="evenodd" />
      </g>
      <g data-og-word fill={ink}>
        <path data-og="dot" d={P.dot} />
      </g>
      <g data-og-word fill={ink}>
        <path data-og="build" d={P.build} fillRule="evenodd" />
      </g>

      <g fill={ink}>
        <path data-og="route" d={P.line} />
        <path data-og="station-start" d={P.stationStart} fillRule="evenodd" />
        <g data-og="station-end">
          <path data-og="station-core" d={P.stationCore} fill={flash} opacity={0} />
          <path d={P.stationEnd} fillRule="evenodd" />
        </g>
      </g>

      {/* The light: a wide soft beam and a bright core, both clipped to a short dash. */}
      <g fill="none" stroke={flash} strokeLinecap="round" pointerEvents="none">
        <path data-og="flash" d={ROUTE_PATH} pathLength={1} strokeWidth={24} strokeDasharray="0.16 2" strokeOpacity={0.35} opacity={0} />
        <path data-og="flash" d={ROUTE_PATH} pathLength={1} strokeWidth={9} strokeDasharray="0.16 2" opacity={0} />
      </g>

      {full ? (
        <>
          <path data-og-sub data-og="slogan" d={P.slogan} fill={ink} fillRule="evenodd" />
          <g data-og-sub>
            <path data-og="badge" d={P.badge} fill={ink} fillRule="evenodd" />
            <g data-og="stars" fill={paper}>
              {P.stars
                .split(/(?=M)/)
                .filter(Boolean)
                .map((d, index) => (
                  <path key={index} d={d} fillRule="evenodd" />
                ))}
            </g>
          </g>
          <path data-og-sub data-og="made" d={P.made} fill={ink} fillRule="evenodd" />
        </>
      ) : null}
    </svg>
  );
}
