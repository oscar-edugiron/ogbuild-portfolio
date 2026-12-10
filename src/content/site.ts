import type { Localized } from "@/i18n/config";

/**
 * Datos personales del sitio.
 * Todo lo marcado con TODO(oscar) es un marcador temporal: reemplázalo con tus datos reales.
 */

export type SocialLink = {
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
  /** Número de la "ruta" del sitio: 504 es el código telefónico de Honduras. */
  route: "504",

  // TODO(oscar): dominio final del portafolio (metadatos y Open Graph).
  url: "https://example.com",

  // TODO(oscar): correo de contacto real.
  email: "tucorreo@ejemplo.com",

  // TODO(oscar): número en formato internacional sin "+" ni espacios, p. ej. "504XXXXXXXX".
  whatsapp: null as string | null,

  country: { es: "Honduras", en: "Honduras" } satisfies Localized,
  timeZone: "America/Tegucigalpa",

  // TODO(oscar): nombre de tu universidad (o null para mostrar "pendiente").
  university: null as string | null,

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

  // TODO(oscar): enlaces reales a tus redes.
  socials: [
    { label: "GitHub", handle: "@usuario", href: "#" },
    { label: "LinkedIn", handle: "/in/usuario", href: "#" },
    { label: "Instagram", handle: "@usuario", href: "#" },
  ] satisfies SocialLink[],
} as const;

export function whatsappHref(): string | null {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}` : null;
}

export const mailtoHref = `mailto:${site.email}`;
