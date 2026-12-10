"use client";

import { useRef } from "react";
import { ArrowDown, Download } from "lucide-react";
import { cv, site, whatsappHref } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { ActionLink } from "@/components/ui/ActionLink";
import { Cutout } from "@/components/ui/Cutout";
import { HondurasStars, RotatingBadge } from "@/components/ui/Graphics";
import { LocalTime } from "@/components/ui/LocalTime";
import { Note } from "@/components/ui/Note";
import { Rich } from "@/components/ui/Rich";

/** Splits a word into per-letter spans so the intro can stagger them. */
function Letters({ word }: { word: string }) {
  return (
    <>
      {Array.from(word).map((char, index) => (
        <span key={index} data-hero-char className="inline-block">
          {char}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const { t, pick } = useLocale();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.set(q("[data-intro]"), { visibility: "visible" });

        const strokes = q("[data-draw]") as unknown as SVGGeometryElement[];
        strokes.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        });

        // On the first visit, wait for the OG.BUILD splash to lift.
        const waiting = document.documentElement.classList.contains("intro");
        const intro = gsap
          .timeline({ defaults: { ease: "expo.out" }, paused: waiting })
          .from(q("[data-hero-disc-in]"), { scale: 0, duration: 1.6 }, 0)
          .from(q("[data-hero-line='1'] [data-hero-char]"), { yPercent: 120, duration: 1.3, stagger: 0.05 }, 0.15)
          .from(q("[data-hero-line='2'] [data-hero-char]"), { yPercent: 120, duration: 1.3, stagger: 0.05 }, 0.3)
          .from(q("[data-hero-photo-in]"), { yPercent: 22, autoAlpha: 0, duration: 1.5 }, 0.4)
          .to(strokes, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.1 }, 0.7)
          .from(q("[data-hero-badge-in]"), { scale: 0, rotate: -120, duration: 1.4 }, 0.9)
          .from(q("[data-hero-note]"), { autoAlpha: 0, y: 14, duration: 1, stagger: 0.12 }, 1)
          .from(q("[data-hero-fade]"), { y: 24, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.8)
          .from(q("[data-hero-stripes]"), { scaleX: 0, duration: 1.4, ease: "power4.inOut" }, 0.6);
        const start = () => intro.play();
        if (waiting) window.addEventListener("og:intro-done", start, { once: true });

        // Moderate parallax: the name splits apart, the portrait lags behind, the disc grows.
        // These move the outer wrappers while the intro animates the inner ones, so scrolling
        // back to the top always returns to the finished intro (the disc stays visible).
        const scroll = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(q("[data-hero-line='1']"), { xPercent: -10, ease: "none", scrollTrigger: scroll });
        gsap.to(q("[data-hero-line='2']"), { xPercent: 10, ease: "none", scrollTrigger: scroll });
        gsap.to(q("[data-hero-photo]"), { yPercent: 10, ease: "none", scrollTrigger: scroll });
        gsap.to(q("[data-hero-disc]"), { scale: 1.35, ease: "none", scrollTrigger: scroll });
        gsap.to(q("[data-hero-badge]"), { yPercent: -80, rotate: 90, ease: "none", scrollTrigger: scroll });
        return () => window.removeEventListener("og:intro-done", start);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      data-hero
      data-theme="light"
      data-stop="top"
      aria-labelledby="hero-title"
      className="paper-grid relative overflow-hidden"
    >
      {/* Bus route running behind the composition. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-ink/15"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          data-draw
          d="M-20 640 C 220 600, 300 380, 520 420 S 860 700, 1080 560 S 1320 300, 1470 340"
          stroke="currentColor"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="shell relative flex min-h-[100svh] flex-col pt-20 md:pt-24">
        {/* Route sign row */}
        <div data-intro data-hero-fade className="meta relative z-30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="sign bg-ink px-2.5 py-1.5 text-[0.75rem] tracking-normal text-yellow">
              {t.route.label} {site.route} · {site.initials}
            </span>
            {site.availableForWork ? (
              <span className="flex items-center gap-2">
                <span className="blink block size-2 bg-ink" />
                {t.hero.available}
              </span>
            ) : null}
          </div>
          <span className="hidden sm:block">
            <span className="text-muted">{t.hero.localTime} — </span>
            <LocalTime />
          </span>
        </div>

        {/* Stage: the name sits behind and in front of the portrait */}
        <div className="relative mt-4 min-h-[60svh] flex-1 text-[clamp(5.5rem,min(31vw,34svh),26rem)]">
          <div
            data-intro
            data-hero-disc
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[6%] mx-auto aspect-square w-[78vw] md:inset-x-auto md:left-[54%] md:mx-0 md:w-[1.75em] md:-translate-x-1/2"
          >
            <div data-hero-disc-in className="halftone size-full rounded-full bg-yellow" />
          </div>

          <h1 id="hero-title" aria-label={site.name} className="display absolute inset-0 leading-[0.8]">
            <span
              data-intro
              data-hero-line="1"
              aria-hidden="true"
              className="absolute left-0 top-[2%] z-0 block overflow-hidden"
            >
              <Letters word={site.firstName} />
            </span>
            <span
              data-intro
              data-hero-line="2"
              aria-hidden="true"
              className="hero-outline absolute bottom-[7%] right-0 z-20 block overflow-hidden pt-[0.24em]"
            >
              <Letters word={site.lastName} />
            </span>
          </h1>

          <div
            data-intro
            data-hero-photo
            className="absolute inset-x-0 bottom-0 z-10 flex h-[76%] justify-center md:inset-x-auto md:left-[54%] md:block md:h-[92%] md:-translate-x-1/2"
          >
            <div data-hero-photo-in className="h-full">
              <Cutout
                photo={site.heroCutout}
                alt={site.heroCutout ? pick(site.heroCutout.alt) : site.name}
                pendingLabel={t.hero.photoPending}
                pendingHint={t.hero.photoHint}
              />
            </div>
          </div>

          <div
            data-intro
            data-hero-badge
            className="absolute right-[2%] top-[4%] z-30 w-[clamp(5.5rem,10vw,9rem)] text-[clamp(0.55rem,0.9vw,0.85rem)] md:right-[6%]"
          >
            <div data-hero-badge-in>
              <RotatingBadge text={`${t.manifesto.tape} • ${site.initials} • ${site.route} • `.toUpperCase()} center={site.initials} />
            </div>
          </div>

          <div
            data-intro
            data-hero-note
            className="absolute right-[24%] top-[28%] z-30 hidden text-[clamp(1.5rem,2.2vw,2.25rem)] md:block"
          >
            <Note arrow="down-left" arrowPosition="below" arrowClassName="-ml-20 mt-1 w-20">
              {t.hero.noteMe}
            </Note>
          </div>

          <div data-intro data-hero-note className="absolute left-0 top-[50%] z-30 hidden items-center gap-3 md:flex">
            <HondurasStars className="size-10 text-ink" />
            <Note className="text-[clamp(1.4rem,1.9vw,2rem)]">{t.hero.noteOrigin}</Note>
          </div>
        </div>

        {/* Role, intro and calls to action */}
        <div className="relative z-30 grid gap-6 border-t-2 border-ink bg-ivory py-6 md:grid-cols-12 md:gap-x-8 md:py-7">
          <div data-intro data-hero-fade className="md:col-span-4">
            <p className="sign text-[clamp(1.05rem,1.5vw,1.4rem)] leading-tight">{t.hero.role}</p>
            <p className="mt-2 text-sm leading-snug text-muted">
              {t.hero.study} · {pick(site.country)}
            </p>
          </div>
          <p data-intro data-hero-fade className="max-w-xl text-lg leading-snug md:col-span-5 md:text-xl">
            <Rich text={t.hero.intro} />
          </p>
          <div data-intro data-hero-fade className="flex flex-wrap items-start gap-3 md:col-span-3 md:justify-end">
            <ActionLink href={whatsappHref} external newTabLabel={t.a11y.newTab}>
              {t.hero.ctaPrimary}
            </ActionLink>
            <ActionLink
              href="#work"
              variant="outline"
              icon={<ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-1" />}
            >
              {t.hero.ctaWork}
            </ActionLink>
            <ActionLink
              href={cv.href}
              download={cv.fileName}
              srNote={cv.size}
              variant="outline"
              icon={<Download className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" />}
            >
              {t.cv}
            </ActionLink>
          </div>
        </div>
      </div>

      <div className="relative z-30 flex items-center gap-4 bg-ink py-2 pl-5 text-yellow md:pl-10 xl:pl-20">
        <a data-intro data-hero-fade href="#work" className="meta flex shrink-0 items-center gap-2 hover:underline">
          <ArrowDown className="size-3.5" /> {t.hero.scroll}
        </a>
        <span data-intro data-hero-stripes aria-hidden="true" className="stripes block h-3 flex-1 origin-left" />
      </div>
    </section>
  );
}
