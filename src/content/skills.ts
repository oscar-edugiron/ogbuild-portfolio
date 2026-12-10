import type { Localized } from "@/i18n/config";

/**
 * Tecnologías agrupadas por área. Sin niveles ni porcentajes a propósito.
 * Las de backend, móvil y nube salen de tus proyectos; revisa el resto. TODO(oscar)
 */

export type SkillGroup = {
  id: string;
  label: Localized;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    label: { es: "Backend", en: "Backend" },
    items: ["PHP", "Laravel", "Composer", "MySQL", "Node.js"],
  },
  {
    id: "mobile",
    label: { es: "Móvil", en: "Mobile" },
    items: ["Java", "Android Studio", "XML", "SQLite"],
  },
  {
    id: "frontend",
    label: { es: "Frontend", en: "Frontend" },
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "GSAP"],
  },
  {
    id: "cloud",
    label: { es: "Nube y datos", en: "Cloud & data" },
    items: ["AWS Textract", "JSON", "NPM", "Git"],
  },
];
