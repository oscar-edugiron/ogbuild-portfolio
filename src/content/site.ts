import type { Localized } from "@/i18n/config";

/**
 * Datos personales del sitio.
 * Única fuente de verdad para los datos personales y de contacto.
 */

export type SocialLink = {
  id: "github" | "linkedin" | "instagram";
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
  /** Photo printed on the ticket; `contain` for cut-out images with transparency. */
  photo: Photo & { fit?: "cover" | "contain"; position?: string };
};

/** A photo with its story, shown as a ticket in «Fuera del código». */
export type LifePhoto = Photo & {
  id: string;
  title: Localized;
  text: Localized;
};

/**
 * Public address of the site, used only on the server (metadata, sitemap, robots):
 * 1. NEXT_PUBLIC_SITE_URL, once the ogbuild.dev domain is active;
 * 2. on Vercel, the project's production address (or the preview deployment's own);
 * 3. locally, the dev server.
 */
const vercelHost =
  process.env.VERCEL_ENV === "production" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const site = {
  name: "Oscar Girón",
  firstName: "Oscar",
  lastName: "Girón",
  initials: "OG",
  /** Marca profesional (el nombre del hero sigue siendo el personal). */
  brand: "OG.BUILD",
  /** Número de la "ruta" del sitio: 504 es el código telefónico de Honduras. */
  route: "504",

  /** URL pública del sitio (ver `siteUrl` arriba y .env.example). */
  url: siteUrl.replace(/\/+$/, ""),
  /** Dominio elegido para el portafolio (todavía sin activar). */
  domain: "ogbuild.dev",


  /** Contacto: única fuente de verdad para correo, teléfono, WhatsApp y redes. */
  email: "oscareduardogironcorrales@gmail.com",
  /** Teléfono tal como se muestra. */
  phone: "+504 3349-4284",
  /** Número internacional sin "+" ni espacios (tel: y WhatsApp). */
  phoneE164: "50433494284",

  country: { es: "Honduras", en: "Honduras" } satisfies Localized,
  timeZone: "America/Tegucigalpa",

  university: "Universidad Católica de Honduras" as string | null,

  /** Muestra el indicador "Disponible para proyectos" en el hero. */
  availableForWork: true,

  /** Fotografía sin fondo (PNG transparente) que se integra con el nombre en el hero. */
  heroCutout: {
    src: "/assets/personal/hero-oscar.webp",
    width: 1086,
    height: 1448,
    alt: { es: "Oscar Girón", en: "Oscar Girón" },
  } as Photo | null,

  /** Retrato editorial para "Sobre mí". */
  aboutPhoto: {
    src: "/assets/personal/portrait-oscar.webp",
    width: 1086,
    height: 1448,
    alt: { es: "Retrato de Oscar Girón", en: "Portrait of Oscar Girón" },
  } as Photo | null,

  /** Foto horizontal trabajando, usada en el manifiesto. */
  deskPhoto: {
    src: "/assets/personal/developer-oscar.webp",
    width: 1672,
    height: 941,
    alt: {
      es: "Oscar Girón programando frente a dos monitores",
      en: "Oscar Girón coding in front of two monitors",
    },
  } as Photo | null,

  /** Fotos de «Fuera del código» (WebP, proporción original 4:3). */
  lifePhotos: [
    {
      id: "buses",
      src: "/assets/personal/buses.webp",
      width: 1448,
      height: 1086,
      alt: {
        es: "Bus de dos pisos amarillo y azul en un estudio oscuro",
        en: "Yellow and blue double-decker coach in a dark studio",
      },
      title: { es: "Mi pasión por los buses", en: "My passion for buses" },
      text: {
        es: "Desde siempre me han llamado la atención los buses, sus diseños, sus colores y las rutas que conectan diferentes lugares.",
        en: "Buses have always caught my eye: their designs, their colours and the routes that connect different places.",
      },
    },
    {
      id: "setup",
      src: "/assets/personal/setup.webp",
      width: 1448,
      height: 1086,
      alt: {
        es: "Escritorio con dos monitores, teclado iluminado y ratón",
        en: "Desk with two monitors, a backlit keyboard and a mouse",
      },
      title: { es: "Mi espacio de trabajo", en: "My workspace" },
      text: {
        es: "Aquí es donde las ideas toman forma. Entre dos monitores, líneas de código y muchas horas de aprendizaje.",
        en: "This is where ideas take shape. Between two monitors, lines of code and many hours of learning.",
      },
    },
  ] satisfies LifePhoto[],

  interests: [
    {
      id: "buses",
      label: { es: "Buses", en: "Buses" },
      note: { es: "rutas y diseño", en: "routes & design" },
      photo: {
        src: "/assets/personal/buses.webp",
        width: 1448,
        height: 1086,
        position: "35% 50%",
        alt: { es: "Bus de dos pisos amarillo y azul", en: "Yellow and blue double-decker coach" },
      },
    },
    {
      id: "food",
      label: { es: "Comida", en: "Food" },
      note: { es: "siempre hay hambre", en: "always hungry" },
      photo: {
        src: "/assets/interests/comida.webp",
        width: 960,
        height: 720,
        alt: { es: "Plato de sopa de res con elote, yuca y tortillas", en: "Bowl of beef soup with corn, cassava and tortillas" },
      },
    },
    {
      id: "tech",
      label: { es: "Tecnología", en: "Tech" },
      note: { es: "lo nuevo primero", en: "new stuff first" },
      photo: {
        src: "/assets/interests/tecnologia.webp",
        width: 960,
        height: 960,
        fit: "contain",
        alt: { es: "Gabinete de computadora abierto", en: "Open computer case" },
      },
    },
    {
      id: "gym",
      label: { es: "Gimnasio", en: "Gym" },
      note: { es: "disciplina diaria", en: "daily discipline" },
      photo: {
        src: "/assets/interests/gimnasio.webp",
        width: 720,
        height: 960,
        position: "50% 25%",
        alt: { es: "Oscar Girón en el gimnasio", en: "Oscar Girón at the gym" },
      },
    },
    {
      id: "code",
      label: { es: "Programación", en: "Coding" },
      note: { es: "ideas → software", en: "ideas → software" },
      photo: {
        src: "/assets/interests/programacion.webp",
        width: 960,
        height: 720,
        position: "40% 50%",
        alt: { es: "Monitor con código en un editor", en: "Monitor showing code in an editor" },
      },
    },
  ] satisfies Interest[],

  socials: [
    { id: "github", label: "GitHub", handle: "@oscar-edugiron", href: "https://github.com/oscar-edugiron" },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "/in/oscar-girón",
      href: "https://www.linkedin.com/in/oscar-gir%C3%B3n-366906416/",
    },
    { id: "instagram", label: "Instagram", handle: "@oscar_edugiron", href: "https://www.instagram.com/oscar_edugiron/" },
  ] satisfies SocialLink[],
} as const;

/** CV descargable (public/cv). */
export const cv = { href: "/cv/CV-Oscar-Giron.pdf", fileName: "CV-Oscar-Giron.pdf", size: "PDF · 73 KB" } as const;

export const whatsappHref = `https://wa.me/${site.phoneE164}`;
export const telHref = `tel:+${site.phoneE164}`;
export const mailtoHref = `mailto:${site.email}`;

/** True once NEXT_PUBLIC_SITE_URL points at the live domain: only then may search engines index. */
/** Only production is indexed: Vercel previews and local builds ask search engines to stay away. */
export const hasPublicUrl = Boolean(process.env.NEXT_PUBLIC_SITE_URL) || process.env.VERCEL_ENV === "production";
