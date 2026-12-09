import type { Localized } from "@/i18n/config";

/**
 * Tecnologías agrupadas por área. Sin niveles ni porcentajes a propósito.
 * TODO(oscar): revisa la lista y deja solo lo que realmente usas.
 */

export type SkillGroup = {
  id: string;
  label: Localized;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: { es: "Frontend", en: "Frontend" },
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "GSAP"],
  },
  {
    id: "backend",
    label: { es: "Backend", en: "Backend" },
    items: ["PHP", "Laravel", "SQL"],
  },
  {
    id: "mobile",
    label: { es: "Móvil", en: "Mobile" },
    items: ["Android"],
  },
  {
    id: "tools",
    label: { es: "Herramientas", en: "Tools" },
    items: ["Git", "GitHub"],
  },
];
