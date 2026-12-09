import type { Locale } from "./config";

/**
 * Textos de la interfaz. Usa *asteriscos* para marcar palabras en serif itálica.
 * Los titulares son arreglos: cada elemento es una línea que se revela por separado.
 */

const es = {
  meta: {
    title: "Óscar Girón — Desarrollador de software",
    description:
      "Portafolio de Óscar Girón, desarrollador de software en Honduras. Sitios web, aplicaciones móviles y sistemas administrativos.",
  },
  a11y: {
    skip: "Saltar al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    home: "Inicio",
    newTab: "(se abre en una pestaña nueva)",
  },
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    skills: "Stack",
    services: "Servicios",
    contact: "Contacto",
  },
  hero: {
    available: "Disponible para proyectos freelance",
    edition: "Portafolio",
    role: "Desarrollador de software. Construyo *sitios web*, *apps móviles* y *sistemas administrativos* con atención al detalle.",
    study: "Estudiante de Ingeniería en Ciencias de la Computación.",
    ctaPrimary: "Hablemos",
    ctaWhatsapp: "WhatsApp",
    ctaWork: "Ver proyectos",
    localTime: "Hora local",
    scroll: "Desplaza",
    disciplines: "Web / Móvil / Sistemas",
  },
  work: {
    label: "Proyectos",
    title: ["Trabajo", "*seleccionado*"],
    intro:
      "Una selección de proyectos web, móviles y administrativos. Cada uno resuelve una necesidad concreta.",
    count: "proyectos",
    view: "Ver sitio",
    soon: "Pronto",
    linkPending: "Enlace pendiente",
    repo: "Código",
    imagePending: "Imagen pendiente",
    kinds: { web: "Web", mobile: "Móvil", system: "Sistema" },
  },
  about: {
    label: "Sobre mí",
    title: ["Código con", "*criterio*"],
    lead: "Soy Óscar, estudiante de Ingeniería en Ciencias de la Computación en Honduras. Me interesa construir software *útil, claro y bien hecho*.",
    paragraphs: [
      "Desarrollo páginas web, aplicaciones móviles y sistemas administrativos. Me gusta acompañar el proceso completo: entender la necesidad, diseñar la interfaz y llevarla a un código limpio y mantenible.",
      "Busco colaborar con negocios y equipos que necesiten una presencia digital sólida o herramientas que simplifiquen su trabajo, ya sea como freelance o como parte de un equipo.",
    ],
    portraitPending: "Foto pendiente",
    facts: {
      base: "Base",
      studies: "Formación",
      studiesValue: "Ing. en Ciencias de la Computación — en curso",
      university: "Universidad",
      focus: "Enfoque",
      focusValue: "Web · Móvil · Sistemas",
      status: "Estado",
      statusOpen: "Abierto a freelance y empleo",
    },
    pending: "Pendiente",
  },
  skills: {
    label: "Stack",
    title: ["Herramientas", "con las que *construyo*"],
  },
  services: {
    label: "Servicios",
    title: ["Lo que puedo", "*hacer por ti*"],
    processLabel: "Proceso",
  },
  contact: {
    label: "Contacto",
    title: ["¿Tienes un proyecto", "*en mente?*"],
    note: "Cuéntame sobre tu idea, tus plazos y lo que necesitas. Te respondo para conversar los siguientes pasos.",
    copy: "Copiar correo",
    copied: "Copiado",
    socials: "Redes",
    whatsapp: "Escríbeme por WhatsApp",
  },
  footer: {
    rights: "Todos los derechos reservados.",
    built: "Diseñado y desarrollado por Óscar Girón",
    top: "Volver arriba",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Óscar Girón — Software Developer",
    description:
      "Portfolio of Óscar Girón, a software developer based in Honduras. Websites, mobile apps and admin systems.",
  },
  a11y: {
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    home: "Home",
    newTab: "(opens in a new tab)",
  },
  nav: {
    work: "Work",
    about: "About",
    skills: "Stack",
    services: "Services",
    contact: "Contact",
  },
  hero: {
    available: "Available for freelance projects",
    edition: "Portfolio",
    role: "Software developer. I build *websites*, *mobile apps* and *admin systems* with attention to detail.",
    study: "Computer Science Engineering student.",
    ctaPrimary: "Let's talk",
    ctaWhatsapp: "WhatsApp",
    ctaWork: "View work",
    localTime: "Local time",
    scroll: "Scroll",
    disciplines: "Web / Mobile / Systems",
  },
  work: {
    label: "Work",
    title: ["Selected", "*work*"],
    intro: "A selection of web, mobile and admin projects. Each one solves a concrete need.",
    count: "projects",
    view: "Visit site",
    soon: "Soon",
    linkPending: "Link pending",
    repo: "Code",
    imagePending: "Image pending",
    kinds: { web: "Web", mobile: "Mobile", system: "System" },
  },
  about: {
    label: "About",
    title: ["Code with", "*intent*"],
    lead: "I'm Óscar, a Computer Science Engineering student in Honduras. I care about building software that is *useful, clear and well made*.",
    paragraphs: [
      "I build websites, mobile apps and admin systems. I like owning the whole process: understanding the need, designing the interface and turning it into clean, maintainable code.",
      "I'm looking to work with businesses and teams that need a solid digital presence or tools that simplify their work, either freelance or as part of a team.",
    ],
    portraitPending: "Photo pending",
    facts: {
      base: "Based in",
      studies: "Education",
      studiesValue: "Computer Science Engineering — in progress",
      university: "University",
      focus: "Focus",
      focusValue: "Web · Mobile · Systems",
      status: "Status",
      statusOpen: "Open to freelance and full-time roles",
    },
    pending: "Pending",
  },
  skills: {
    label: "Stack",
    title: ["Tools I", "*build with*"],
  },
  services: {
    label: "Services",
    title: ["What I can", "*do for you*"],
    processLabel: "Process",
  },
  contact: {
    label: "Contact",
    title: ["Have a project", "*in mind?*"],
    note: "Tell me about your idea, your timeline and what you need. I'll get back to you to talk through next steps.",
    copy: "Copy email",
    copied: "Copied",
    socials: "Social",
    whatsapp: "Message me on WhatsApp",
  },
  footer: {
    rights: "All rights reserved.",
    built: "Designed and built by Óscar Girón",
    top: "Back to top",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };
