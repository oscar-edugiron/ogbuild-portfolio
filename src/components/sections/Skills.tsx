"use client";

import { skillGroups } from "@/content/skills";
import { useLocale } from "@/i18n/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  const { t, pick } = useLocale();

  return (
    <section id="skills" aria-labelledby="skills-title" className="shell py-28 md:py-40">
      <SectionHeading id="skills-title" index="03" label={t.skills.label} title={t.skills.title} />

      <div className="mt-16 border-t border-line md:mt-24">
        {skillGroups.map((group, index) => (
          <div
            key={group.id}
            data-reveal="up"
            className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-x-6 md:py-10"
          >
            <p className="meta text-muted md:col-span-3">
              <span className="text-faint">{String(index + 1).padStart(2, "0")} — </span>
              {pick(group.label)}
            </p>
            <ul className="display flex flex-wrap gap-x-[0.5em] gap-y-1 text-[clamp(2rem,4.4vw,4.25rem)] leading-[1] md:col-span-9">
              {group.items.map((item, itemIndex) => (
                <li key={item} className="flex items-baseline">
                  <span className="cursor-default transition-colors duration-300 hover:text-lime">{item}</span>
                  {itemIndex < group.items.length - 1 ? (
                    <span aria-hidden="true" className="em-serif pl-[0.3em] text-faint">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
