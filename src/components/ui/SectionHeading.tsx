"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { MaskedLines } from "./MaskedLines";

type Props = {
  index: string;
  label: string;
  title: readonly string[];
  id?: string;
  /** Short text beside the title on large screens. */
  aside?: React.ReactNode;
  /** Annotation or graphic placed over the title. */
  children?: React.ReactNode;
};

/** Section opener styled as a bus-stop sign: stop badge, label, rule and a monumental title. */
export function SectionHeading({ index, label, title, id, aside, children }: Props) {
  const { t } = useLocale();

  return (
    <header className="relative">
      <div data-reveal="up" className="meta flex items-center gap-3">
        <span className="sign badge px-2 py-1 text-[0.8rem] tracking-normal">P{index}</span>
        <span>
          {t.route.stop} {index} <span className="text-muted">— {label}</span>
        </span>
        <span className="h-px flex-1 bg-rule" />
        <span className="hidden text-muted sm:inline">
          {t.route.label} 504
        </span>
      </div>

      <div className="mt-8 grid items-end gap-8 md:mt-10 lg:grid-cols-12">
        <h2
          id={id}
          data-reveal="lines"
          className={`display text-[clamp(min(3.75rem,14vw),10.5vw,11.5rem)] leading-[0.82] ${aside ? "lg:col-span-9" : "lg:col-span-12"}`}
        >
          <MaskedLines lines={title} lineClassNames={["", "pl-[0.6em]"]} />
        </h2>
        {aside ? (
          <div data-reveal="up" className="max-w-xs text-[0.98rem] leading-relaxed text-muted lg:col-span-3 lg:pb-4">
            {aside}
          </div>
        ) : null}
      </div>
      {children}
    </header>
  );
}
