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
| `docs/03-beats.md` | Mapa de beats plano por plano. Lo aprueba Diseño. **Leer primero la advertencia del encabezado**: la Parte B es el Storyboard v4 y describe un video de 1:30 que ya no existe. La fuente de verdad de las duraciones es `cameraPath.ts`. |
| `docs/04-capturas.md` | Inventario de capturas: qué falta, qué está listo. Lo llena Edición. |
| `docs/05-productos.md` | Lista cerrada de productos y color asignado a cada uno. |
| `docs/06-fuentes.md` | De dónde sale el material de producto. Incluye el mapa del centro de ayuda y los riesgos detectados. |
| `docs/07-prompt-claude-design.md` | Brief + prompt listo para pegar en Claude Design. **Este es el que se comparte con Edición.** |
| `docs/08-remotion-setup.md` | Setup de Claude Code + Remotion: comandos, skills oficiales, convenciones. |
| `docs/08-ganchos.md` | Listado de `data-anim` por pantalla. El contrato Claude Design → Remotion. |
| `docs/09-bugs.md` | Bugs con causa raíz confirmada contra el render. **Dos abiertos: el 6 y el 10.** |
| `docs/10-onboarding-edicion.md` | Puesta al día para Edición. |
| `docs/11-motion-spec.md` | Especificación de movimiento. **Leer primero la advertencia del encabezado**: la mitad describe la cámara vieja, y las seis reglas del final mandan. |
| `docs/12-assets.md` | **Registro de assets**: dónde está cada logo, ícono, fuente, captura y pantalla — y cuál de las versiones duplicadas manda. Es el mapa para arrancar una pieza nueva sin salir a buscar. |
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
- [x] Loop verificado: idle 150 · mesh 450 · grano 90 · pulsos 150 · **titileo del beat 1 en 90**, todos divisores de 4500. `npm run recorrido` verifica además que la cámara esté quieta en las 39 paradas y que las seis etapas de F5 cierren el ciclo
- [x] **Los tres pedidos** — logos reales de OTAs en el push-in del Channel, mosaico de tres webs de hotel con su buscador, y Mercado Pago / Visa / Mastercard en la 09.D
- [x] **Gráficas de intro** — beat 1 con 14 discos que titilan por fase (`sistemasField.tsx`); beat 5 con 9 píldoras de texto unidas por cables ortogonales que **caen cuando el tachado completa su trazo**, y 30 frames de cuadro limpio (`caosField.tsx`)
- [x] **Paridad óptica de logos de terceros** — `opticalBox()` iguala por tinta medida, no por área de caja. Dispersión de 3,08× a 1,13×
- [x] **Ninguna parada se queda sobre una pantalla que no se lee** — se sacó el contenedor de la 03.A y sus frames se repartieron sin mover la duración

### Abierto

- [ ] **F6 · ritmo fino y motion blur** — `@remotion/motion-blur` no está instalado, y desde que los vuelos llevan giro de hasta 90° hace más falta que antes
- [ ] **Replicar los vuelos complejos a los otros siete productos** — esperando el visto bueno de Diseño sobre Agentes de IA
- [ ] El panel de **Pxsol IA** sigue inferido: en la cuenta capturada aparece con candado, así que su submenú no se pudo ver
- [ ] Volver a bajar la duración — 4500 (2:30) es provisorio; el objetivo es 4050 o 3600
- [ ] **Bug 6** — `NodePivot` no le pasa `startFrame` a su `TextBlock`, así que el revelado por color del plano de énfasis de la intro no se ve nunca. Al arreglarlo hay que subir `CAOS_STRIKE_START` en el mismo commit
- [ ] **Bug 10** — cinco paradas muestran una composición del repo y no una región del `.dc`: `pms.today`, `pms.plan`, `motor.scenarios`, `motor.chat` y `erp.sale`. Otras tres son parciales. Viola la regla dura #1
- [ ] Leer los tres readme de uso obligatorio de los packs de logos (`assets/Logos externos/`). Importa: esto se proyecta en público
- [ ] Armado final

## Nota sobre el orden de trabajo

La idea original era recrear las 8 pantallas y recién después animar. **Propongo un cambio:** hacer primero **un solo producto de punta a punta** — captura, recreación, animación en Remotion, render. Toma un día y valida que las pantallas estén construidas de una forma que sirva para animar.

Si recreamos las ocho primero y en la novena hora descubrimos que hacen falta separadas en capas de otra manera, o que en vertical no entra el sidebar completo, hay que rehacer las ocho.

## Última sesión · 20 de agosto

Sesión de auditoría y cierre. Render entregado: `out/hotelga.mp4`, 4500 frames, 150,06 s.
Commit `32cd82d`.

### Qué se hizo

- **Auditoría de los seis puntos que se pidió**: los tres pedidos (están, con still
  de cada uno), barrido de nitidez, `npm run encuadre` completo, pantallas inventadas, duración
  de los 7 beats de la intro, y los stills de la convergencia.
- **Se sacó el plano contenedor de la 03.A** y sus 54 frames se repartieron: 30 al hold de los
  logos de OTAs —que con el contenedor afuera es el plano protagonista del beat— y 24 a los
  holds cortos de la intro. Los dos planos de énfasis no se tocaron: ya estaban en su tope.
- **Dos gráficas de intro nuevas**, beats 1 y 5. Ver `sistemasField.tsx` y `caosField.tsx`.
- **Paridad óptica** de los logos de pago, y **giro del mazo** de F5 acotado (Agentes de IA
  estaba en −13,6° contra +1,7° de la primera carta: el giro era proporcional al índice).
- **`assertCovers()` endurecido** con el margen que consume el blur, y el piso de escala del
  telón derivado en vez de declarado. Cambio visualmente inerte: 0 píxeles.

### Lo que dejó documentado, y es lo que más conviene leer

- `docs/11-motion-spec.md` → **advertencia nueva en el encabezado** y las seis reglas del final.
  Ese archivo describía la cámara vieja y era un riesgo de regresión.
- `docs/09-bugs.md` → bugs 7, 8 y 9 resueltos; 6 y 10 abiertos.
- `CLAUDE.md` → cuatro reglas de método, en "Cómo se trabaja acá".

### Las tres correcciones de rumbo de Diseño

Las tres acertadas, y las tres cambiaron el resultado:

1. **Los 54 frames no van al reveal de marca** — 5,40 s rompía el tope de 3,6 s que ella misma
   había fijado.
2. **Fuera el logo de los elementos de caos** — el logo es la solución del video, no el
   problema; si se cae con el desorden, el plano dice lo contrario del argumento.
3. **El caos es semántico, no decorativo** — formas sueltas flotando no son caos. La referencia
   usa cajas con frases cortas conectadas entre sí.

### Lo que queda para la próxima

Los bugs 6 y 10, la franja de bordes pendiente de que Diseño mire el MP4 en un reproductor
normal (el barrido de 32 holds no la reproduce), y el feedback de Marketing.

---

## Sesión anterior · 18 de agosto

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
