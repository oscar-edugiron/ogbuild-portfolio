"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { t, pick } = useLocale();
  const { facts } = t.about;

  const rows: [string, string, boolean?][] = [
    [facts.base, pick(site.country)],
    [facts.studies, facts.studiesValue],
    [facts.university, site.university ?? t.about.pending, !site.university],
    [facts.focus, facts.focusValue],
    [facts.status, facts.statusOpen],
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="shell py-28 md:py-40">
      <SectionHeading id="about-title" index="02" label={t.about.label} title={t.about.title} />

      <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-4">
          <figure className="md:sticky md:top-28">
            <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden bg-surface">
              <div data-clip-inner className="absolute inset-0">
                {site.portrait ? (
                  <Image
                    src={site.portrait.src}
                    alt={pick(site.portrait.alt)}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover grayscale"
                  />
                ) : (
                  <div className="hairline-grid absolute inset-0 flex items-end p-4" role="img" aria-label={t.about.portraitPending}>
                    <span
                      aria-hidden="true"
                      className="display absolute inset-0 flex items-center justify-center text-[clamp(7rem,18vw,16rem)] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-line-strong)]"
                    >
                      {site.initials}
                    </span>
                    <span className="meta relative flex items-center gap-2 text-faint">
                      <span className="size-1.5 bg-lime" />
                      {t.about.portraitPending}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <figcaption className="meta mt-3 flex justify-between text-faint">
              <span>{site.name}</span>
              <span>{pick(site.country)}</span>
            </figcaption>
          </figure>
        </div>

        <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
          <p data-reveal="up" className="display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.02] tracking-[-0.03em]">
            <Rich text={t.about.lead} emClassName="em-serif text-lime" />
          </p>

          <div data-reveal="stagger" className="mt-12 grid gap-6 text-[1.02rem] leading-relaxed text-muted md:grid-cols-2 md:gap-x-10">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl data-reveal="stagger" className="mt-16 border-t border-line">
            {rows.map(([term, value, pending]) => (
              <div key={term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 md:grid-cols-[12rem_1fr]">
                <dt className="meta pt-0.5 text-faint">{term}</dt>
                <dd className={pending ? "text-faint" : "text-ink"}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
