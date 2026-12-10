"use client";

import { processSteps, services } from "@/content/services";
import { useLocale } from "@/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pad = (value: number) => String(value).padStart(2, "0");

/** Services as a departure board: each row is a destination; hover flips it to black. */
export function Services() {
  const { t, pick } = useLocale();

  return (
    <section
      id="services"
      data-theme="yellow"
      data-stop="services"
      aria-labelledby="services-title"
      className="halftone relative overflow-hidden py-28 md:py-40"
    >
      <div className="shell">
        <SectionHeading id="services-title" index="04" label={t.services.label} title={t.services.title} />

        <ol className="mt-16 border-t-4 border-ink md:mt-24">
          {services.map((service, index) => (
            <li
              key={service.id}
              data-reveal="up"
              className="group relative grid gap-6 border-b-2 border-ink px-0 py-8 transition-colors duration-300 hover:bg-ink hover:text-yellow md:grid-cols-12 md:gap-x-8 md:px-6 md:py-10"
            >
              <span className="sign flex h-12 w-16 items-center justify-center bg-ink text-xl text-yellow transition-colors duration-300 group-hover:bg-yellow group-hover:text-ink md:col-span-1">
                {pad(index + 1)}
              </span>
              <h3 className="display text-[clamp(2.75rem,5.6vw,5.5rem)] leading-[0.98] md:col-span-6">
                {pick(service.title)}
              </h3>
              <div className="md:col-span-5">
                <p className="max-w-lg text-[1.05rem] leading-relaxed">{pick(service.description)}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {pick(service.deliverables).map((item) => (
                    <li
                      key={item}
                      className="meta border-2 border-current px-2 py-1 font-semibold"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {/* Process as stops along a line */}
        <div className="mt-24 md:mt-32">
          <p data-reveal="up" className="display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
            {t.services.processLabel}
          </p>
          <div className="relative mt-12">
            <svg
              aria-hidden="true"
              className="absolute left-0 right-0 top-[7px] hidden h-1 w-full lg:block"
              preserveAspectRatio="none"
              viewBox="0 0 100 2"
            >
              <path data-draw d="M0 1 H100" stroke="#141414" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol data-reveal="stagger" className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {processSteps.map((step, index) => (
                <li key={pick(step.title)} className="relative">
                  <span className="block size-4 border-[3px] border-ink bg-yellow" />
                  <p className="meta mt-5">
                    {t.route.stop} {pad(index + 1)}
                  </p>
                  <p className="display mt-2 text-4xl leading-none">{pick(step.title)}</p>
                  <p className="mt-3 max-w-[18rem] leading-relaxed text-muted">{pick(step.description)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
