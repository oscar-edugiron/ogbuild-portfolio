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

  /**
   * TODO(oscar): fotografía SIN FONDO para el hero (PNG o WebP con transparencia, vertical,
   * recomendado 1200×1500 o mayor). Guárdala en /public/oscar-cutout.png y descomenta.
   */
  heroCutout: null as Photo | null,
  // heroCutout: { src: "/oscar-cutout.png", width: 1200, height: 1500, alt: { es: "Oscar Girón", en: "Oscar Girón" } },

  /** TODO(oscar): foto editorial para "Sobre mí" (/public/oscar-about.jpg, vertical 4:5). */
  aboutPhoto: null as Photo | null,
  // aboutPhoto: { src: "/oscar-about.jpg", width: 1200, height: 1500, alt: { es: "Oscar Girón trabajando", en: "Oscar Girón at work" } },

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
