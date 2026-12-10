"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { mailtoHref, site, whatsappHref } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { Note } from "@/components/ui/Note";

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
    <section
      id="contact"
      data-theme="dark"
      data-stop="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden pb-20 pt-28 md:pt-40"
    >
      <div className="shell">
        <div data-reveal="up" className="meta flex items-center gap-3">
          <span className="sign badge px-2 py-1 text-[0.8rem] tracking-normal">P05</span>
          <span>
            {t.route.stop} 05 <span className="text-muted">— {t.contact.label}</span>
          </span>
          <span className="h-px flex-1 bg-rule" />
        </div>

        <h2
          id="contact-title"
          data-reveal="lines"
          className="display mt-10 text-[clamp(4.5rem,14.5vw,15rem)] leading-[0.8]"
        >
          <MaskedLines lines={t.contact.title} lineClassNames={["", "pl-[0.4em]"]} />
        </h2>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <div data-reveal="up" className="relative lg:col-span-8">
            <Note
              arrow="down-left"
              arrowPosition="after"
              className="absolute -top-14 right-0 hidden text-3xl text-yellow md:inline-flex lg:right-[10%]"
              arrowClassName="w-16 translate-y-6"
            >
              {t.contact.handNote}
            </Note>
            <a href={mailtoHref} className="group flex items-center gap-4 bg-yellow px-5 py-6 text-ink transition-colors duration-500 hover:bg-ivory md:px-8 md:py-8">
              <span className="display min-w-0 flex-1 text-[clamp(2rem,4.6vw,4.75rem)] normal-case leading-none [overflow-wrap:anywhere]">{site.email}</span>
              <ArrowUpRight
                className="size-10 shrink-0 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-1 group-hover:translate-x-1 md:size-16"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
            <div className="meta mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-yellow"
              >
                {copied ? <Check className="size-4 text-yellow" /> : <Copy className="size-4" />}
                <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
              </button>
              {whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-draw font-semibold hover:text-yellow">
                  {t.contact.whatsapp}
                </a>
              ) : null}
            </div>
          </div>

          <p data-reveal="up" className="max-w-sm text-lg leading-relaxed text-muted lg:col-span-4">
            {t.contact.note}
          </p>
        </div>

        <div className="mt-24 md:mt-32">
          <p className="meta text-muted">{t.contact.socials}</p>
          <ul data-reveal="stagger" className="mt-4 grid border-t-2 border-ivory sm:grid-cols-3">
            {site.socials.map((social) => (
              <li key={social.label} className="border-b border-rule sm:border-r sm:last:border-r-0 sm:[&:not(:first-child)]:pl-6">
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-6 pr-6">
                  <span>
                    <span className="display block text-5xl leading-none transition-colors duration-300 group-hover:text-yellow">
                      {social.label}
                    </span>
                    <span className="meta mt-2 block text-muted">{social.handle}</span>
                  </span>
                  <ArrowUpRight
                    className="size-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-yellow"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="sr-only">{t.a11y.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
