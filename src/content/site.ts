import type { Localized } from "@/i18n/config";

/**
 * Datos personales del sitio.
 * Única fuente de verdad para los datos personales y de contacto.
 */

export type SocialLink = {
  id: "github" | "linkedin" | "instagram";
  label: string;
  /** Usuario o texto corto que se muestra junto a la red. */
  handle: string;
  href: string;
};

export type Photo = { src: string; alt: Localized; width: number; height: number };

export type Interest = {
  id: "buses" | "food" | "tech" | "gym" | "code";
  label: Localized;
  note: Localized;
};

export const site = {
  name: "Oscar Girón",
  firstName: "Oscar",
  lastName: "Girón",
  initials: "OG",
  /** Marca profesional (el nombre del hero sigue siendo el personal). */
  brand: "OG.BUILD",
  /** Número de la "ruta" del sitio: 504 es el código telefónico de Honduras. */
  route: "504",

  /**
   * URL pública del sitio (metadatos, Open Graph, sitemap y robots).
   * En producción se define con NEXT_PUBLIC_SITE_URL=https://ogbuild.dev (ver .env.example).
   * Sin la variable se usa la dirección local, así no se publica un dominio que aún no está activo.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),
  /** Dominio elegido para el portafolio (todavía sin activar). */
  domain: "ogbuild.dev",


  /** Contacto: única fuente de verdad para correo, teléfono, WhatsApp y redes. */
  email: "oscareduardogironcorrales@gmail.com",
  /** Teléfono tal como se muestra. */
  phone: "+504 3349-4284",
  /** Número internacional sin "+" ni espacios (tel: y WhatsApp). */
  phoneE164: "50433494284",

  country: { es: "Honduras", en: "Honduras" } satisfies Localized,
  timeZone: "America/Tegucigalpa",

  university: "Universidad Católica de Honduras" as string | null,

  /** Muestra el indicador "Disponible para proyectos" en el hero. */
  availableForWork: true,

  /** Fotografía sin fondo (PNG transparente) que se integra con el nombre en el hero. */
  heroCutout: {
    src: "/assets/personal/hero-oscar.png",
    width: 1086,
    height: 1448,
    alt: { es: "Oscar Girón", en: "Oscar Girón" },
  } as Photo | null,

  /** Retrato editorial para "Sobre mí". */
  aboutPhoto: {
    src: "/assets/personal/portrait-oscar.png",
    width: 1086,
    height: 1448,
    alt: { es: "Retrato de Oscar Girón", en: "Portrait of Oscar Girón" },
  } as Photo | null,

  /** Foto horizontal trabajando, usada en el manifiesto. */
  deskPhoto: {
    src: "/assets/personal/developer-oscar.png",
    width: 1672,
    height: 941,
    alt: {
      es: "Oscar Girón programando frente a dos monitores",
      en: "Oscar Girón coding in front of two monitors",
    },
  } as Photo | null,

  interests: [
    { id: "buses", label: { es: "Buses", en: "Buses" }, note: { es: "rutas y diseño", en: "routes & design" } },
    { id: "food", label: { es: "Comida", en: "Food" }, note: { es: "siempre hay hambre", en: "always hungry" } },
    { id: "tech", label: { es: "Tecnología", en: "Tech" }, note: { es: "lo nuevo primero", en: "new stuff first" } },
    { id: "gym", label: { es: "Gimnasio", en: "Gym" }, note: { es: "disciplina diaria", en: "daily discipline" } },
    { id: "code", label: { es: "Programación", en: "Coding" }, note: { es: "ideas → software", en: "ideas → software" } },
  ] satisfies Interest[],

  socials: [
    { id: "github", label: "GitHub", handle: "@oscar-edugiron", href: "https://github.com/oscar-edugiron" },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "/in/oscar-girón",
      href: "https://www.linkedin.com/in/oscar-gir%C3%B3n-366906416/",
    },
    { id: "instagram", label: "Instagram", handle: "@oscar_edugiron", href: "https://www.instagram.com/oscar_edugiron/" },
  ] satisfies SocialLink[],
} as const;

export const whatsappHref = `https://wa.me/${site.phoneE164}`;
export const telHref = `tel:+${site.phoneE164}`;
export const mailtoHref = `mailto:${site.email}`;

/** True once NEXT_PUBLIC_SITE_URL points at the live domain: only then may search engines index. */
export const hasPublicUrl = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
