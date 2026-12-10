"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { mailtoHref, site } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { AnimatedLogo } from "@/components/brand/AnimatedLogo";
import { useLocale } from "@/i18n/LocaleProvider";
import { useSectionAt, type SectionTheme } from "@/lib/useSectionAt";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

export const sections = ["work", "about", "skills", "services", "contact"] as const;

const themeClasses: Record<SectionTheme, { bar: string; text: string; logo: string }> = {
  light: { bar: "bg-ivory/90", text: "text-ink", logo: "text-ink" },
  dark: { bar: "bg-ink/90", text: "text-ivory", logo: "text-yellow [--og-flash:#F5F2E9]" },
  yellow: { bar: "bg-yellow/90", text: "text-ink", logo: "text-ink [--og-flash:#F5F2E9]" },
};

/** `home` = on the one-page portfolio; elsewhere, section links point back to it. */
export function Navbar({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme } = useSectionAt(36);

  // Hide while scrolling down, reveal when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > last && y > 320);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll and listen for Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const visible = open || !hidden;
  const colors = open ? themeClasses.yellow : themeClasses[theme];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-[var(--ease-expo)] ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${colors.text} ${scrolled && !open ? `${colors.bar} backdrop-blur-sm` : "bg-transparent"}`}
      >
        <nav className="shell flex h-16 items-center justify-between md:h-[4.5rem]" aria-label={t.a11y.mainNav}>
          <a href={home ? "#top" : "/"} className="group flex items-center gap-4" aria-label={`${site.brand} · ${site.name} — ${t.a11y.home}`}>
            <AnimatedLogo variant="compact" className={`h-8 w-auto transition-colors duration-500 md:h-9 ${colors.logo}`} />
            <span className="meta hidden leading-tight lg:block">
              {site.name}
              <br />
              <span className="opacity-60">
                {t.route.label} {site.route}
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {sections.map((id, index) => (
              <li key={id}>
                <a href={`${base}#${id}`} className="group meta flex items-baseline gap-1.5">
                  <span className="opacity-50 transition-opacity group-hover:opacity-100">0{index + 1}</span>
                  <span className="link-draw pb-0.5 font-semibold">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <LanguageToggle />
            <button
              type="button"
              className="-mr-2 p-2 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-6" strokeWidth={2} /> : <Menu className="size-6" strokeWidth={2} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        data-theme="yellow"
        className={`halftone fixed inset-0 z-40 flex flex-col pt-20 transition-[clip-path] duration-700 ease-[var(--ease-expo)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="shell mt-4 flex-1 border-t-2 border-ink">
          {sections.map((id, index) => (
            <li key={id} className="border-b-2 border-ink">
              <a href={`${base}#${id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-3">
                <span className="display text-6xl leading-none">{t.nav[id]}</span>
                <span className="meta">
                  {t.route.stop} 0{index + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="shell meta flex items-center justify-between pb-8">
          <a href={mailtoHref} className="min-w-0 truncate normal-case">
            {site.email}
          </a>
          <span className="flex shrink-0 items-center gap-4">
            {site.socials.map((social) => (
              <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} ${t.a11y.newTab}`}>
                <SocialIcon id={social.id} className="size-5" />
              </a>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}
