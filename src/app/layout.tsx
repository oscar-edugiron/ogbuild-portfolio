import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders, Caveat, Geist_Mono } from "next/font/google";
import { site } from "@/content/site";
import { dictionaries } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-shoulders",
  axes: ["opsz"],
  display: "swap",
  // Next.js has no metric overrides for this family; skip the generated fallback.
  adjustFontFallback: false,
});

const sans = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});

const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const { meta } = dictionaries.es;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: meta.title,
  description: meta.description,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: meta.title,
    description: meta.description,
    siteName: site.name,
    locale: "es_HN",
    alternateLocale: ["en_US"],
    // TODO(oscar): añade /public/og.jpg (1200×630) y descomenta.
    // images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
};

export const viewport: Viewport = {
  themeColor: "#141414",
};

/** Runs before paint: enables intro animations only when motion is allowed. */
const motionScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${hand.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
