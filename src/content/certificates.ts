import type { Localized } from "@/i18n/config";

export type Certificate = {
  id: string;
  title: Localized;
  issuer: string;
  /** ISO date shown on the certificate; absent when it carries none. */
  date?: string;
  /** Original file, opened in a new tab. */
  file: string;
  preview: { src: string; width: number; height: number };
};

const dir = "/Certificados";

/** Certificates in public/Certificados, newest first. Only data printed on each one. */
export const certificates: Certificate[] = [
  {
    id: "linux-essentials",
    title: { es: "Linux Essentials", en: "Linux Essentials" },
    issuer: "Cisco Networking Academy · NDG",
    date: "2026-11-04",
    file: `${dir}/linux-essentials.pdf`,
    preview: { src: `${dir}/preview/linux-essentials.webp`, width: 1210, height: 935 },
  },
  {
    id: "desarrollo-con-ia",
    title: { es: "Iniciación al desarrollo con IA", en: "Introduction to AI development" },
    issuer: "mouredev · BIG school",
    date: "2026-10-28",
    file: `${dir}/desarrollo-con-ia.jpeg`,
    preview: { src: `${dir}/preview/desarrollo-con-ia.webp`, width: 1280, height: 941 },
  },
  {
    id: "linux-unhatched",
    title: { es: "Linux Unhatched", en: "Linux Unhatched" },
    issuer: "Cisco Networking Academy · NDG · UNICAH",
    date: "2026-06-01",
    file: `${dir}/linux-unhatched.pdf`,
    preview: { src: `${dir}/preview/linux-unhatched.webp`, width: 1421, height: 963 },
  },
  {
    id: "networking-basics",
    title: { es: "Conceptos básicos de redes", en: "Networking Basics" },
    issuer: "Cisco Networking Academy",
    date: "2025-10-06",
    file: `${dir}/networking-basics.pdf`,
    preview: { src: `${dir}/preview/networking-basics.webp`, width: 1421, height: 963 },
  },
  {
    id: "prompt-design-vertex-ai",
    title: { es: "Prompt Design in Vertex AI", en: "Prompt Design in Vertex AI" },
    issuer: "Google Cloud · Skill badge",
    file: `${dir}/prompt-design-vertex-ai.png`,
    preview: { src: `${dir}/preview/prompt-design-vertex-ai.webp`, width: 1080, height: 760 },
  },
];
