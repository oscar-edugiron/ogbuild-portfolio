# Dirección artística — OG / Ideas en movimiento

## Lectura de las referencias (qué tomamos, qué no)

| Referencia                     | Lo que funciona                                                                 | Cómo lo traducimos (sin copiar)                                              |
| ------------------------------ | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| landonorris.com / landing.love | Retrato recortado como eje, tipografía gigante en capas, firma manuscrita, texturas de líneas topográficas, fotos editoriales dispersas con pies de foto diminutos | Retrato recortado entre las dos palabras del nombre; anotaciones a mano en lugar de firma; **líneas de rutas de bus** en lugar de curvas topográficas |
| daddyyankee.com                | Campo de color plano y saturado, marca personal a escala monumental detrás del retrato | Planos amarillos completos alternados con negro y marfil; la marca **OG** aparece como sello y como cierre gigante en el footer |
| Awwwards / Godly               | Ritmo editorial, transiciones entre secciones, listas tipográficas con vista previa al pasar el cursor | Transición con panel amarillo que se expande; lista de proyectos con vista previa que sigue el cursor |

## Concepto: "Ideas en movimiento"

El sitio es un **recorrido en bus**. Cada sección es una **parada** de la "Ruta OG 504"
(504 es el código telefónico de Honduras). El lenguaje gráfico sale de la señalética del
transporte: rótulos de ruta, números de parada, líneas de recorrido, boletos y el amarillo
de los buses. Encaja con lo que Oscar es: hondureño, apasionado por los buses y por mover
ideas desde el código.

## Paleta

| Token    | Valor     | Uso                                                       |
| -------- | --------- | --------------------------------------------------------- |
| `yellow` | `#FFD600` | Color de marca. Planos completos, subrayados, sellos      |
| `ink`    | `#141414` | Negro principal: texto sobre claros, fondos oscuros       |
| `ivory`  | `#F4F1E8` | Marfil: fondos claros, texto sobre negro                  |
| `ash`    | `#2A2A28` | Superficies sobre negro                                    |
| `stone`  | `#6E6B63` | Texto secundario sobre marfil                              |
| `fog`    | `#A3A096` | Texto secundario sobre negro                               |

Ritmo de fondos: **marfil** (hero) → **amarillo** (manifiesto) → **negro** (proyectos) →
**marfil** (sobre mí) → **negro** (stack) → **amarillo** (servicios) → **negro** (contacto).

## Tipografía

- **Big Shoulders** (900, opsz 72) — display condensada de señalética urbana. Nombre, titulares, números de parada.
- **Archivo** (variable, ejes `wdth` y `wght`) — texto legible; en versión expandida (`wdth 125`, 800) para rótulos cortos.
- **Caveat** (600) — anotaciones manuscritas con flechas dibujadas a mano. Máximo 1–2 por sección.
- **Geist Mono** — metadatos de ruta: `PARADA 02`, horas, coordenadas.

## Elementos gráficos propios

- **Líneas de ruta**: trazos SVG con paradas circulares que se dibujan al hacer scroll.
- **Indicador de recorrido**: barra vertical fija (escritorio) con las 6 paradas y el progreso.
- **Rótulo de ruta**: etiqueta tipo letrero de bus (`RUTA 504 · OG`).
- **Boletos**: los intereses (buses, comida, tecnología, gimnasio, programación) como boletos girados.
- **Texturas**: grano fotográfico, trama de puntos (halftone) sobre amarillo, retícula fina sobre marfil.

## Movimiento

- Entrada del hero: el plano amarillo crece, el retrato sube, las letras del nombre entran escalonadas, las anotaciones se dibujan.
- Parallax moderado: las dos palabras del nombre se separan horizontalmente, el retrato sube más lento.
- Transición a proyectos: panel amarillo que se expande desde los márgenes mientras dos cintas de texto se desplazan en sentidos opuestos; el manifiesto se "enciende" palabra por palabra.
- Proyectos: vista previa que sigue al cursor, revelado con `clip-path`.
- `prefers-reduced-motion: reduce`: sin GSAP ni transiciones; todo el contenido visible.

## Lo que se evita

Tarjetas repetidas, gradientes de color, glassmorphism, sombras difusas, iconos decorativos
en exceso, estadísticas o testimonios inventados.
