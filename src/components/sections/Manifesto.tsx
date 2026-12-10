"use client";

import { useRef } from "react";
import Image from "next/image";
import { site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { Marquee } from "@/components/ui/Marquee";
import { Note } from "@/components/ui/Note";

/**
 * Transition from the hero into the work: a yellow panel expands from the margins
 * while two "tapes" slide in opposite directions and the manifesto lights up word by word.
 */
export function Manifesto() {
  const { t, locale, pick } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const words = t.manifesto.text.split(" ");
  const tape = [t.manifesto.tape, site.initials, `${t.route.label} ${site.route}`, t.manifesto.tape, site.lastName];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const panel = q("[data-manifesto-panel]")[0];

        gsap.fromTo(
          panel,
          { clipPath: "inset(12% 7% 0% 7%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: 0.5 },
          },
        );

        const travel = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 };
        gsap.fromTo(q("[data-tape='1']"), { xPercent: 4 }, { xPercent: -8, ease: "none", scrollTrigger: travel });
        gsap.fromTo(q("[data-tape='2']"), { xPercent: -8 }, { xPercent: 4, ease: "none", scrollTrigger: travel });

        gsap.fromTo(
          q("[data-word]"),
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: q("[data-words]")[0], start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="bg-ivory">
      <section
        data-theme="yellow"
        data-manifesto-panel
        aria-labelledby="manifesto-title"
        className="halftone relative overflow-hidden pb-24 pt-20 md:pb-36 md:pt-28"
      >
        <h2 id="manifesto-title" className="sr-only">
          {t.manifesto.tape}
        </h2>

        <div className="relative -mx-[6vw] space-y-[-0.5rem]" aria-hidden="true">
          <div data-tape="1" className="-rotate-2 bg-ink py-3 text-yellow md:py-4">
            <Marquee items={tape} itemClassName="display text-[clamp(3rem,8vw,8rem)] leading-[1.08]" className="-my-[0.06em]" duration={48} />
          </div>
          <div data-tape="2" className="relative rotate-[1.5deg] border-y-2 border-ink bg-ivory py-2 text-ink md:py-3">
            <Marquee
              items={tape}
              reverse
              separator="→"
              itemClassName="sign text-[clamp(1.25rem,2.6vw,2.4rem)] leading-none"
              duration={36}
            />
          </div>
        </div>

        <div className="shell mt-20 grid gap-10 md:mt-28 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3">
            <p className="meta flex items-center gap-3">
              <span className="sign badge px-2 py-1 text-[0.8rem] tracking-normal">00</span>
              {t.manifesto.stop}
            </p>
            <Note arrow="down-right" arrowPosition="below" className="mt-8 hidden text-3xl lg:inline-flex" arrowClassName="ml-24 w-24">
              {t.manifesto.note}
            </Note>
          </div>
          <p
            data-words
            className="text-[clamp(1.9rem,4.2vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] [font-variation-settings:'wdth'_92] lg:col-span-9"
          >
            {words.map((word, index) => (
              <span key={`${word}-${index}`} data-word className="inline">
                {word}
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>

        {site.deskPhoto ? (
          <figure className="shell mt-20 grid gap-6 md:mt-28 lg:grid-cols-12 lg:gap-x-8">
            <div className="group relative lg:col-span-9 lg:col-start-4">
              <div data-reveal="clip" className="relative aspect-[16/9] overflow-hidden border-4 border-ink bg-ink">
                <div data-clip-inner className="absolute inset-0">
                  <Image
                    src={site.deskPhoto.src}
                    alt={pick(site.deskPhoto.alt)}
                    fill
                    sizes="(min-width: 1024px) 70vw, 100vw"
                    className="object-cover grayscale contrast-[1.15] transition-[filter,transform] duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
              </div>
              <span aria-hidden="true" className="stripes absolute -bottom-3 right-8 h-3 w-1/4" />
            </div>
            <figcaption className="flex items-end lg:col-span-3 lg:col-start-1 lg:row-start-1">
              <Note arrow="right" arrowPosition="after" className="text-3xl" arrowClassName="w-20">
                {t.manifesto.photoNote}
              </Note>
            </figcaption>
          </figure>
        ) : null}
      </section>
    </div>
  );
}
