"use client";

import { useLocale } from "@/i18n/LocaleProvider";

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#main"
      className="meta fixed left-4 top-4 z-[70] -translate-y-20 bg-lime px-4 py-3 text-lime-ink transition-transform focus:translate-y-0"
    >
      {t.a11y.skip}
    </a>
  );
}
