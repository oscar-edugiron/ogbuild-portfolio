"use client";

import Image from "next/image";
import { site, type LifePhoto } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";

type Variant = {
  /** Frame colours of the pass. */
  frame: string;
  /** Hand-placed tilt and where the pass sits on the editorial grid. */
  place: string;
  parallax?: string;
};

const variants: Variant[] = [
  { frame: "bg-yellow text-ink", place: "-rotate-1 lg:col-span-7" },
  { frame: "bg-ink text-ivory", place: "rotate-1 lg:col-span-5 lg:col-start-8 lg:mt-44", parallax: "0.08" },
];

/** «Fuera del código» photos, printed as Ruta 504 boarding passes. */
export function PhotoTickets() {
  return (
    <div className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
      {site.lifePhotos.map((photo, index) => (
        <PhotoTicket key={photo.id} photo={photo} index={index} variant={variants[index % variants.length]} />
      ))}
    </div>
  );
}

function PhotoTicket({ photo, index, variant }: { photo: LifePhoto; index: number; variant: Variant }) {
  const { pick, locale } = useLocale();
  const number = String(index + 1).padStart(3, "0");
  const dark = variant.frame.includes("bg-ink");

  return (
    <div className={variant.place} data-parallax={variant.parallax}>
      <figure
        className={`group relative p-3 shadow-[0_18px_40px_-24px_rgb(17_17_17/0.55)] ring-2 ring-ink transition-[rotate,translate] duration-700 ease-[var(--ease-expo)] motion-safe:hover:-translate-y-1.5 motion-safe:hover:rotate-0 md:p-4 ${variant.frame}`}
        aria-labelledby={`life-${photo.id}-title`}
      >
        {/* Header of the pass */}
        <div className="meta flex items-center gap-3 pb-3 text-[0.68rem]">
          <span className={`px-1.5 py-0.5 ${dark ? "bg-yellow text-ink" : "bg-ink text-yellow"}`}>Nº {number}</span>
          <span aria-hidden="true" className="h-px flex-1 border-t-2 border-dashed border-current opacity-40" />
          <span>
            {site.initials}·{site.route}
          </span>
        </div>

        {/* The photo, always visible, at its own proportions */}
        <div data-reveal="clip" className="relative overflow-hidden bg-ink">
          <div data-clip-inner>
            <Image
              src={photo.src}
              alt={pick(photo.alt)}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full transition-transform duration-[1200ms] ease-[var(--ease-expo)] motion-safe:group-hover:scale-[1.045]"
            />
          </div>
          <span aria-hidden="true" className="stripes absolute bottom-0 left-0 h-2 w-1/3" />
        </div>

        {/* Perforated tear line with the two notches of a ticket */}
        <div aria-hidden="true" className="relative -mx-3 my-4 h-6 overflow-hidden md:-mx-4">
          <span className="absolute -left-3 top-0 size-6 rounded-full bg-ivory ring-2 ring-ink" />
          <span className="absolute -right-3 top-0 size-6 rounded-full bg-ivory ring-2 ring-ink" />
          <span className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-current opacity-50" />
        </div>

        {/* The stub: title and story */}
        <figcaption className="grid gap-4 px-1 pb-1 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-6">
          <div>
            <p id={`life-${photo.id}-title`} className="display text-[clamp(2rem,3.4vw,3rem)] leading-[0.92]">
              {pick(photo.title)}
            </p>
            <p lang={locale} className="mt-3 max-w-[46ch] text-[1.02rem] leading-relaxed opacity-85">
              {pick(photo.text)}
            </p>
          </div>
          <div aria-hidden="true" className="flex items-end gap-3 sm:flex-col sm:items-end">
            <span className="barcode block h-10 w-24 sm:h-12" />
            <span className="meta text-[0.62rem] opacity-60">
              {site.route}-{number}
            </span>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
