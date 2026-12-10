"use client";

import { ArrowUp } from "lucide-react";
import { mailtoHref, site, telHref, whatsappHref } from "@/content/site";
import { AnimatedLogo } from "@/components/brand/AnimatedLogo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { useLocale } from "@/i18n/LocaleProvider";
import { LocalTime } from "@/components/ui/LocalTime";

export function Footer() {
  const { t, pick } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="relative overflow-hidden">
      <div className="shell">
        {/* Brand sign-off: the full OG.BUILD lock-up, interactive like the navbar logo. */}
        <div className="grid gap-12 border-t border-rule pb-14 pt-16 md:pt-24 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="relative lg:col-span-7">
            <p className="hand absolute -top-14 left-0 -rotate-3 md:-top-16 text-[clamp(1.5rem,2.6vw,2.4rem)] text-ivory">{t.footer.end}</p>
            <AnimatedLogo
              variant="full"
              label={`${site.brand} — ${t.manifesto.tape}`}
              className="w-full max-w-3xl cursor-pointer text-yellow [--og-flash:#F5F2E9] [--og-paper:#111111]"
            />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
            <ul className="flex gap-3">
              {site.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} ${t.a11y.newTab}`}
                    className="grid size-12 place-items-center border-2 border-ivory/40 transition-colors duration-300 hover:border-yellow hover:bg-yellow hover:text-ink"
                  >
                    <SocialIcon id={social.id} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="meta flex flex-col gap-2 normal-case lg:items-end">
              <li>
                <a href={mailtoHref} className="link-draw hover:text-yellow">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={telHref} className="link-draw hover:text-yellow">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-yellow">
                  WhatsApp<span className="sr-only"> {t.a11y.newTab}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="meta grid grid-cols-2 gap-y-4 border-t border-rule py-6 md:grid-cols-4">
          <p suppressHydrationWarning>
            © {year} {site.name} · {site.brand}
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
    </footer>
  );
}
