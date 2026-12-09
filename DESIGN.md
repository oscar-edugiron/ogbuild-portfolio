# Dirección visual — Óscar Girón / Portafolio

## Concepto: "Índice editorial"

El sitio se lee como el índice de una revista técnica impresa sobre papel oscuro:
tipografía enorme y condensada, retículas visibles a través de líneas finas (hairlines),
etiquetas monoespaciadas que funcionan como metadatos y un único acento verde lima
usado con disciplina. Nada de tarjetas flotantes, sombras, gradientes decorativos ni
esquinas redondeadas: la estructura la dan la tipografía, el espacio y las líneas.

## Paleta

| Token        | Valor                       | Uso                                         |
| ------------ | --------------------------- | ------------------------------------------- |
| `bg`         | `#111211`                   | Fondo: negro con un leve tinte grafito       |
| `surface`    | `#171817`                   | Paneles de imagen / placeholders             |
| `raise`      | `#1e1f1d`                   | Estados hover sutiles                        |
| `ink`        | `#ecebe5`                   | Texto principal (blanco cálido, no puro)     |
| `muted`      | `#8f908a`                   | Texto secundario (contraste AA sobre `bg`)   |
| `faint`      | `#5d5e59`                   | Detalles, números de índice                  |
| `line`       | `rgb(236 235 229 / .12)`    | Retícula y separadores de 1px                |
| `lime`       | `#cbee7e`                   | Acento: estados, punto final, CTA, selección |

Regla del acento: el lima aparece como máximo en 1–2 puntos por pantalla
(el punto de "Girón.", el CTA principal, el indicador de disponibilidad, hovers).

## Tipografía

- **Display — Bricolage Grotesque** (variable, eje de ancho al 75 %): titulares
  condensados, peso 600, interletrado negativo (−0.04em), interlineado 0.82–0.9.
- **Acento editorial — Instrument Serif itálica**: palabras puntuales dentro de los
  titulares y frases (marcadas con `*asteriscos*` en los textos) para el contraste
  editorial serif/sans.
- **Texto — Geist**: párrafos, 16–20 px, interlineado cómodo.
- **Metadatos — Geist Mono**: etiquetas en mayúsculas, 11–12 px, tracking amplio,
  numeración de secciones `(01)`.

## Retícula y ritmo

- 12 columnas, márgenes laterales 20 / 32 / 48 px, ancho máximo 1680 px.
- Cada sección abre con una línea superior, su número `(0X)` y etiqueta en mono a la
  izquierda (3 columnas) y el titular en display a la derecha (9 columnas).
- Proyectos en zig‑zag: imagen de 8 columnas alternando lado, texto de 4 columnas.
- Espaciado vertical generoso (112–160 px entre secciones).

## Movimiento

- Entrada del hero: las líneas del nombre suben desde una máscara (`expo.out`),
  la regla horizontal se dibuja de izquierda a derecha, los metadatos aparecen
  escalonados.
- Scroll: titulares por líneas enmascaradas, bloques con fundido + desplazamiento
  corto, imágenes de proyecto reveladas con `clip-path` y leve escala.
- Hover de proyectos: zoom lento de la imagen y etiqueta que sigue al cursor
  (solo punteros finos).
- `prefers-reduced-motion: reduce` desactiva todas las animaciones GSAP y las
  transiciones CSS; el contenido se muestra completo desde el inicio.

## Lo que se evita

- Gradientes de color, glassmorphism, sombras difusas, tarjetas con borde redondeado.
- Barras o porcentajes de habilidades, estadísticas o testimonios inventados.
- Iconografía decorativa en exceso: Lucide solo para flechas y controles.
