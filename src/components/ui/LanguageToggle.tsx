"use client";

import { locales } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div role="group" aria-label={t.a11y.language} className={`meta flex items-center ${className}`}>
      {locales.map((code, index) => (
        <span key={code} className="flex items-center">
          {index > 0 ? (
            <span aria-hidden="true" className="px-1.5 text-faint">
              /
            </span>
          ) : null}
          <button
            type="button"
            lang={code}
            aria-pressed={locale === code}
            onClick={() => setLocale(code)}
            className={`py-2 transition-colors duration-300 ${
              locale === code ? "text-ink" : "text-faint hover:text-muted"
            }`}
          >
            {code.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
