# CLAUDE.md — VIDEO TELEVISOR TV HOTELGA

Proyecto de Remotion para el video vertical del televisor del stand de Pxsol en Hotelga.

**Usá siempre la skill `/remotion-best-practices` al trabajar en este repo.**

## Qué es esto

Video en loop, 1080×1920, 30 fps, ~55 segundos, que se proyecta en un televisor vertical del stand.
Referencia de estilo: el video de lanzamiento de ClickUp 4.0 (59 s).

Tomamos el 100% del **estilo de animación** de la referencia — ritmo, transiciones, tratamiento de tarjetas, grano, perspectiva 3D — y **nada de su paleta**.

## Reglas duras

### 1 · No inventar interfaz

Las pantallas de producto son transcripciones de capturas reales de Pxsol, recreadas en Claude Design. **No las modifiques, no agregues elementos, no "mejores" el layout.** Se importan y se animan desde afuera.

Si una pantalla necesita un cambio de diseño, se cambia en Claude Design y se vuelve a traer. Este repo no es la fuente de verdad del diseño.

### 2 · La paleta es de Pxsol, no de ClickUp

- Marca: **#c41414** (rojo)
- Capa secundaria azul / violeta para todo lo de IA
- **Nunca** los gradientes magenta / violeta / naranja de la referencia

El design system es `DS Shadcn v1 - Pxsol`, con escala base zinc. Es sobrio y neutro. Las tarjetas de vidrio esmerilado semitransparente son lo que une la UI gris con el fondo con gradiente.

### 3 · Nada de datos reales

El video se proyecta en público. Cero nombres reales de huéspedes, cero mails, cero teléfonos. Hotel demo con datos ficticios verosímiles.

### 4 · El loop tiene que cerrar

El último frame empalma con el primero. Sin placa final que corte el ciclo.

### 5 · Sin sonido

Se asume televisor muteado. Cada escena funciona como cartel autónomo, legible a 3-4 metros. Nada depende de locución.

## Convenciones de código

- Animar con `useCurrentFrame()` + `interpolate()`
- Preferir `interpolate()` antes que `spring()`, salvo física explícita
- `Easing.bezier()` para timing custom
- Una composición por beat, renderizadas como clips separados
- Las pantallas se importan de `src/screens/`, no se editan
- Los ganchos de animación son los atributos `data-anim` definidos en Claude Design. Listado en `docs/08-ganchos.md`
- Pedir siempre elementos editables desde el Studio (`/remotion-interactivity`) para que Edición pueda ajustar sin código

## Zona segura

- Overscan de TV: nada crítico en los últimos 40-50 px del borde
- Tipografía grande: se mira caminando, de reojo, a varios metros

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
