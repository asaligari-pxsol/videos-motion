# CLAUDE.md — VIDEO TELEVISOR TV HOTELGA

Proyecto de Remotion para el video vertical del televisor del stand de Pxsol en Hotelga.

**Usá siempre la skill `/remotion-best-practices` al trabajar en este repo.**

> **Fuente única de diseño y video de Pxsol (Sofía Díaz, 02/12/2026):** este repo, rama
> `kit-videos-producto`. Antes de cualquier video leé **`sistema-pxsol/sistema/MANUAL-VIDEO.md`**
> (reglamento obligatorio; en video manda sobre el resto) y el índice `sistema-pxsol/sistema/README.md`.
> No hay copias vigentes en otro lado: toda regla nueva se escribe acá, con fecha.

> **¿Es un video de producto con pantallas de Pxsol (PMS, módulos) y no el televisor de
> Hotelga?** Leé **`KIT-VIDEOS.md`**: el sistema de diseño está en `sistema-pxsol/`, el proyecto
> de referencia en `videos-pms-comercial/` y la receta aprobada en
> `videos-pms-comercial/APRENDIZAJES.md`. Cargá las skills `pxsol-diseno` y
> `pxsol-video-pantallas`.

## Gráficas PROMO: `sistema-pxsol/sistema/GRAFICAS-PROMO.md` (v2, 30/11/2026)

Promo, descuento, cupón, voucher o evento (Black Friday, Cyber Monday) en **cualquier sistema de
diseño**. Primero: ¿evento de calendario (referencias del evento + fecha) o promo propia (nombre o
temática, sin fecha)? La oferta va en Bold con énfasis en tres niveles, se diferencia a simple vista
de una placa de contenido de valor, los objetos-oferta son realistas y **cada placa es un diseño
distinto**. Motion y entrega: `sistema-pxsol/sistema/MOTION-PROMO.md`.

## Gráficas para RRSS: `sistema-pxsol/sistema/WORKFLOW-RRSS.md` (30/11/2026)

Calendario con citas → diseño en UN frame del mes → **esperar correcciones** → motion (`sistema-pxsol/herramientas/figma-motion-pro-agencias.js`; **placa sola = PNG sin motion**, stories y carruseles con motion) → export 1080 BT.709 / PNG sRGB → programar en Nexus. **Stories IG con link, encuesta u otro sticker: se dejan ABIERTAS con todo cargado (video al final), sin «Revisar y programar», y se le avisa a la persona para que acomode los stickers y programe** (Storrito descuenta comisión por cada error o edición).

## Qué es esto

Video en loop, 1080×1920, 30 fps, ~55 segundos, que se proyecta en un televisor vertical del stand.
Referencia de estilo: el video de lanzamiento de ClickUp 4.0 (59 s).

Tomamos el 100% del **estilo de animación** de la referencia — ritmo, transiciones, tratamiento de tarjetas, grano, perspectiva 3D — y **nada de su paleta**.

## Reglas duras

### 1 · No inventar interfaz

Las pantallas de producto son transcripciones de capturas reales de Pxsol, recreadas en Claude Design. **No las modifiques, no agregues elementos, no "mejores" el layout.** Se importan y se animan desde afuera.

Si una pantalla necesita un cambio de diseño, se cambia en Claude Design y se vuelve a traer. Este repo no es la fuente de verdad del diseño.

### 2 · La paleta es de Pxsol, y está normada por el Manual de Marca 2026

**Los valores completos están en `docs/02-tokens.md`. Leelo antes de tocar un color.**

| | HEX | Rol |
|---|---|---|
| Blanco | `#F9F9F9` | **Pilar.** Fondo y estructura |
| Negro Grafito | `#1A1A1A` | **Pilar.** Texto y contraste |
| Rojo | `#D20A11` | **Acento únicamente** |
| Celeste claro | `#E7F1FA` | Auxiliar: fondos, divisores |

**Reglas textuales del manual, no negociables:**

- **"No usar el rojo como color de fondo o dominante en piezas completas."** El rojo va en detalles: un trazo, un subrayado, una viñeta, un botón, una palabra
- **"No utilizar el celeste para títulos, textos, botones o íconos funcionales."** Solo fondos y divisores
- Blanco y negro **dominan** las composiciones. Son los pilares
- El espacio en blanco es **un recurso gráfico esencial**, no espacio sobrante

**No existen en la paleta de Pxsol:** violeta, magenta, naranja. Ni siquiera como gradiente.

**Los cuatro conceptos de marca** (pág. 18 del manual) son el norte cuando haya duda:
**Calidad · Elegancia · Aspiracional · Minimalista.**
"Minimalista" es incompatible con gradientes saturados a pantalla completa.

### 2b · Tipografía: Work Sans

Única familia. Se carga con `@remotion/google-fonts/WorkSans`.

| Peso | Uso |
|---|---|
| Light | Texto base · **Títulos +100pt** |
| Regular | Botones |
| Medium | Resaltar partes del texto |
| SemiBold | Títulos |

Los titulares de la intro superan los 100pt en 1080×1920 → **van en Light**, no en un peso pesado.

### 2c · El logo no se improvisa

El logotipo es `PXSOL` en Negro Grafito con **la X como trazo angular rojo**. No es una tipografía con una letra de color: la X es una forma gráfica propia. Nunca tipear "PXSOL" como texto.

Usos prohibidos por el manual: cambio de tono, colores invertidos, fondos no contrastantes, cambios de posición, deformaciones, **exceso de efectos**, cambios de colores.

Se puede animar la **entrada** (escala, opacidad, el trazo de la X dibujándose). No se rota, no se deforma, no se le agrega glow.

### 2d · Elementos de marca disponibles

Usar estos antes que inventar formas nuevas:

- **Viñeta `<`** — flecha angular roja, reemplaza al punto en listas
- **Píldora de título** — contorno redondeado rojo con texto rojo
- **X gigante de fondo** — el isotipo ampliado en gris muy claro, como marca de agua. Excelente activo de transición y 100% de marca

### 3 · Nada de datos reales

El video se proyecta en público. Cero nombres reales de huéspedes, cero mails, cero teléfonos. Hotel demo con datos ficticios verosímiles.

### 4 · El loop tiene que cerrar

El último frame empalma con el primero. Sin placa final que corte el ciclo.

### 5 · Sin sonido

Se asume televisor muteado. Cada escena funciona como cartel autónomo, legible a 3-4 metros. Nada depende de locución.

### 6 · Sin decoración inventada

**Prohibido todo elemento decorativo que no esté en el manual de marca.** En concreto: nada de líneas divisorias horizontales debajo del texto, nada de subrayados decorativos, nada de barras, nada de puntos ornamentales. Es el gesto más delator de diseño generado por IA, y no existe en el sistema visual de Pxsol.

Si un beat necesita un elemento gráfico de apoyo, **solo se usan los tres que define el manual:**

- Viñeta `<` — flecha angular roja
- Píldora de título — contorno redondeado rojo, texto rojo adentro
- X gigante del isotipo, en gris muy claro, como marca de agua de fondo

Si un plano se siente vacío, la solución es **tipografía más grande o mejor movimiento — nunca agregar decoración.** El manual define el espacio en blanco como "un recurso gráfico esencial", no como espacio a rellenar.

## Convenciones de código

- Animar con `useCurrentFrame()` + `interpolate()`
- Preferir `interpolate()` antes que `spring()`, salvo física explícita
- `Easing.bezier()` para timing custom
- Una composición por beat, renderizadas como clips separados
- Las pantallas se importan de `src/screens/`, no se editan
- Los ganchos de animación son los atributos `data-anim` definidos en Claude Design. Listado en `docs/08-ganchos.md`
- Pedir siempre elementos editables desde el Studio (`/remotion-interactivity`) para que Edición pueda ajustar sin código

## Zona segura

El manual define zona segura para vertical: el contenido ocupa ~80% del ancho.

- **Margen horizontal mínimo: 120px** (no 50px, como se indicó en versiones previas de este archivo)
- Margen vertical: ≥100px por overscan del televisor
- Tipografía grande: se mira caminando, de reojo, a 3-4 metros

## Las cuatro técnicas firma a replicar

Del análisis de la referencia (detalle completo en `docs/03-beats.md`):

1. **Tarjeta de vidrio esmerilado** — blanco semitransparente con blur, bisel claro, radio ~28px, sombra en capas
2. **Código de color por producto** — un acento por producto, consistente en todo el video
3. **Mosaico → colapso en mazo → logo** — la metáfora de convergencia. `perspective` + `rotate3d`
4. **Vórtice radial** — tarjetas en círculo apuntando hacia afuera, girando hasta quedar de canto

Más dos detalles que hacen la mitad de la sensación premium:

- **Grano de película** sobre todo el video (~4-6%, overlay). Evita el banding
- **Gradiente mesh animado** de fondo, ciclo lento de ~20 s

## Estructura

```
src/
  screens/       ← pantallas traídas de Claude Design. NO EDITAR
  scenes/        ← una por beat
  components/    ← GlassCard, Grain, MeshGradient, helpers 3D
  tokens.ts      ← del DS Shadcn v1 - Pxsol
docs/            ← ver README.md para el índice
assets/
  capturas/      ← PNG de referencia (ayuda.pxsol.com)
  marca/         ← logo, iconos
  figma/         ← exports SVG del arcade
```

## Documentación del proyecto

Leer `README.md` para el índice completo. Los importantes:

- `docs/03-beats.md` — el mapa de beats, plano por plano. **Documento central**
- `docs/02-tokens.md` — tokens
- `docs/06-fuentes.md` — de dónde sale cada captura, y los riesgos detectados
- `docs/07-prompt-claude-design.md` — el spec de cómo vienen construidas las pantallas

## Regla: todo diseño nuevo entra a este repo, con su ficha técnica (02/12/2026)

Este repo es la fuente que linkea el **manual de animación y video de PXSOL** que usan todos los equipos (íconos, logos, pantallas del PMS). Por eso:

1. **Cada diseño nuevo se agrega acá** apenas está aprobado: pantallas, íconos, logos, recortes, mockups, piezas animadas y sus fuentes.
2. **Siempre con sus reglas y su detalle técnico**, en un `LEEME.md` en la carpeta de la pieza (o en la sección del proyecto), con:
   - qué es, para qué se usa y fecha de aprobación;
   - medidas y formatos (px, DPR, relación de aspecto, PNG/SVG/MP4, perfil de color sRGB / BT.709);
   - tipografía, pesos y tamaños; colores con HEX;
   - si lleva motion: duración, fps, easing, orden de entrada, loop y motor o composición que lo genera;
   - de dónde sale (nodo de Figma, captura, script) y cómo se regenera;
   - qué NO se puede hacer con la pieza (recortes, deformar, cambiar color, usar sin anonimizar).
3. **Pantallas del PMS: sólo anonimizadas** (nombres, hotel, montos y datos ficticios). Las capturas crudas nunca entran.
4. **Nada de Racimo con marca Pxsol** ni datos internos (endpoints, tokens, IDs) en piezas que vayan al manual.
5. Antes de cerrar la tarea, revisar que los links del manual sigan apuntando a archivos que existen.
