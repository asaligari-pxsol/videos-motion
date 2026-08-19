# VIDEO TELEVISOR TV HOTELGA — Pxsol IA

Video vertical en loop para el televisor del lado derecho del stand de Pxsol en Hotelga.

## Especificaciones

| | |
|---|---|
| Formato | 1080 × 1920 (9:16 vertical) |
| Frame rate | 30 fps |
| Duración objetivo | **1:43** en loop continuo |
| Audio | a definir (el stand probablemente esté sin sonido) |
| Referencia | ClickUp 4.0 — 59,4 s, 1920×1080, 28 cortes |

## Pipeline

```
Figma (tokens + assets)  ─┐
                          ├─► Claude Design ─► componentes React ─► Remotion ─► clips MP4 ─► CapCut ─► master
Capturas reales del PMS ──┘   (recreación)      (a este repo)      (animación)              (armado)
```

**Regla de oro:** las capturas reales son la única fuente de verdad. Claude Design *transcribe*, no imagina. Ninguna pantalla se diseña sin una captura al lado.

## Setup al clonar

Después de clonar, correr:

```bash
npx skills add remotion-dev/skills
```

**Las skills de Remotion no vienen en el repo** (`.agents/skills/` y `.claude/skills/` están en `.gitignore` — ver `docs/08-remotion-setup.md`). Si no se corre este comando, Claude Code no tiene cargadas las convenciones del framework (`interpolate()` sobre `spring()`, `data-anim`, zona segura, etc.) y va a animar a ciegas.

## Reparto

| Quién | Qué |
|---|---|
| Diseño | Aprobación de guion y copy, revisión de marca |
| Edición | Capturas del PMS, revisión visual en Claude Design, armado final en CapCut |
| Claude | Tokens desde Figma, recreación de pantallas, animación en Remotion |

## Documentos

| Archivo | Rol |
|---|---|
| `docs/02-tokens.md` | Hex, tipografías, radios, sombras. **Fuente: Figma.** Lo llena Claude. |
| `docs/03-beats.md` | Mapa de beats plano por plano. **El documento central.** Lo aprueba Diseño. |
| `docs/04-capturas.md` | Inventario de capturas: qué falta, qué está listo. Lo llena Edición. |
| `docs/05-productos.md` | Lista cerrada de productos y color asignado a cada uno. |
| `docs/06-fuentes.md` | De dónde sale el material de producto. Incluye el mapa del centro de ayuda y los riesgos detectados. |
| `docs/07-prompt-claude-design.md` | Brief + prompt listo para pegar en Claude Design. **Este es el que se comparte con Edición.** |
| `docs/08-remotion-setup.md` | Setup de Claude Code + Remotion: comandos, skills oficiales, convenciones. |
| `docs/08-ganchos.md` | Listado de `data-anim` por pantalla. El contrato Claude Design → Remotion. |
| `CLAUDE.md` | Instrucciones para Claude Code en el repo de Remotion. |

Estos cuatro archivos son el **contrato entre las tres herramientas**. Claude Design, Remotion y CapCut leen los mismos números. Si un hex vive en dos lados, en algún momento van a diferir y se va a ver en el video.

## Estado

### Cerrado

- [x] Análisis de la referencia (ClickUp 4.0) — ver `docs/03-beats.md`
- [x] Manual de Marca 2026 cargado — rojo real `#D20A11`, Work Sans, tokens en `docs/02-tokens.md`
- [x] Guion oficial: Storyboard v4, copy de intro aprobado
- [x] Los 11 `.dc` de Claude Design en `assets/claude-design/` — **es la fuente**, no se piden más capturas
- [x] **Arquitectura de lienzo + cámara** — una composición, 15 nodos coexistiendo, una cámara que los recorre. Reemplaza a los 7 beats con `TransitionSeries`
- [x] **Intro completa**, revelado por color, 7 nodos
- [x] **Los 8 productos con pantallas reales** — 31 regiones, cada una con su plano y su reloj propio
- [x] **El rail del PMS como hilo conductor** — cada beat abre con el clic en el módulo
- [x] **Los 8 paneles del rail transcriptos del PMS real**
- [x] **F4 · caminos vivos** — 17 tramos con pulsos rojos, siempre dibujados
- [x] **El pulso guía a la cámara** — 14 pulsos mensajeros derivados de `CAMERA_PATH`: salen del nodo 10 frames antes del vuelo y la cámara los sigue (`courier.ts`)
- [x] **F5 · convergencia** — mazo → pétalo → logo → vuelta al mapa, 380 frames (`converge.ts`). **Se terminó el gris**
- [x] **Vuelos con carácter** — giro en Z, desvío de zoom y trayectoria curva declarados en el punto medio del vuelo (`flight.ts`). Aplicado a **Agentes de IA** como muestra; los otros siete llevan solo el tirón de zoom que necesita el pulso
- [x] Marca de agua de la X del isotipo, y afiches de producto para el plano general
- [x] Fondo desenfocado detrás de cada pieza — **capa a cuadro completo fuera de la cámara** (`Backdrop.tsx`): cubre los 1080×1920, `blur(7px)` exacto, fragmento a 2,7× y deriva con paralaje
- [x] Encuadre derivado del contenido — `npm run encuadre` corta el build si una parada no cumple las tres reglas
- [x] Loop verificado: idle 150 · mesh 450 · grano 90 · pulsos 150, todos divisores de 4500. `npm run recorrido` verifica además que la cámara esté quieta en las 38 paradas y que las cinco capas de F5 cierren el ciclo

### Abierto

- [ ] **F6 · ritmo fino y motion blur** — `@remotion/motion-blur` no está instalado, y desde que los vuelos llevan giro de hasta 90° hace más falta que antes
- [ ] **Replicar los vuelos complejos a los otros siete productos** — esperando el visto bueno de Diseño sobre Agentes de IA
- [ ] El panel de **Pxsol IA** sigue inferido: en la cuenta capturada aparece con candado, así que su submenú no se pudo ver
- [ ] Volver a bajar la duración — 4500 (2:30) es provisorio; el objetivo es 4050 o 3600
- [ ] Armado final

## Nota sobre el orden de trabajo

La idea original era recrear las 8 pantallas y recién después animar. **Propongo un cambio:** hacer primero **un solo producto de punta a punta** — captura, recreación, animación en Remotion, render. Toma un día y valida que las pantallas estén construidas de una forma que sirva para animar.

Si recreamos las ocho primero y en la novena hora descubrimos que hacen falta separadas en capas de otra manera, o que en vertical no entra el sidebar completo, hay que rehacer las ocho.

## Última sesión · 18 de agosto

Sesión larga y con tres correcciones de rumbo de Diseño, las tres acertadas.

### Qué se hizo

**Arquitectura de lienzo + cámara.** El video dejó de ser siete escenas
encadenadas con transiciones y pasó a ser un mundo con quince nodos y una
cámara. Los dos síntomas que veníamos parcheando —"las letras se siguen
acomodando" y "el frame siguiente se atrasa"— desaparecieron solos: eran de la
arquitectura, no del ajuste.

**Los 8 productos con pantallas reales.** 31 regiones de los `.dc`, cada una
con su plano de cámara y su propio reloj.

**El rail del PMS como hilo conductor.** Cada beat abre con el clic en el
módulo y el panel desplegándose. Es la tagline "all-in-one" hecha imagen en vez
de dicha, y de paso resuelve la legibilidad: no hace falta que entre la
pantalla completa.

**RMS y los ocho paneles, verificados** contra capturas del PMS real.

### Los tres errores que encontró Diseño, y qué eran de verdad

| Reporte | Causa real |
|---|---|
| "El texto es ilegible" | El zoom estaba elegido a mano: `Z_SCENE 0.66` × cuerpo 16px = **10,6px en cuadro**. Ahora el zoom **se calcula** del tamaño del elemento |
| "Hay planos que encuadran la nada" | Las pantallas grandes **nunca se renderizaban**: `ProductScene` recibía el reloj del nodo, no de su parada, y la cadena de `if` caía siempre en la última rama. 7 pantallas existían sin verse |
| "El plano general parece un Figma abierto" | Los 8 productos **no se dibujaban** en el plano general: a zoom 0,06 sus piezas son 26px y el LOD las apagaba |

Las tres se habían diagnosticado antes como problemas de cámara, y **ninguna lo
era**. Lo que las destrabó fue medir sobre el render en vez de leer el código.

### Los 4 pendientes que se dejó

1. **Caminos vivos** — ✅ hecho (`c60dcdc`). 17 tramos, pulsos rojos continuos, trazo neutro
2. **Fondo con blur detrás de las piezas** — ✅ hecho (`30a7935`), y **rehecho el 19 ago** con las tres correcciones: cubre el cuadro, `blur(7px)` en vez de puré, y fragmento a 2,7× en vez de la pantalla entera. Las tres salían de que el fondo vivía dentro del nodo; ahora es una capa a cuadro completo fuera de la cámara
3. **El gris del final** — ✅ hecho. Los 522 frames se repartieron: 380 a la convergencia real y 142 a alargar los vuelos de entrada, que el pulso mensajero necesita para verse
4. **La intro va lenta** — ✅ hecho (`c60dcdc`). Holds −30 %, vuelos +30 %, mecánica de revelado intacta

### Los submenús

Los 7 que estaban inferidos **ya se reemplazaron** por los reales (`c219305`),
con separadores, badges y el ítem activo en gris en el rail.

**Queda uno solo: Pxsol IA.** En la cuenta capturada aparece con candado, así
que su panel no se pudo ver. Está marcado como inferido en `RailPlane.tsx` y es
lo único del video que no salió del material real.

Vale la pena insistir con esa captura: cuando llegó la de RMS, de los cuatro
ítems que yo había deducido **solo uno existía** — los otros tres eran nombres
de región del `.dc`, no del menú. Un panel inventado se ve igual de bien que
uno real hasta que lo mira alguien del rubro.

### Para mañana

Mirar el tramo de **Agentes de IA** (frames 3447–4120) y el **cierre** (4120–4500) y
decidir dos cosas:

1. Si los vuelos complejos de Agentes se replican a los otros siete productos
2. Si la convergencia necesita más aire — hoy el mazo son 110 frames y el pétalo 78

Y lo que sigue pendiente de verdad: **motion blur**. Con giros de 90° en 38 frames y
sin él, un vuelo se lee más como un corte que como cámara.
