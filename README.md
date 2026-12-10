# OG.BUILD — Portafolio de Oscar Girón

> **Ideas en movimiento · Ruta 504 · Hecho en Honduras**

Portafolio personal de **Oscar Girón**, desarrollador de software y estudiante de Ingeniería en Ciencias de la
Computación en la Universidad Católica de Honduras. El sitio está pensado como el recorrido de una ruta de bus: cada
sección es una parada y cada proyecto, un caso de estudio con su propia página.

## Características

- **Siete casos de estudio** en `/proyectos/[slug]`, generados de forma estática, con funcionalidades, ficha técnica
  y navegación entre paradas.
- **Botones diferenciados y solo con enlaces confirmados**: *Ver proyecto* (caso de estudio), *Visitar sitio web ↗* y
  *Ver código ↗*.
- **Video demostrativo** con portada y carga diferida: el video no se descarga hasta pulsar *play* (`ProjectVideo`).
- **Marca OG.BUILD animada**: logotipo vectorizado en SVG con la animación «Ideas en movimiento» y una introducción
  breve en la primera visita.
- **Bilingüe** (español por defecto, inglés opcional) con tipos que avisan si falta una traducción.
- **Certificados**, intereses con fotografías y **CV descargable**.
- **Accesible y responsive**: respeta `prefers-reduced-motion`, foco visible, enlace para saltar al contenido y menú
  móvil accesible.
- **SEO**: metadatos por página, imagen Open Graph, `sitemap.xml` y `robots.txt` según el entorno.

## Tecnologías

| Área       | Herramientas                                 |
| ---------- | -------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack), React 19 |
| Lenguaje   | TypeScript                                   |
| Estilos    | Tailwind CSS v4                              |
| Animación  | GSAP + ScrollTrigger (`@gsap/react`)         |
| Iconos     | Lucide                                       |
| Pruebas    | Vitest                                       |
| Despliegue | Vercel                                       |

## Desarrollo local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando             | Qué hace                                          |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                            |
| `npm run build`     | Build de producción                               |
| `npm run start`     | Sirve el build                                    |
| `npm run typecheck` | Comprobación de tipos                             |
| `npm run lint`      | ESLint                                            |
| `npm run test`      | Pruebas de contenido, enlaces y archivos (Vitest) |
| `npm run check`     | Todo lo anterior y el build                       |

## Despliegue en Vercel

1. Importa el repositorio en Vercel; detecta Next.js sin configuración adicional.
2. Despliega. Sin variables de entorno, el sitio usa la dirección del proyecto (`*.vercel.app`) para metadatos,
   `sitemap.xml` y `robots.txt`. Solo el despliegue de **producción** se indexa; las vistas previas piden no ser
   indexadas.
3. Cuando el dominio **ogbuild.dev** esté activo, añádelo en *Settings → Domains* y define en
   *Settings → Environment Variables*:

   ```
   NEXT_PUBLIC_SITE_URL=https://ogbuild.dev
   ```

   `.env.example` documenta la variable. El proyecto no usa credenciales ni secretos.

## Estructura

```
src/
├─ app/                  layout, portada, /proyectos/[slug], sitemap, robots, favicon
├─ content/              ← datos editables
│  ├─ site.ts            nombre, contacto, redes, fotos, intereses, CV y URL pública
│  ├─ projects.ts        proyectos, imágenes, enlaces y videos
│  ├─ certificates.ts    certificados
│  ├─ skills.ts          tecnologías por área
│  └─ services.ts        servicios y proceso de trabajo
├─ i18n/                 diccionarios (es / en) y proveedor de idioma
├─ lib/                  GSAP registrado, texto enriquecido
└─ components/
   ├─ brand/             logotipo animado e introducción
   ├─ layout/            Navbar, Footer, MotionRoot, indicador de ruta
   ├─ projects/          caso de estudio, piezas de proyecto y reproductor de video
   ├─ sections/          Hero, Manifesto, Projects, About, Skills, Services, Contact
   └─ ui/                componentes reutilizables
public/
├─ projects/             capturas de proyectos (WebP)
├─ videos/               videos demostrativos (WebM + MP4)
├─ assets/               fotografías e imágenes de intereses (WebP)
├─ Certificados/         certificados y sus vistas previas
├─ cv/                   CV descargable
└─ og.jpg                imagen para redes sociales (1200×630)
design/                  logotipo original del que se vectorizó la marca
tests/                   pruebas de contenido, i18n y archivos públicos
```

## Editar contenido

- **Datos personales y contacto**: solo en `src/content/site.ts`.
- **Proyectos**: `src/content/projects.ts`. Cada proyecto admite `image`, `links.live`, `links.repo` y `video`; los
  botones aparecen únicamente cuando el dato existe. `npm run test` comprueba slugs, traducciones y que existan los
  archivos referenciados.
- **Video demostrativo**: guarda los archivos en `public/videos/` (WebM y MP4 H.264, sin audio si es una grabación de
  pantalla) y añade `video` al proyecto; la sección «El proyecto en acción» aparece sola en su página.
- **Textos de la interfaz**: `src/i18n/dictionaries.ts`. Usa `*asteriscos*` para resaltar palabras.
- **Imágenes**: en WebP, conservando la proporción original.

La dirección artística está documentada en [DESIGN.md](DESIGN.md).

## Autor

**Oscar Girón** — [GitHub](https://github.com/oscar-edugiron) ·
[LinkedIn](https://www.linkedin.com/in/oscar-gir%C3%B3n-366906416/) ·
[Instagram](https://www.instagram.com/oscar_edugiron/)

© Oscar Girón. El código se comparte como muestra de trabajo; las fotografías, la marca OG.BUILD y el contenido no
pueden reutilizarse sin permiso.
