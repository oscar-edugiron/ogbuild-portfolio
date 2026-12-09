"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { mailtoHref, site } from "@/content/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

export const sections = ["work", "about", "skills", "services", "contact"] as const;

export function Navbar() {
  const { t, pick } = useLocale();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide while scrolling down, reveal when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > last && y > 240);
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-700 ease-[var(--ease-expo)] ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${scrolled && !open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"}`}
      >
        <nav className="shell flex h-16 items-center justify-between md:h-20" aria-label="Principal">
          <a href="#top" className="group flex items-end gap-1" aria-label={`${site.name} — ${t.a11y.home}`}>
            <span className="display text-[1.75rem] leading-none tracking-[-0.06em]">{site.initials}</span>
            <span className="mb-1 size-1.5 bg-lime transition-transform duration-500 group-hover:rotate-45" />
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {sections.map((id, index) => (
              <li key={id}>
                <a href={`#${id}`} className="group meta flex items-baseline gap-1.5 text-muted transition-colors hover:text-ink">
                  <span className="text-faint transition-colors group-hover:text-lime">0{index + 1}</span>
                  <span className="link-draw pb-0.5">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <LanguageToggle />
            <button
              type="button"
              className="-mr-2 p-2 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-bg pt-20 transition-[clip-path] duration-700 ease-[var(--ease-expo)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="shell mt-6 flex-1 border-t border-line">
          {sections.map((id, index) => (
            <li key={id} className="border-b border-line">
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4"
              >
                <span className="display text-5xl leading-none">{t.nav[id]}</span>
                <span className="meta text-faint">0{index + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="shell meta flex items-center justify-between pb-8 text-muted">
          <a href={mailtoHref}>{site.email}</a>
          <span>{pick(site.country)}</span>
        </div>
      </div>
    </>
  );
}
