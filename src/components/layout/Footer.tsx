"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { LocalTime } from "@/components/ui/LocalTime";

export function Footer() {
  const { t, pick } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="relative overflow-hidden">
      <div className="shell">
        <div className="meta grid grid-cols-2 gap-y-4 border-t border-rule py-6 md:grid-cols-4">
          <p suppressHydrationWarning>
            © {year} {site.name}
          </p>
          <p className="text-right md:text-left">
            {pick(site.country)} · <LocalTime />
          </p>
          <p className="hidden text-muted md:block">{t.footer.built}</p>
          <a
            href="#top"
            className="group col-span-2 flex items-center gap-2 justify-self-start font-semibold hover:text-yellow md:col-span-1 md:justify-self-end"
          >
            {t.footer.top}
            <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>

      {/* Monumental sign-off, cropped by the bottom edge. */}
      <div aria-hidden="true" className="relative select-none">
        <p className="hand absolute left-[8%] top-[18%] z-10 -rotate-6 text-[clamp(1.5rem,3vw,3rem)] text-ivory">
          {t.footer.end}
        </p>
        <p
          data-parallax="0.12"
          className="display -mb-[0.2em] text-center text-[clamp(10rem,52vw,48rem)] leading-[0.78] text-yellow"
        >
          {site.initials}
        </p>
      </div>
    </footer>
  );
}
