# Oscar Girón — Portafolio

Portafolio personal construido con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**,
**GSAP** y **Lucide Icons**. La dirección artística ("Ideas en movimiento": el sitio como una ruta de bus) está documentada
en [DESIGN.md](DESIGN.md).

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
   ├─ layout/           Navbar, RouteProgress (indicador de ruta), Footer, MotionRoot, SkipLink
   ├─ sections/         Hero, Manifesto (transición), Projects, About, Skills, Services, Contact
   └─ ui/               piezas reutilizables (Cutout, Note, Marquee, ProjectVisual, SectionHeading…)
tests/                  pruebas de integridad de contenido e i18n
```

## Agregar un proyecto

1. (Opcional) Guarda la imagen en `public/projects/mi-proyecto.webp` (recomendado 1600×1000).
2. Añade un objeto en `src/content/projects.ts`:

```ts
{
  slug: "mi-proyecto",
  title: "Mi Proyecto",
  kind: "web", // "web" | "mobile" | "system" | "automation"
  category: { es: "Sitio web · Restaurante", en: "Website · Restaurant" },
  summary: { es: "…", en: "…" },
  highlights: { es: ["…"], en: ["…"] },
  stack: ["Next.js", "Tailwind CSS"],
  year: "2026",
  image: { src: "/projects/mi-proyecto.webp", alt: { es: "…", en: "…" } },
  links: { live: "https://…", repo: "https://github.com/…" },
  featured: true,
},
```

`primary: true` lo convierte en el proyecto principal (solo uno). Sin `image` se dibuja automáticamente un placeholder según el `kind`. `npm run test` comprueba
que el slug sea único y que ambos idiomas estén completos.

## Textos e idiomas

Todos los textos de la interfaz están en `src/i18n/dictionaries.ts`. El español es siempre el
idioma por defecto; el inglés solo aparece si el visitante lo elige. El tipo de `en` se deriva de
`es`, así que TypeScript avisa si falta una traducción. Usa `*asteriscos*` para marcar palabras
resaltadas (subrayado amarillo, amarillo o contorno según el fondo). El idioma elegido se guarda en `localStorage`.

## Fotografías

Están en `public/assets/personal/` y se configuran en `src/content/site.ts`:

- `hero-oscar.png` → hero (PNG **sin fondo**, se integra con el nombre)
- `portrait-oscar.png` → "Sobre mí"
- `developer-oscar.png` → manifiesto (en blanco y negro; recupera el color al pasar el cursor)

## Pendientes (marcadores temporales)

Busca `TODO(oscar)` en el código. Resumen:

- [ ] `site.ts` → `url`, `email`, `whatsapp`, `university`, enlaces de `socials`
- [ ] `projects.ts` → capturas, años y el stack de Tesorería IHER, Alma de Roseth, Digitalización SAR y LLC
- [ ] `skills.ts` → confirmar la lista de tecnologías
- [ ] `layout.tsx` → imagen Open Graph (`public/og.jpg`, 1200×630)

## Accesibilidad y movimiento

- `prefers-reduced-motion: reduce` desactiva GSAP y las transiciones CSS; el contenido aparece completo.
- Enlace "Saltar al contenido", foco visible, menú móvil con `Escape` y `inert`.
- La vista previa de proyectos que sigue al cursor solo se activa con puntero fino; en pantallas táctiles cada proyecto muestra su imagen.
- El indicador de ruta lateral solo aparece en pantallas grandes (≥1280 px).
