import type { Localized } from "@/i18n/config";

/**
 * Proyectos del portafolio.
 *
 * Para agregar un proyecto nuevo, añade un objeto al arreglo `projects`.
 * - `slug` debe ser único y en kebab-case.
 * - `image` es opcional: sin imagen se muestra un placeholder diseñado según `kind`.
 *   Guarda las imágenes en /public/projects/ (recomendado 1600×1000, .jpg o .webp).
 * - `links` vacíos muestran "Enlace pendiente".
 * - `featured: false` lo oculta de la sección de destacados sin borrarlo.
 */

export type ProjectKind = "web" | "mobile" | "system";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  /** Línea corta: tipo de producto · sector. */
  category: Localized;
  summary: Localized;
  /** Tecnologías confirmadas. Deja el arreglo vacío si aún no quieres mostrarlas. */
  stack: string[];
  /** TODO(oscar): año de realización, p. ej. "2025". */
  year?: string;
  image?: { src: string; alt: Localized };
  links: { live?: string; repo?: string };
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "alma-de-roseth",
    title: "Alma de Roseth",
    kind: "web",
    category: {
      es: "Sitio web · Bisutería artesanal",
      en: "Website · Handmade jewelry",
    },
    summary: {
      es: "Sitio web para una marca de bisutería artesanal, pensado para mostrar sus piezas con cuidado y facilitar el contacto con sus clientes.",
      en: "Website for a handmade jewelry brand, designed to showcase its pieces with care and make it easy for customers to get in touch.",
    },
    stack: [], // TODO(oscar): tecnologías usadas.
    links: {}, // TODO(oscar): { live: "https://..." }
    featured: true,
  },
  {
    slug: "llc-academy",
    title: "LLC Academy",
    kind: "web",
    category: {
      es: "Sitio web · Academia",
      en: "Website · Academy",
    },
    summary: {
      es: "Sitio web para una academia: presenta su propuesta educativa y reúne la información que necesitan los futuros estudiantes.",
      en: "Website for an academy: it presents its educational offer and gathers the information prospective students need.",
    },
    stack: [], // TODO(oscar): tecnologías usadas.
    links: {},
    featured: true,
  },
  {
    slug: "alma-de-roseth-app",
    title: "Alma de Roseth App",
    kind: "mobile",
    category: {
      es: "App Android · Inventario y ventas",
      en: "Android app · Inventory & sales",
    },
    summary: {
      es: "Aplicación Android para gestionar el inventario y registrar las ventas de Alma de Roseth desde el teléfono.",
      en: "Android app to manage inventory and record sales for Alma de Roseth right from the phone.",
    },
    stack: ["Android"], // TODO(oscar): lenguaje (Kotlin / Java), base de datos, etc.
    links: {},
    featured: true,
  },
  {
    slug: "la-lupe",
    title: "La LUPE",
    kind: "system",
    category: {
      es: "Sistema administrativo",
      en: "Admin system",
    },
    summary: {
      es: "Sistema administrativo desarrollado con Laravel para organizar la operación interna del negocio desde un solo lugar.",
      en: "Admin system built with Laravel to organize the business's internal operations from a single place.",
    },
    stack: ["Laravel", "PHP"],
    links: {},
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
