"use client";

import { processSteps, services } from "@/content/services";
import { useLocale } from "@/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pad = (value: number) => String(value).padStart(2, "0");

export function Services() {
  const { t, pick } = useLocale();

  return (
    <section id="services" aria-labelledby="services-title" className="shell py-28 md:py-40">
      <SectionHeading id="services-title" index="04" label={t.services.label} title={t.services.title} />

      <ol className="mt-16 md:mt-24">
        {services.map((service, index) => (
          <li
            key={service.id}
            data-reveal="up"
            className="group relative grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-x-6 md:py-14"
          >
            {/* Lime rule that draws across the row on hover. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100"
            />
            <span className="meta text-faint transition-colors duration-500 group-hover:text-lime md:col-span-1">
              {pad(index + 1)}
            </span>
            <h3 className="display text-[clamp(2.5rem,5.2vw,5.25rem)] leading-[0.9] transition-transform duration-700 ease-[var(--ease-expo)] md:col-span-6 md:group-hover:translate-x-3">
              {pick(service.title)}
            </h3>
            <div className="md:col-span-5">
              <p className="max-w-lg text-[1.02rem] leading-relaxed text-muted">{pick(service.description)}</p>
              <ul className="meta mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-ink">
                {pick(service.deliverables).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-faint">
                      ↳
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 border-t border-line pt-6">
        <p className="meta text-muted">{t.services.processLabel}</p>
        <ol data-reveal="stagger" className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={pick(step.title)} className="bg-bg py-6 pr-6 lg:py-0 lg:pl-6 lg:first:pl-0">
              <p className="meta text-lime">{pad(index + 1)}</p>
              <p className="display mt-4 text-3xl leading-none">{pick(step.title)}</p>
              <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-muted">{pick(step.description)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
