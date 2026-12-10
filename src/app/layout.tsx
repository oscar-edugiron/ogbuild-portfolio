import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders, Caveat, Geist_Mono } from "next/font/google";
import { hasPublicUrl, site } from "@/content/site";
import { dictionaries } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { IntroSplash } from "@/components/brand/IntroSplash";
import { INTRO_KEY } from "@/components/brand/intro";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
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
  robots: hasPublicUrl ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    title: meta.title,
    description: meta.description,
    siteName: `${site.brand} · ${site.name}`,
    locale: "es_HN",
    alternateLocale: ["en_US"],
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.brand} — Ideas en movimiento` }],
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

/**
 * Runs before paint: enables intro animations only when motion is allowed, and the
 * OG.BUILD splash only on the first visit.
 */
const motionScript = `try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');try{if(!localStorage.getItem('${INTRO_KEY}'))d.classList.add('intro')}catch(e){}}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      // Smooth scrolling is for in-page anchors only: Next.js switches it off while it
      // moves to the top of a new page (Next 16 no longer does this without the attribute).
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${hand.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <IntroSplash />
        <LocaleProvider>{children}</LocaleProvider>
        <div className="grain" aria-hidden="true" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
