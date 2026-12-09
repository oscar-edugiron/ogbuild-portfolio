import type { Localized } from "@/i18n/config";

export type Service = {
  id: string;
  title: Localized;
  description: Localized;
  deliverables: Localized<string[]>;
};

export const services: Service[] = [
  {
    id: "web",
    title: { es: "Desarrollo web", en: "Web development" },
    description: {
      es: "Sitios web y landing pages a medida, rápidos y responsive, diseñados para presentar tu marca con claridad y convertir visitas en contactos.",
      en: "Custom websites and landing pages, fast and responsive, designed to present your brand clearly and turn visits into inquiries.",
    },
    deliverables: {
      es: ["Diseño a medida", "Responsive", "SEO técnico", "Rendimiento"],
      en: ["Custom design", "Responsive", "Technical SEO", "Performance"],
    },
  },
  {
    id: "mobile",
    title: { es: "Aplicaciones móviles", en: "Mobile apps" },
    description: {
      es: "Aplicaciones Android que digitalizan tareas del día a día como inventario, ventas o registro de clientes, con interfaces simples de usar.",
      en: "Android apps that digitize everyday tasks such as inventory, sales or customer records, with interfaces that are simple to use.",
    },
    deliverables: {
      es: ["Android", "Interfaz intuitiva", "Gestión de datos", "Soporte de publicación"],
      en: ["Android", "Intuitive UI", "Data management", "Release support"],
    },
  },
  {
    id: "systems",
    title: { es: "Sistemas administrativos", en: "Admin systems" },
    description: {
      es: "Plataformas web a medida para gestionar inventario, usuarios, reportes y procesos internos, pensadas para crecer con tu negocio.",
      en: "Custom web platforms to manage inventory, users, reports and internal processes, built to grow with your business.",
    },
    deliverables: {
      es: ["Paneles de control", "Roles y permisos", "Reportes", "Bases de datos"],
      en: ["Dashboards", "Roles & permissions", "Reports", "Databases"],
    },
  },
];

export type ProcessStep = { title: Localized; description: Localized };

export const processSteps: ProcessStep[] = [
  {
    title: { es: "Descubrir", en: "Discover" },
    description: {
      es: "Entender tu objetivo, tus usuarios y el alcance real del proyecto.",
      en: "Understand your goal, your users and the real scope of the project.",
    },
  },
  {
    title: { es: "Diseñar", en: "Design" },
    description: {
      es: "Definir la estructura y la interfaz antes de escribir código.",
      en: "Define structure and interface before writing code.",
    },
  },
  {
    title: { es: "Desarrollar", en: "Build" },
    description: {
      es: "Código limpio y mantenible, con avances que puedes revisar.",
      en: "Clean, maintainable code, with progress you can review.",
    },
  },
  {
    title: { es: "Lanzar", en: "Launch" },
    description: {
      es: "Publicación, pruebas finales y entrega de todo lo necesario.",
      en: "Deployment, final testing and handover of everything you need.",
    },
  },
];
