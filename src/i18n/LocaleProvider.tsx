"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { defaultLocale, isLocale, type Locale, type Localized } from "./config";
import { dictionaries, type Dictionary } from "./dictionaries";

const STORAGE_KEY = "og-locale";
const listeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // localStorage can be unavailable (private mode, blocked cookies).
  }
  // Spanish is always the default; English only when the visitor chooses it.
  return defaultLocale;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    memoryLocale = readLocale();
    onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function writeLocale(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore: the choice still applies for this visit through the listeners below.
  }
  memoryLocale = locale;
  listeners.forEach((listener) => listener());
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  pick: <T>(value: Localized<T>) => T;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    () => (memoryLocale ??= readLocale()),
    () => defaultLocale,
  );

  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
    // Only the home page title is translated here; project pages keep their own metadata.
    if (pathname !== "/") return;
    const title = dictionaries[locale].meta.title;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    // Next.js writes the static (Spanish) metadata title after hydration; keep ours on top.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale, pathname]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
      pick: (localized) => localized[locale],
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside <LocaleProvider>");
  return context;
}
