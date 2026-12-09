"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { LocalTime } from "@/components/ui/LocalTime";

export function Footer() {
  const { t, pick } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="shell">
      <div className="meta grid grid-cols-2 gap-y-4 border-t border-line py-6 text-muted md:grid-cols-4">
        <p suppressHydrationWarning>
          © {year} {site.name}
        </p>
        <p className="text-right md:text-left">
          {pick(site.country)} · <LocalTime />
        </p>
        <p className="hidden md:block">{t.footer.built}</p>
        <a href="#top" className="group col-span-2 flex items-center gap-2 justify-self-start hover:text-ink md:col-span-1 md:justify-self-end">
          {t.footer.top}
          <ArrowUp className="size-3.5 transition-transform duration-500 group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
