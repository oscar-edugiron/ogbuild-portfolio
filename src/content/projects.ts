import type { Localized } from "@/i18n/config";

/**
 * Proyectos del portafolio.
 *
 * Para agregar uno, añade un objeto al arreglo `projects` (el orden es el de la página).
 * - `slug` único y en kebab-case.
 * - `primary: true` lo muestra como proyecto principal a gran tamaño (solo uno).
 * - `image` opcional: sin imagen se dibuja un placeholder según `kind`.
 *   Guarda las imágenes en /public/projects/ (recomendado 16:9, p. ej. 1672×941).
 * - `featured: false` lo oculta sin borrarlo.
 */

export type ProjectKind = "web" | "mobile" | "system" | "automation";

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
  /** TODO(oscar): año de realización, p. ej. "2025". */
  year?: string;
  image?: { src: string; alt: Localized };
  links: { live?: string; repo?: string };
  featured: boolean;
  primary?: boolean;
};

export const projects: Project[] = [
  {
    slug: "tesoreria-iher",
    title: "Tesorería IHER",
    kind: "system",
    category: {
      es: "Sistema de tesorería institucional",
      en: "Institutional treasury system",
    },
    summary: {
      es: "Sistema integral de tesorería para el Instituto Hondureño de Educación por Radio. Permite gestionar estudiantes, pagos, matrículas, mora, cierres anuales y las operaciones de la tesorería institucional.",
      en: "Comprehensive treasury system for the Honduran Institute of Radio Education (IHER). It manages students, payments, enrollments, overdue balances, annual closings and the institution's treasury operations.",
    },
    highlights: {
      es: ["Estudiantes", "Pagos", "Matrículas", "Mora", "Cierres anuales", "Operaciones de tesorería"],
      en: ["Students", "Payments", "Enrollments", "Overdue balances", "Annual closings", "Treasury operations"],
    },
    stack: [], // TODO(oscar): tecnologías usadas.
    image: { src: "/projects/tesoreria-iher.png", alt: { es: "Panel de tesorería del IHER con matrícula, cobros y saldos", en: "IHER treasury dashboard with enrollment, payments and balances" } },
    links: {},
    featured: true,
    primary: true,
  },
  {
    slug: "digitalizacion-sar",
    title: "Digitalización SAR",
    kind: "automation",
    category: {
      es: "Automatización · Extracción de facturas",
      en: "Automation · Invoice extraction",
    },
    summary: {
      es: "Carga facturas en JPG y PNG, extrae sus datos con AWS Textract y genera archivos JSON. Además abre el navegador y completa automáticamente los campos del formulario de validación del SAR.",
      en: "Uploads JPG and PNG invoices, extracts their data with AWS Textract and generates JSON files. It also opens the browser and automatically fills in the fields of the SAR validation form.",
    },
    highlights: {
      es: ["Carga JPG / PNG", "Extracción con Textract", "Exportación JSON", "Autocompletado del formulario SAR"],
      en: ["JPG / PNG upload", "Textract extraction", "JSON export", "SAR form autofill"],
    },
    stack: ["AWS Textract", "JSON"], // TODO(oscar): lenguaje y herramienta de automatización.
    image: { src: "/projects/digitalizar-sar.png", alt: { es: "Interfaz de Digitalización SAR", en: "Digitalización SAR interface" } },
    links: {},
    featured: true,
  },
  {
    slug: "alma-de-roseth",
    title: "Alma de Roseth",
    kind: "web",
    category: {
      es: "Sitio web · Bisutería artesanal",
      en: "Website · Handmade jewelry",
    },
    summary: {
      es: "Página web para un emprendimiento hondureño de bisutería artesanal que presenta sus aretes, pulseras, collares y argollas.",
      en: "Website for a Honduran handmade jewelry business, showcasing its earrings, bracelets, necklaces and hoops.",
    },
    highlights: {
      es: ["Aretes", "Pulseras", "Collares", "Argollas"],
      en: ["Earrings", "Bracelets", "Necklaces", "Hoops"],
    },
    stack: [], // TODO(oscar): tecnologías usadas.
    image: { src: "/projects/alma-de-roseth.png", alt: { es: "Sitio web de Alma de Roseth", en: "Alma de Roseth website" } },
    links: { live: "https://almaderoseth.com/" },
    featured: true,
  },
  {
    slug: "alma-de-roseth-app",
    title: "Alma de Roseth App Móvil",
    kind: "mobile",
    category: {
      es: "App Android · Inventario",
      en: "Android app · Inventory",
    },
    summary: {
      es: "Aplicación móvil Android para administrar el inventario de productos de bisutería artesanal.",
      en: "Android mobile app to manage the inventory of handmade jewelry products.",
    },
    highlights: {
      es: ["Inventario", "Productos", "Base de datos local"],
      en: ["Inventory", "Products", "Local database"],
    },
    stack: ["Android Studio", "Java", "XML", "SQLite"],
    image: { src: "/projects/roseth-app.png", alt: { es: "App móvil de Alma de Roseth", en: "Alma de Roseth mobile app" } },
    links: {},
    featured: true,
  },
  {
    slug: "rentacar",
    title: "RentaCar",
    kind: "system",
    category: {
      es: "Sistema web · Alquiler de vehículos",
      en: "Web system · Car rental",
    },
    summary: {
      es: "Sistema web para gestionar alquileres de vehículos, oficinas, flotas, clientes, contratos, disponibilidad, devoluciones y recargos por retrasos.",
      en: "Web system to manage vehicle rentals, offices, fleets, customers, contracts, availability, returns and late-return fees.",
    },
    highlights: {
      es: ["Flotas y oficinas", "Contratos", "Disponibilidad", "Devoluciones y recargos"],
      en: ["Fleets & offices", "Contracts", "Availability", "Returns & late fees"],
    },
    stack: ["Laravel", "PHP 8.3+", "Composer", "MySQL 8+", "Node.js", "NPM"],
    image: { src: "/projects/rentacar.png", alt: { es: "Sistema RentaCar", en: "RentaCar system" } },
    links: {},
    featured: true,
  },
  {
    slug: "llc",
    title: "LLC",
    kind: "web",
    category: {
      es: "Sitio web · Academia de inglés",
      en: "Website · English academy",
    },
    summary: {
      es: "Sitio web para LLC, una academia de idiomas dedicada a la enseñanza del inglés.",
      en: "Website for LLC, a language academy dedicated to teaching English.",
    },
    highlights: {
      es: ["Academia de idiomas", "Inglés", "Sitio institucional"],
      en: ["Language academy", "English", "Institutional site"],
    },
    stack: [], // TODO(oscar): tecnologías usadas.
    image: { src: "/projects/LLC.png", alt: { es: "Sitio web de LLC", en: "LLC website" } },
    links: {}, // TODO(oscar): { live: "https://..." }
    featured: true,
  },
  {
    slug: "bodega-pro",
    title: "Bodega Pro",
    kind: "system",
    category: { es: "Sistema de gestión · Inventario", en: "Management system · Inventory" },
    summary: {
      es: "Sistema de gestión de inventario para controlar productos, categorías, proveedores, ventas y compras, con alertas de bajo stock.",
      en: "Inventory management system to track products, categories, suppliers, sales and purchases, with low-stock alerts.",
    },
    highlights: {
      es: ["Control de inventario", "Ventas y compras", "Alertas de bajo stock", "Reportes y bitácora"],
      en: ["Inventory control", "Sales & purchases", "Low-stock alerts", "Reports & audit log"],
    },
    // TODO(oscar): tecnologías usadas.
    stack: [],
    image: {
      src: "/projects/bodega-pro.png",
      alt: { es: "Panel de control de inventario de Bodega Pro", en: "Bodega Pro inventory dashboard" },
    },
    links: {},
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const primaryProject = featuredProjects.find((project) => project.primary) ?? featuredProjects[0];
export const secondaryProjects = featuredProjects.filter((project) => project !== primaryProject);
