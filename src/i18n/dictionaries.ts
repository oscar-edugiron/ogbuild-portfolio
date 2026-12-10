import type { Locale } from "./config";

/**
 * Textos de la interfaz. El español es el idioma por defecto.
 * - *asteriscos* marcan palabras resaltadas (subrayado amarillo o color de acento).
 * - Los titulares son arreglos: cada elemento es una línea que se revela por separado.
 */

const es = {
  meta: {
    title: "Oscar Girón — Desarrollador de software · Honduras",
    description:
      "Portafolio de Oscar Girón, desarrollador de software hondureño y estudiante de Ingeniería en Ciencias de la Computación. Sistemas administrativos, sitios web y aplicaciones móviles.",
  },
  a11y: {
    skip: "Saltar al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    home: "Inicio",
    mainNav: "Navegación principal",
    route: "Recorrido de la página",
    newTab: "(se abre en una pestaña nueva)",
  },
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    skills: "Stack",
    services: "Servicios",
    contact: "Contacto",
  },
  route: {
    label: "Ruta",
    stop: "Parada",
    next: "Próxima parada",
  },
  hero: {
    available: "Disponible para proyectos",
    role: "Desarrollador de software",
    study: "Estudiante de Ingeniería en Ciencias de la Computación",
    intro: "Diseño y desarrollo *sistemas administrativos*, sitios web y apps móviles que ponen las ideas en movimiento.",
    noteMe: "este soy yo",
    noteOrigin: "hecho en Honduras",
    photoPending: "Tu foto sin fondo va aquí",
    photoHint: "PNG transparente · vertical",
    ctaPrimary: "Hablemos",
    ctaWork: "Ver proyectos",
    scroll: "Desliza para arrancar",
    localTime: "Hora en Honduras",
  },
  manifesto: {
    tape: "Ideas en movimiento",
    stop: "Manifiesto",
    text: "Escribo código para que las ideas no se queden quietas. Tomo procesos que viven en papel, en hojas de cálculo o en la cabeza de alguien, y los convierto en software claro, rápido y útil.",
    note: "la idea de todo esto",
  },
  work: {
    label: "Proyectos",
    title: ["Rutas", "*recorridas*"],
    intro: "Sistemas, automatizaciones, sitios web y apps que resuelven necesidades reales.",
    primaryTag: "Proyecto principal",
    client: "Cliente",
    features: "Funciones",
    stack: "Tecnologías",
    stackPending: "Tecnologías por confirmar",
    more: "Más proyectos",
    view: "Visitar sitio",
    soon: "Pronto",
    linkPending: "Enlace pendiente",
    repo: "Código",
    imagePending: "Captura pendiente",
    kinds: { web: "Sitio web", mobile: "App móvil", system: "Sistema", automation: "Automatización" },
  },
  about: {
    label: "Sobre mí",
    title: ["El que", "*maneja*"],
    lead: "Soy Oscar Girón, desarrollador de software hondureño y estudiante de Ingeniería en Ciencias de la Computación. Me gusta convertir problemas concretos en *herramientas que la gente usa todos los días*.",
    paragraphs: [
      "He construido sistemas administrativos, automatizaciones con servicios en la nube, sitios web y aplicaciones Android. Disfruto el proceso completo: entender cómo funciona un negocio, diseñar la solución y llevarla a código mantenible.",
      "Busco proyectos freelance y oportunidades laborales donde pueda seguir aprendiendo y aportar desde el primer día.",
    ],
    interestsLabel: "Fuera del código",
    interestsNote: "lo que me mueve",
    photoPending: "Foto pendiente",
    facts: {
      base: "Base",
      studies: "Formación",
      studiesValue: "Ing. en Ciencias de la Computación — en curso",
      university: "Universidad",
      focus: "Enfoque",
      focusValue: "Sistemas · Web · Móvil · Automatización",
    },
    pending: "Pendiente",
  },
  skills: {
    label: "Stack",
    title: ["Caja de", "*herramientas*"],
    note: "y la lista sigue creciendo",
  },
  services: {
    label: "Servicios",
    title: ["¿A dónde", "*vamos?*"],
    processLabel: "Cómo trabajo",
  },
  contact: {
    label: "Contacto",
    title: ["¿Arrancamos", "tu *proyecto?*"],
    note: "Cuéntame tu idea, tus plazos y lo que necesitas. Te respondo para conversar los siguientes pasos.",
    copy: "Copiar correo",
    copied: "¡Copiado!",
    socials: "Redes",
    whatsapp: "Escríbeme por WhatsApp",
    handNote: "escríbeme, no muerdo",
  },
  footer: {
    rights: "Todos los derechos reservados.",
    built: "Diseñado y desarrollado por Oscar Girón",
    top: "Volver al inicio",
    end: "Fin del recorrido",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Oscar Girón — Software Developer · Honduras",
    description:
      "Portfolio of Oscar Girón, a Honduran software developer and Computer Science Engineering student. Admin systems, websites and mobile apps.",
  },
  a11y: {
    skip: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    home: "Home",
    mainNav: "Main navigation",
    route: "Page route",
    newTab: "(opens in a new tab)",
  },
  nav: {
    work: "Work",
    about: "About",
    skills: "Stack",
    services: "Services",
    contact: "Contact",
  },
  route: {
    label: "Route",
    stop: "Stop",
    next: "Next stop",
  },
  hero: {
    available: "Available for projects",
    role: "Software developer",
    study: "Computer Science Engineering student",
    intro: "I design and build *admin systems*, websites and mobile apps that put ideas in motion.",
    noteMe: "that's me",
    noteOrigin: "made in Honduras",
    photoPending: "Your cut-out photo goes here",
    photoHint: "Transparent PNG · portrait",
    ctaPrimary: "Let's talk",
    ctaWork: "View work",
    scroll: "Scroll to get moving",
    localTime: "Time in Honduras",
  },
  manifesto: {
    tape: "Ideas in motion",
    stop: "Manifesto",
    text: "I write code so ideas don't stand still. I take processes that live on paper, in spreadsheets or in someone's head, and turn them into software that is clear, fast and useful.",
    note: "the point of it all",
  },
  work: {
    label: "Work",
    title: ["Routes", "*travelled*"],
    intro: "Systems, automations, websites and apps that solve real needs.",
    primaryTag: "Main project",
    client: "Client",
    features: "Features",
    stack: "Stack",
    stackPending: "Stack to be confirmed",
    more: "More projects",
    view: "Visit site",
    soon: "Soon",
    linkPending: "Link pending",
    repo: "Code",
    imagePending: "Screenshot pending",
    kinds: { web: "Website", mobile: "Mobile app", system: "System", automation: "Automation" },
  },
  about: {
    label: "About",
    title: ["Who's", "*driving*"],
    lead: "I'm Oscar Girón, a Honduran software developer and Computer Science Engineering student. I like turning concrete problems into *tools people use every day*.",
    paragraphs: [
      "I've built admin systems, cloud-powered automations, websites and Android apps. I enjoy the whole process: understanding how a business works, designing the solution and turning it into maintainable code.",
      "I'm looking for freelance projects and job opportunities where I can keep learning and contribute from day one.",
    ],
    interestsLabel: "Off the keyboard",
    interestsNote: "what moves me",
    photoPending: "Photo pending",
    facts: {
      base: "Based in",
      studies: "Education",
      studiesValue: "Computer Science Engineering — in progress",
      university: "University",
      focus: "Focus",
      focusValue: "Systems · Web · Mobile · Automation",
    },
    pending: "Pending",
  },
  skills: {
    label: "Stack",
    title: ["The", "*toolbox*"],
    note: "and the list keeps growing",
  },
  services: {
    label: "Services",
    title: ["Where are", "we *headed?*"],
    processLabel: "How I work",
  },
  contact: {
    label: "Contact",
    title: ["Ready to", "*roll?*"],
    note: "Tell me about your idea, your timeline and what you need. I'll get back to you to talk through next steps.",
    copy: "Copy email",
    copied: "Copied!",
    socials: "Social",
    whatsapp: "Message me on WhatsApp",
    handNote: "say hi, I don't bite",
  },
  footer: {
    rights: "All rights reserved.",
    built: "Designed and built by Oscar Girón",
    top: "Back to start",
    end: "End of the line",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { es, en };
