"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { mailtoHref, site, whatsappHref } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { MaskedLines } from "@/components/ui/MaskedLines";

export function Contact() {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const whatsapp = whatsappHref();

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="shell pb-16 pt-28 md:pt-40">
      <p className="meta border-t border-line pt-5 text-muted">
        <span className="text-faint">(05)</span> {t.contact.label}
      </p>

      <h2
        id="contact-title"
        data-reveal="lines"
        className="display mt-10 text-[clamp(3.25rem,11vw,12rem)] leading-[0.84]"
      >
        <MaskedLines lines={t.contact.title} lineClassNames={["", "pl-[0.5em] text-lime"]} />
      </h2>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-x-6">
        <div data-reveal="up" className="md:col-span-8">
          <a
            href={mailtoHref}
            className="group inline-flex max-w-full items-center gap-3 md:gap-5"
          >
            <span className="display link-draw break-all pb-1 text-[clamp(1.75rem,5vw,4.75rem)] leading-none tracking-[-0.03em] [background-size:0%_2px] hover:[background-size:100%_2px]">
              {site.email}
            </span>
            <ArrowUpRight
              className="size-8 shrink-0 text-lime transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-1 group-hover:translate-x-1 md:size-14"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </a>
          <div className="meta mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
            >
              {copied ? <Check className="size-3.5 text-lime" /> : <Copy className="size-3.5" />}
              <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
            </button>
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-draw text-muted hover:text-ink">
                {t.contact.whatsapp}
              </a>
            ) : null}
          </div>
        </div>

        <p data-reveal="up" className="max-w-sm text-[1.02rem] leading-relaxed text-muted md:col-span-4">
          {t.contact.note}
        </p>
      </div>

      <div className="mt-24 md:mt-32">
        <p className="meta text-faint">{t.contact.socials}</p>
        <ul data-reveal="stagger" className="mt-4 grid border-t border-line sm:grid-cols-3">
          {site.socials.map((social) => (
            <li key={social.label} className="border-b border-line sm:border-r sm:last:border-r-0 sm:[&:not(:first-child)]:pl-6">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-6 pr-6"
              >
                <span>
                  <span className="display block text-3xl leading-none transition-colors duration-300 group-hover:text-lime">
                    {social.label}
                  </span>
                  <span className="meta mt-2 block text-faint">{social.handle}</span>
                </span>
                <ArrowUpRight
                  className="size-5 text-muted transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="sr-only">{t.a11y.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
