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

export type Portrait = { src: string; alt: Localized };

export const site = {
  name: "Óscar Girón",
  firstName: "Óscar",
  lastName: "Girón",
  initials: "OG",

  // TODO(oscar): dominio final del portafolio (se usa para metadatos y Open Graph).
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

  // TODO(oscar): coloca tu foto en /public/portrait.jpg y descomenta.
  portrait: null as Portrait | null,
  // portrait: { src: "/portrait.jpg", alt: { es: "Retrato de Óscar Girón", en: "Portrait of Óscar Girón" } },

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
