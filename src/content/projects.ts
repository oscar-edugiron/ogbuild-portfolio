import type { Localized } from "@/i18n/config";

/**
 * Proyectos del portafolio.
 *
 * Para agregar uno, añade un objeto al arreglo `projects` (el orden es el de la página).
 * - `slug` único y en kebab-case.
 * - `primary: true` lo muestra como proyecto principal a gran tamaño (solo uno).
 * - `image` opcional: sin imagen se dibuja un placeholder según `kind`.
 *   Guarda las imágenes en /public/projects/ e indica su ancho y alto reales.
 * - `image.concept: true` marca la imagen como visualización conceptual
 *   (una propuesta de diseño, no una captura de la interfaz implementada).
 * - `stack` y `links` solo con datos confirmados: lo vacío no se muestra.
 * - `featured: false` lo oculta sin borrarlo.
 */

export type ProjectKind = "web" | "mobile" | "system" | "automation";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  concept?: boolean;
};

/** Demo video of a project. Silent screen recordings, so they never play sound on their own. */
export type ProjectVideo = {
  /** Lightest first: the browser plays the first format it supports. */
  sources: { src: string; type: string }[];
  /** Length shown on the cover, e.g. "0:50". */
  duration: string;
  width: number;
  height: number;
  /** Short note under the player. */
  caption: Localized;
};

export type Project = {
  slug: string;
  title: string;
  /** Cliente o institución, si aplica. */
  client?: string;
  kind: ProjectKind;
  category: Localized;
  summary: Localized;
  /** Funciones clave, cortas. */
  highlights: Localized<string[]>;
  /** Tecnologías confirmadas. Vacío = no se muestra. */
  stack: string[];
  year?: string;
  image?: ProjectImage;
  links: { live?: string; repo?: string };
  /** Video demostrativo; la portada es la captura principal (`image`). */
  video?: ProjectVideo;
  featured: boolean;
  primary?: boolean;
};

const shot = (file: string, es: string, en: string): ProjectImage => ({
  src: `/projects/${file}`,
  width: 1672,
  height: 941,
  alt: { es, en },
});

export const projects: Project[] = [
  {
    slug: "tesoreria-iher",
    title: "Tesorería IHER",
    kind: "system",
    category: { es: "Sistema de tesorería institucional", en: "Institutional treasury system" },
    summary: {
      es: "Sistema integral de tesorería para el Instituto Hondureño de Educación por Radio.",
      en: "Comprehensive treasury system for the Honduran Institute of Radio Education (IHER).",
    },
    highlights: {
      es: [
        "Gestión de estudiantes",
        "Matrículas",
        "Pagos y recibos",
        "Control de mora",
        "Reportes financieros",
        "Cierres anuales",
        "Gestión de subsedes",
      ],
      en: [
        "Student management",
        "Enrollments",
        "Payments and receipts",
        "Overdue balance control",
        "Financial reports",
        "Annual closings",
        "Branch management",
      ],
    },
    stack: [],
    image: shot(
      "tesoreria-iher.webp",
      "Panel de tesorería del IHER con matrícula, cobros y saldos",
      "IHER treasury dashboard with enrollment, payments and balances",
    ),
    links: {},
    featured: true,
    primary: true,
  },
  {
    slug: "digitalizar-sar",
    title: "Digitalizar SAR",
    kind: "automation",
    category: { es: "Automatización · OCR", en: "Automation · OCR" },
    summary: {
      es: "Sistema de digitalización de facturas mediante reconocimiento óptico de caracteres. Carga imágenes JPG y PNG, extrae la información fiscal con AWS Textract, genera archivos JSON y automatiza el llenado de campos en el validador de documentos fiscales del SAR.",
      en: "Invoice digitization system using optical character recognition. It uploads JPG and PNG images, extracts tax data with AWS Textract, generates JSON files and automatically fills in the fields of the SAR tax document validator.",
    },
    highlights: {
      es: ["Carga de imágenes JPG y PNG", "Extracción con AWS Textract", "Salida en JSON", "Llenado automático en el validador del SAR"],
      en: ["JPG and PNG uploads", "Extraction with AWS Textract", "JSON output", "Automatic filling of the SAR validator"],
    },
    stack: ["AWS Textract", "OCR", "JSON"],
    image: shot("digitalizar-sar.webp", "Interfaz de Digitalizar SAR", "Digitalizar SAR interface"),
    links: {},
    featured: true,
  },
  {
    slug: "alma-de-roseth-web",
    title: "Alma de Roseth Web",
    kind: "web",
    category: { es: "Sitio web · Bisutería artesanal", en: "Website · Handmade jewelry" },
    summary: {
      es: "Sitio web para el emprendimiento de bisutería artesanal de mi mamá. Presenta sus colecciones de aretes, pulseras, collares y argollas con una experiencia visual cálida y elegante.",
      en: "Website for my mom's handmade jewelry business. It presents her collections of earrings, bracelets, necklaces and rings through a warm, elegant visual experience.",
    },
    highlights: {
      es: ["Aretes", "Pulseras", "Collares", "Argollas"],
      en: ["Earrings", "Bracelets", "Necklaces", "Rings"],
    },
    stack: [],
    image: shot("alma-de-roseth.webp", "Sitio web de Alma de Roseth", "Alma de Roseth website"),
    links: { live: "https://almaderoseth.com" },
    video: {
      sources: [
        { src: "/videos/alma-de-roseth-web.webm", type: "video/webm" },
        { src: "/videos/alma-de-roseth-web.mp4", type: "video/mp4" },
      ],
      duration: "0:50",
      width: 1920,
      height: 1080,
      caption: {
        es: "Recorrido por el sitio: portada, colecciones, piezas destacadas e historia de la marca.",
        en: "A walk through the site: home, collections, featured pieces and the brand story.",
      },
    },
    featured: true,
  },
  {
    slug: "alma-de-roseth-app",
    title: "Alma de Roseth App",
    kind: "mobile",
    category: { es: "App Android · Inventario y ventas", en: "Android app · Inventory & sales" },
    summary: {
      es: "Aplicación Android para gestionar el inventario y las ventas del emprendimiento familiar.",
      en: "Android app to manage the inventory and sales of the family business.",
    },
    highlights: {
      es: [
        "Productos y categorías",
        "Control de existencias",
        "Registro de ventas",
        "Descuentos",
        "Métodos de pago",
        "Reportes",
        "Alertas de stock",
      ],
      en: [
        "Products and categories",
        "Stock control",
        "Sales records",
        "Discounts",
        "Payment methods",
        "Reports",
        "Stock alerts",
      ],
    },
    stack: ["Java", "XML", "SQLite", "Android Studio"],
    image: shot("roseth-app.webp", "App móvil de Alma de Roseth", "Alma de Roseth mobile app"),
    links: {},
    featured: true,
  },
  {
    slug: "bodega-pro",
    title: "Bodega Pro",
    kind: "system",
    category: { es: "Sistema de inventario y operaciones", en: "Inventory & operations system" },
    summary: {
      es: "Sistema de gestión de inventario y operaciones comerciales.",
      en: "Inventory and business operations management system.",
    },
    highlights: {
      es: [
        "Productos",
        "Categorías",
        "Proveedores",
        "Compras y ventas",
        "Clientes",
        "Usuarios",
        "Reportes",
        "Control de stock",
        "Fechas de vencimiento",
        "Bitácora",
      ],
      en: [
        "Products",
        "Categories",
        "Suppliers",
        "Purchases and sales",
        "Customers",
        "Users",
        "Reports",
        "Stock control",
        "Expiration dates",
        "Audit log",
      ],
    },
    stack: [],
    image: shot("bodega-pro.webp", "Panel de control de inventario de Bodega Pro", "Bodega Pro inventory dashboard"),
    links: {},
    featured: true,
  },
  {
    slug: "renta-car",
    title: "Renta Car",
    kind: "system",
    category: { es: "Sistema web · Alquiler de vehículos", en: "Web system · Car rental" },
    summary: {
      es: "Sistema web para administrar operaciones de alquiler de vehículos: oficinas, flotas, clientes, contratos, disponibilidad, devoluciones y recargos por retrasos.",
      en: "Web system to manage car rental operations: offices, fleets, customers, contracts, availability, returns and late fees.",
    },
    highlights: {
      es: ["Oficinas", "Flotas", "Clientes", "Contratos", "Disponibilidad", "Devoluciones", "Recargos por retrasos"],
      en: ["Offices", "Fleets", "Customers", "Contracts", "Availability", "Returns", "Late fees"],
    },
    stack: ["Laravel", "PHP", "MySQL"],
    image: shot("rentacar.webp", "Sistema Renta Car", "Renta Car system"),
    links: {},
    featured: true,
  },
  {
    slug: "language-learning-center",
    title: "Language Learning Center",
    kind: "web",
    category: { es: "Sitio web · Academia de inglés", en: "Website · English academy" },
    summary: {
      es: "Sitio web para una academia de inglés de Choluteca, Honduras. Presenta sus programas educativos, niveles, cursos, precios e información de inscripción.",
      en: "Website for an English academy in Choluteca, Honduras. It presents its programs, levels, courses, prices and enrollment information.",
    },
    highlights: {
      es: ["Programas educativos", "Niveles", "Cursos", "Precios", "Inscripción"],
      en: ["Programs", "Levels", "Courses", "Prices", "Enrollment"],
    },
    stack: [],
    image: shot("llc.webp", "Sitio web de Language Learning Center", "Language Learning Center website"),
    links: { live: "https://oscar-edugiron.github.io/Pagina_LLC/index.html" },
    featured: true,
  },
];

/** Internal case-study route of a project. */
export const projectPath = (project: Pick<Project, "slug">) => `/proyectos/${project.slug}`;

export const featuredProjects = projects.filter((project) => project.featured);
export const primaryProject = featuredProjects.find((project) => project.primary) ?? featuredProjects[0];
export const secondaryProjects = featuredProjects.filter((project) => project !== primaryProject);
