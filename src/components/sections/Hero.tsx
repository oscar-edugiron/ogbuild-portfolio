"use client";

import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { mailtoHref, site, whatsappHref } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { ActionLink } from "@/components/ui/ActionLink";
import { LocalTime } from "@/components/ui/LocalTime";
import { Rich } from "@/components/ui/Rich";

export function Hero() {
  const { t, pick } = useLocale();
  const root = useRef<HTMLElement>(null);
  const whatsapp = whatsappHref();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.set(q("[data-intro]"), { visibility: "visible" });

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(q("[data-hero-line]"), { yPercent: 160, duration: 1.6, stagger: 0.12 }, 0.15)
          .from(q("[data-hero-rule]"), { scaleX: 0, duration: 1.6, ease: "power4.inOut" }, 0.3)
          .from(q("[data-hero-fade]"), { y: 20, opacity: 0, duration: 1.1, stagger: 0.07 }, 0.75);

        // Subtle drift of the name as the hero leaves the viewport.
        gsap.to(q("[data-hero-name]"), {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="shell relative flex min-h-[100svh] flex-col pb-6 pt-24 md:pt-28"
    >
      <div data-intro data-hero-fade className="meta flex items-center justify-between text-muted">
        {site.availableForWork ? (
          <p className="flex items-center gap-2.5">
            <span className="pulse-dot relative block size-1.5 rounded-full bg-lime" />
            {t.hero.available}
          </p>
        ) : (
          <span />
        )}
        <p className="hidden md:block">
          {t.hero.edition} <span className="text-faint">/</span> {pick(site.country)}
        </p>
      </div>

      <h1
        id="hero-title"
        data-intro
        data-hero-name
        className="display mt-auto pt-12 text-[clamp(4.5rem,min(32vw,calc((100svh-29rem)/1.55)),20rem)] md:text-[clamp(4.5rem,min(21vw,calc((100svh-29rem)/1.55)),20rem)] leading-[0.8]"
      >
        <span className="line-mask">
          <span data-hero-line className="block">
            {site.firstName}
          </span>
        </span>{" "}
        <span className="line-mask">
          <span data-hero-line className="block pl-[0.6em] md:pl-[1.4em]">
            {site.lastName}
            <span className="text-lime">.</span>
          </span>
        </span>
      </h1>

      <hr data-intro data-hero-rule className="mt-8 origin-left border-line-strong md:mt-10" />

      <div className="mt-6 grid gap-8 md:grid-cols-12 md:gap-x-6">
        <p data-intro data-hero-fade className="max-w-xl text-xl leading-snug text-ink md:col-span-6 md:text-2xl lg:col-span-5">
          <Rich text={t.hero.role} emClassName="em-serif text-[1.12em] text-lime" />
        </p>
        <p data-intro data-hero-fade className="meta text-muted md:col-span-3 md:col-start-7 lg:col-start-7">
          {t.hero.study}
          <br />
          <span className="text-faint">{pick(site.country)}</span>
        </p>
        <div
          data-intro
          data-hero-fade
          className="flex flex-wrap items-start gap-3 md:col-span-3 md:col-start-10 md:justify-end"
        >
          <ActionLink href={mailtoHref}>{t.hero.ctaPrimary}</ActionLink>
          <ActionLink href={whatsapp ?? "#contact"} variant="outline" external={Boolean(whatsapp)}>
            {t.hero.ctaWhatsapp}
          </ActionLink>
        </div>
      </div>

      <div data-intro data-hero-fade className="meta mt-12 grid grid-cols-2 items-end text-muted md:grid-cols-3">
        <p>
          <span className="text-faint">{t.hero.localTime} — </span>
          <LocalTime />
        </p>
        <a href="#work" className="group hidden items-center gap-2 justify-self-center hover:text-ink md:flex">
          {t.hero.scroll}
          <ArrowDown className="size-3.5 transition-transform duration-500 group-hover:translate-y-1" />
        </a>
        <p className="justify-self-end">{t.hero.disciplines}</p>
      </div>
    </section>
  );
}
