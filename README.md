# Óscar Girón — Portafolio

Portafolio personal construido con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**,
**GSAP** y **Lucide Icons**. La dirección visual está documentada en [DESIGN.md](DESIGN.md).

## Comandos

```bash
npm install        # dependencias
npm run dev        # servidor de desarrollo en http://localhost:3000
npm run build      # build de producción
npm run start      # sirve el build
npm run typecheck  # TypeScript
npm run lint       # ESLint
npm run test       # pruebas (Vitest)
npm run check      # todo lo anterior + build
```

## Estructura

```
src/
├─ app/                 layout, página, estilos globales, favicon
├─ content/             ← DATOS EDITABLES
│  ├─ site.ts           nombre, correo, redes, foto, disponibilidad
│  ├─ projects.ts       proyectos
│  ├─ skills.ts         tecnologías por área
│  └─ services.ts       servicios y proceso de trabajo
├─ i18n/                idiomas (es / en), diccionario de textos y proveedor
├─ lib/                 GSAP registrado, helper de texto enriquecido
└─ components/
   ├─ layout/           Navbar, Footer, MotionRoot (animaciones de scroll), SkipLink
   ├─ sections/         Hero, Projects, About, Skills, Services, Contact
   └─ ui/               piezas reutilizables (ProjectVisual, SectionHeading, ActionLink…)
tests/                  pruebas de integridad de contenido e i18n
```

## Agregar un proyecto

1. (Opcional) Guarda la imagen en `public/projects/mi-proyecto.webp` (recomendado 1600×1000).
2. Añade un objeto en `src/content/projects.ts`:

```ts
{
  slug: "mi-proyecto",
  title: "Mi Proyecto",
  kind: "web", // "web" | "mobile" | "system"
  category: { es: "Sitio web · Restaurante", en: "Website · Restaurant" },
  summary: { es: "…", en: "…" },
  stack: ["Next.js", "Tailwind CSS"],
  year: "2026",
  image: { src: "/projects/mi-proyecto.webp", alt: { es: "…", en: "…" } },
  links: { live: "https://…", repo: "https://github.com/…" },
  featured: true,
},
```

Sin `image` se dibuja automáticamente un placeholder según el `kind`. `npm run test` comprueba
que el slug sea único y que ambos idiomas estén completos.

## Textos e idiomas

Todos los textos de la interfaz están en `src/i18n/dictionaries.ts`. El tipo de `en` se deriva de
`es`, así que TypeScript avisa si falta una traducción. Usa `*asteriscos*` para marcar palabras que
se muestran en serif itálica. El idioma elegido se guarda en `localStorage`.

## Pendientes (marcadores temporales)

Busca `TODO(oscar)` en el código. Resumen:

- [ ] `site.ts` → `url`, `email`, `whatsapp`, `university`, `portrait`, enlaces de `socials`
- [ ] `projects.ts` → imágenes, enlaces, años y stack de cada proyecto
- [ ] `skills.ts` → confirmar la lista de tecnologías
- [ ] `layout.tsx` → imagen Open Graph (`public/og.jpg`, 1200×630)

## Accesibilidad y movimiento

- `prefers-reduced-motion: reduce` desactiva GSAP y las transiciones CSS; el contenido aparece completo.
- Enlace "Saltar al contenido", foco visible en lima, menú móvil con `Escape` y `inert`.
- La etiqueta que sigue al cursor solo se activa en dispositivos con puntero fino.
