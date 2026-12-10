"use client";

import { skillGroups } from "@/content/skills";
import { Certificates } from "@/components/skills/Certificates";
import { useLocale } from "@/i18n/LocaleProvider";
import { Marquee } from "@/components/ui/Marquee";
import { Note } from "@/components/ui/Note";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  const { t, pick } = useLocale();

  return (
    <section
      id="skills"
      data-theme="dark"
      data-stop="skills"
      aria-labelledby="skills-title"
      className="night-grid relative overflow-hidden py-28 md:py-40"
    >
      <div className="shell">
        <SectionHeading id="skills-title" index="03" label={t.skills.label} title={t.skills.title}>
          <Note
            arrow="down-left"
            arrowPosition="after"
            className="absolute -bottom-6 right-0 hidden text-3xl text-yellow md:inline-flex"
            arrowClassName="w-16 translate-y-5"
          >
            {t.skills.note}
          </Note>
        </SectionHeading>
      </div>

      <div className="mt-16 border-t border-rule md:mt-24">
        {skillGroups.map((group, index) => (
          <div key={group.id} data-reveal="up" className="group border-b border-rule">
            <div className="shell flex items-center gap-4 pt-5">
              <span className="meta text-yellow">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="meta text-muted">{pick(group.label)}</h3>
            </div>

            {/* Moving row for motion-friendly visitors; a static, wrapping list otherwise. */}
            <Marquee
              items={group.items}
              reverse={index % 2 === 1}
              duration={28 + group.items.length * 3}
              className="py-3 motion-reduce:hidden"
              itemClassName="display text-[clamp(3rem,8vw,8rem)] leading-[0.95] transition-colors duration-300 group-hover:text-yellow"
            />
            <ul className="shell hidden flex-wrap gap-x-6 gap-y-1 py-4 motion-reduce:flex">
              {group.items.map((item) => (
                <li key={item} className="display text-5xl">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Certificates />
    </section>
  );
}
