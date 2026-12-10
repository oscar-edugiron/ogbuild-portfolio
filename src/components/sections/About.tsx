"use client";

import Image from "next/image";
import { Bus, Code2, Cpu, Dumbbell, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { site, type Interest } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { PhotoTickets } from "@/components/about/PhotoTickets";
import { Note } from "@/components/ui/Note";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<Interest["id"], LucideIcon> = {
  buses: Bus,
  food: UtensilsCrossed,
  tech: Cpu,
  gym: Dumbbell,
  code: Code2,
};

/** Rotation and colour per ticket, so the strip looks hand-placed rather than gridded. */
const ticketStyles = [
  "-rotate-3 bg-yellow text-ink",
  "rotate-2 bg-ink text-ivory",
  "-rotate-1 bg-ivory text-ink ring-2 ring-inset ring-ink",
  "rotate-3 bg-yellow text-ink",
  "-rotate-2 bg-ink text-yellow",
];

export function About() {
  const { t, pick } = useLocale();
  const { facts } = t.about;

  const rows: [string, string, boolean?][] = [
    [facts.base, pick(site.country)],
    [facts.studies, facts.studiesValue],
    [facts.university, site.university ?? t.about.pending, !site.university],
    [facts.focus, facts.focusValue],
  ];

  return (
    <section
      id="about"
      data-theme="light"
      data-stop="about"
      aria-labelledby="about-title"
      className="paper-grid relative overflow-hidden py-28 md:py-40"
    >
      <div className="shell">
        <SectionHeading id="about-title" index="02" label={t.about.label} title={t.about.title} />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
          {/* Pinned print with tape */}
          <figure className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0" data-parallax="0.06">
            <div className="relative -rotate-2 bg-ivory p-3 shadow-[0_1px_0_rgb(20_20_20/0.2)] ring-2 ring-ink">
              <div data-reveal="clip" className="relative aspect-[3/4] overflow-hidden bg-ink">
                <div data-clip-inner className="absolute inset-0">
                  {site.aboutPhoto ? (
                    <Image
                      src={site.aboutPhoto.src}
                      alt={pick(site.aboutPhoto.alt)}
                      fill
                      sizes="(min-width: 1024px) 34vw, 90vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="halftone absolute inset-0 flex items-end bg-yellow p-4" role="img" aria-label={t.about.photoPending}>
                      <span
                        aria-hidden="true"
                        className="display absolute inset-0 flex items-center justify-center text-[clamp(8rem,20vw,16rem)] leading-none text-ink"
                      >
                        {site.initials}
                      </span>
                      <span className="meta relative bg-ink px-2 py-1 text-yellow">{t.about.photoPending}</span>
                    </div>
                  )}
                </div>
              </div>
              <figcaption className="hand mt-2 flex justify-between px-1 text-2xl">
                <span>{site.firstName}</span>
                <span>{pick(site.country)}</span>
              </figcaption>
              <span aria-hidden="true" className="absolute -top-4 left-8 h-8 w-24 -rotate-6 bg-yellow/80" />
              <span aria-hidden="true" className="absolute -bottom-3 right-6 h-8 w-20 rotate-12 bg-yellow/80" />
            </div>
          </figure>

          <div className="lg:col-span-7">
            <p data-reveal="up" className="text-[clamp(1.75rem,3.1vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em]">
              <Rich text={t.about.lead} />
            </p>

            <div data-reveal="stagger" className="mt-10 grid gap-6 text-[1.05rem] leading-relaxed text-muted md:grid-cols-2 md:gap-x-10">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl data-reveal="stagger" className="mt-12 border-t-2 border-ink">
              {rows.map(([term, value, pending]) => (
                <div key={term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-rule py-3.5 md:grid-cols-[11rem_1fr]">
                  <dt className="meta pt-1 text-muted">{term}</dt>
                  <dd className={`sign text-[0.95rem] ${pending ? "opacity-40" : ""}`}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Interests as bus tickets */}
        <div className="mt-28 md:mt-36">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p data-reveal="up" className="display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
              {t.about.interestsLabel}
            </p>
            <Note arrow="down-left" arrowPosition="after" className="text-3xl" arrowClassName="w-16 translate-y-4">
              {t.about.interestsNote}
            </Note>
          </div>
          <PhotoTickets />
          <ul data-reveal="stagger" className="mt-20 flex md:mt-28 flex-wrap gap-4 md:gap-5">
            {site.interests.map((interest, index) => {
              const Icon = icons[interest.id];
              return (
                <li
                  key={interest.id}
                  className={`ticket group relative flex min-w-[13rem] flex-1 items-stretch transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-2 hover:rotate-0 ${ticketStyles[index % ticketStyles.length]}`}
                >
                  <div className="flex flex-1 flex-col justify-between gap-5 p-4 md:p-5">
                    <div className="meta flex items-center justify-between opacity-70">
                      <span>Nº {String(index + 1).padStart(3, "0")}</span>
                      <span>{site.initials}·{site.route}</span>
                    </div>
                    <div
                      className={`relative aspect-[4/3] overflow-hidden ring-2 sm:aspect-[4/5] ring-current ${
                        interest.photo.fit === "contain" ? "halftone bg-yellow" : "bg-ink"
                      }`}
                    >
                      <Image
                        src={interest.photo.src}
                        alt={pick(interest.photo.alt)}
                        fill
                        sizes="(min-width: 1024px) 15vw, (min-width: 640px) 40vw, 80vw"
                        style={{ objectPosition: interest.photo.position }}
                        className={`transition-transform duration-[1200ms] ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.06] ${
                          interest.photo.fit === "contain" ? "object-contain p-3" : "object-cover"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="display text-4xl leading-none">{pick(interest.label)}</p>
                      <p className="hand mt-1 text-xl opacity-80">{pick(interest.note)}</p>
                    </div>
                  </div>
                  <div className="flex w-16 items-center justify-center border-l-2 border-dashed border-current/40">
                    <Icon className="size-7 transition-transform duration-500 group-hover:scale-125" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
