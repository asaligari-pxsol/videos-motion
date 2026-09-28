# CLAUDE.md — VIDEO TELEVISOR TV HOTELGA

Proyecto de Remotion para el video del televisor del stand de Pxsol en Hotelga.

> **Rama `horizontal-1920x1080`.** El cuadro es **apaisado**: 1920×1080. La rama
> `arquitectura-lienzo-camara` queda como la versión vertical y no se toca. Todo lo que
> este archivo dice sobre el formato vale para el cuadro de esta rama.

**Usá siempre la skill `/remotion-best-practices` al trabajar en este repo.**

## Qué es esto

Video en loop, **1920×1080**, 30 fps, **2:45 (4950 frames)** desde el 28 sep 2026 (antes 2:30, 4500), que se proyecta en un televisor
del stand. Referencia de estilo: el video de lanzamiento de ClickUp 4.0 (59 s).

⚠️ **La duración real son 4950 frames, no 55 segundos.** Los ~55 s son de una estimación
vieja que quedó en dos lugares: el `durationInFrames={55 * 30}` de la composición
`PxsolHotelgaTV` —que es un cascarón, su componente devuelve `null`— y hasta ahora en
`videoConfig.durationInSeconds`. El número que manda es **`VIDEO_DURATION_FRAMES` en
`src/world/idle.ts`**, y la composición que se renderiza es **`World`**, no
`PxsolHotelgaTV`.

Tomamos el 100% del **estilo de animación** de la referencia — ritmo, transiciones, tratamiento de tarjetas, grano, perspectiva 3D — y **nada de su paleta**.

## Reglas duras

### 1 · No inventar interfaz

Las pantallas de producto son transcripciones de capturas reales de Pxsol, recreadas en Claude Design. **No las modifiques, no agregues elementos, no "mejores" el layout.** Se importan y se animan desde afuera.

Si una pantalla necesita un cambio de diseño, se cambia en Claude Design y se vuelve a traer. Este repo no es la fuente de verdad del diseño.

**Qué cuenta como "inventar" (precisado el 18 ago 2026):** inventar es que *este repo* se saque una pantalla de la manga. Las regiones de los `.dc` — todas, incluidas las que el export anota como no salidas de una captura — las diseñó Diseño desde la estructura real del producto. **Son fuente válida y se animan.**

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

**Los cuatro conceptos de marca** (pág. 18 del manual) son el norte cuando haya duda:
**Calidad · Elegancia · Aspiracional · Minimalista.**
"Minimalista" es incompatible con gradientes saturados a pantalla completa.

### 2a · Colores de producto — permitidos, con la regla del design system

> **Decisión (18 ago 2026).** Corrige la regla anterior de este archivo, que decía *"No existen en la paleta de Pxsol: violeta, magenta, naranja. Ni siquiera como gradiente."* **Esa redacción estaba mal.** Apuntaba a los **fondos saturados a pantalla completa**, no a los acentos de producto. Los colores de producto salen del `.fig` oficial (tablero "Productos") y **son válidos**.

La regla real es de **superficie**, y la toma prestada del design system (`assets/claude-design/_ds/`, `README.md` → *"Product colors … used only on its own marketing page. The blog, global nav, footer and generic pages stay ink / red / sky"*):

| Superficie | Qué colores puede usar |
|---|---|
| **De MARCA** — intro (beats 1-7), transiciones, fondo de convergencia, cierre | **Solo** blanco `#F9F9F9` · negro `#1A1A1A` · rojo `#D20A11`. Nada más |
| **De PRODUCTO** — dentro del beat de ese producto | Blanco/negro/rojo **+ el acento de ese producto**, y solo en: chip, header de tarjeta, ícono |

Lo que **sigue prohibido**, y es lo que la regla vieja quería decir:

- Fondos saturados a pantalla completa, de cualquier color
- Gradientes de pantalla completa (el rojo→violeta del beat 7 sigue muerto)
- Un acento de producto apareciendo en un beat que no es el suyo, o en una superficie de marca
- Amarillo como acento de marca. El DS es textual: *"Yellow `#F1C200` is NOT a brand color"* — es el color del CRM y el color semántico de warning, nada más

Las 14 rampas (Oscuro / Base / Claro / gradiente) están en `docs/02-tokens.md` y en `src/tokens.ts` como `productRamps`.

#### Color semántico contra color decorativo

> **Precisión de Diseño (18 ago 2026).** Es más fina que la regla de superficie
> y la refina, no la contradice.

Varios acentos de producto **pueden convivir en un mismo cuadro si el color
está identificando al módulo que el elemento nombra.** Lo que no se puede es
usarlos como paleta decorativa.

| Caso | Veredicto | Por qué |
|---|---|---|
| `04.A El equipo` — 7 agentes, cada uno con el chip de su módulo: rojo Motor, verde PMS, violeta RMS, amarillo CRM | **Permitido** | El chip **dice** "PMS", "RMS", "CRM". El color identifica lo que el texto nombra. Es el código de color del video funcionando |
| `08.C` — barras de canal de tráfico, cada una con un color del `.dc` | **Prohibido** | "Organic Search" no es el PMS. El azul era arbitrario: cinco acentos de otros productos usados como paleta |

**El test:** si el elemento nombra un módulo, su acento es información. Si no
lo nombra, es decoración, y ahí manda la regla de superficie de §2a.

### 2b · Tipografía: Work Sans para titulares, Inter para UI

**Dos familias, con roles separados** (decisión, 18 ago 2026 — antes decía "familia única"):

| Familia | Dónde | Cómo se carga |
|---|---|---|
| **Work Sans** | Titulares, texto de marca, todo lo que es del video | `@remotion/google-fonts/WorkSans` |
| **Inter** | UI *dentro* de las pantallas de producto (`src/screens/`) — filas de tabla, labels, headers | `@remotion/google-fonts/Inter` |
| Geist Mono | Solo si aparece en una pantalla del DS | self-hosted desde `_ds/fonts/` |

**Los titulares van en SemiBold 600, no en Light 300.**

> Corrección (18 ago 2026). El Light salía de *deducir* el mapeo ambiguo del manual (4 pesos, 5 usos). El design system lo **especifica con número**: `--t-display-size: 119px` con `--t-display-weight: 600`, y el README lo confirma (*"SemiBold 600 for the biggest hero numerals"*). Una deducción pierde contra una especificación. Además el video se mira a 3-4 metros, y Light pierde trazo a esa distancia.

| Peso | Uso |
|---|---|
| Light (300) | Subtítulos. **Nunca** un titular |
| Regular (400) | Cuerpo de texto, botones |
| Medium (500) | H1–H2 del DS, resaltar partes del texto |
| **SemiBold (600)** | **Titulares de la intro (+100pt) y todo display** |

Tracking: `-0.04em` en display, `-0.02em` en H1/H2.

#### Los títulos de región van en Work Sans 400 a 28px

**Decisión (revisión de diseño) y Diseño, 18 sep 2026.** Es un rol nuevo, distinto
del de arriba: **no toca los titulares de la intro, que siguen en SemiBold 600.**

| Rol | Familia · peso · tamaño |
|---|---|
| Titulares de la intro, display de marca | Work Sans **600**, +100pt — sin cambios |
| **Títulos de región** (los 20 de las piezas del mundo) | **Work Sans 400 · 28px** |
| UI dentro de las pantallas del `.dc` | **Inter** — no se toca, es transcripción |

**La regla de fondo es dónde queda el límite de Inter:** Inter vive *dentro* de las pantallas
transpiladas, porque es la UI del producto; Work Sans vive *fuera*, y el título de una región
está afuera. El contraste entre un título y las filas de su tarjeta lo da **el cambio de
familia, no el peso**.

Eso resuelve un problema medido: los títulos estaban en **Inter 700**, más pesados que
cualquier fila del DS —que no usa 700 en ninguna—, y bajarlos de peso dentro de la misma
familia los dejaba *más livianos que las filas de su propia tarjeta*, invirtiendo la
jerarquía. Con Work Sans no compiten.

⚠️ **28px es el tamaño, y tiene tope medido.** A 30px el margen contra los 501px de alto
máximo queda en 1-2px en `rates` y `templates`; a 32px las dos se pasan solas, y
«Responder con plantilla» además envuelve. **El gate no es el tamaño sino el wrapping**: un
título que envuelve suma una línea entera (~45px) y tira la pieza sobre el techo. A 28px
entra cualquier título de hasta ~25 caracteres en los 364px útiles de una pieza de 420.

Por eso `05.C` pasó de «Tu tarifa contra la sugerida» (28 car.) a **«Tu tarifa vs. la
sugerida»** (25): a 28px el original envolvía y el cuerpo caía a 28,3px, bajo el piso de 30.

**Los 20 títulos están en cuatro archivos**, y se cambian los cuatro o el video mezcla dos
criterios: `shared/kit.tsx` (el `Tile`, cubre 13), `rms/tiles.tsx` (4), `agentes/tiles.tsx`
(3) y `shared/productTiles.tsx` (1).

**La itálica está cargada pero no se usa todavía** (`displayItalicFontFamily`, Work Sans
italic 300/400). Marketing decide dónde va. De los 13 títulos del `Tile`, sólo tres tienen un
énfasis que signifique algo —«Del buscador al *pago*», «Sincronizar *masivamente*»,
«Responder *con plantilla*»—; los otros diez son nombres de módulo, donde enfatizar media
palabra es decorado y no jerarquía.

### 2c · El logo no se improvisa

El logotipo es `PXSOL` en Negro Grafito con **la X como trazo angular rojo**. No es una tipografía con una letra de color: la X es una forma gráfica propia. Nunca tipear "PXSOL" como texto.

**Usá el vector oficial**, que ya está en el repo: `assets/claude-design/_ds/assets/pxsol-logo.svg` (fondo claro) · `pxsol-logo-white.svg` (fondo oscuro) · `pxsol-isotipo{,-white}.svg`. El README del DS: *"Never recreate the logo by hand (typeface + a drawn X) — it is wrong every time."*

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

## Principios de motion

**Decisión, 16 sep 2026.** Son el marco de cualquier trabajo sobre `cameraPath.ts`
y sobre los vuelos. Están antes que las convenciones de código a propósito: si un principio
y una constante se contradicen, la que se toca es la constante.

El detalle mecánico —cuál es el easing, cuántos frames dura un reveal— vive en §8. Esto es
el criterio.

### 1 · Los holds son 100 % estáticos

**Cero zoom continuo, cero deriva.** Un hold no se acerca "apenas", no respira, no flota.

No es gusto: **el temblor de texto en los holds fue un bug, ya diagnosticado, y su causa era
el zoom continuo.** Por eso `HOLD_PUSH_IN` está apagado en `cameraPath.ts` y el tramo del
hold une dos valores idénticos. Un hold sano da **cero** píxeles de diferencia entre dos
frames consecutivos, y se verifica renderizando los dos y comparándolos.

Cualquier propuesta de "darle vida" a un hold con movimiento de cámara es este bug otra vez.

### 2 · La fluidez vive en las transiciones, no en los holds

**El contraste entre movimiento rápido y quietud total es el efecto buscado**, no un efecto
colateral que haya que suavizar. Un video que se mueve todo el tiempo no se siente más
fluido: se siente más plano, porque no queda nada contra qué medir el movimiento.

Si un tramo se siente muerto, lo que hay que mirar es la transición que lo precede, no el
hold.

### 3 · Los vuelos usan easing asimétrico

**Aceleración fuerte, frenado largo.** El `--ease-pxs` de §8 es un out-quart justamente por
eso: sale rápido y llega despacio. Un vuelo simétrico se lee como un carro en rieles; uno
que frena largo se lee como una cámara que llega a mirar algo.

### 4 · En el pico de un vuelo, el contenido puede volverse ilegible

**Es deseable, no un defecto.** Si en el frame más rápido de un vuelo la tarjeta se lee
perfecta, el vuelo va demasiado lento.

Corolario práctico: **no se reporta como bug un still tomado a mitad de vuelo.** Los stills
que juzgan legibilidad se toman en los holds, que es donde el espectador lee.

### 5 · El tope de `paneo` atrapa regresiones, no define calidad

`npm run paneo` (regla de método 5) está calibrado sobre el **pico actual** del video: 1000
px/frame, con el clavado de apertura picando en 986.

Eso lo vuelve un detector de regresiones y nada más. **Un vuelo que entra por poco no es un
vuelo bueno: es un vuelo que todavía no empeoró.** Cuando se trabaje el motion en serio ese
número probablemente baje, y bajarlo es una decisión deliberada — no algo que se ajuste para
que pase lo que hay.

### Deuda anotada

⚠️ **El `zoomDip` 0,30 del quiebre `b4` → `b5` existe para pagar un barrido de 1566 px/frame
introducido por el reparto. NO es una decisión de motion: es compensación.** Cuando se
trabaje la fluidez, revisar si el barrido se puede bajar en vez de seguir tapándolo con
zoom.

## Convenciones de código

- Animar con `useCurrentFrame()` + `interpolate()`
- Preferir `interpolate()` antes que `spring()`, salvo física explícita
- **El easing es `Easing.bezier(0.22, 0.61, 0.36, 1)`** en todo el video (§8). Importalo de `src/tokens.ts` como `EASE_PXS`, no lo retipees
- Una composición por beat, renderizadas como clips separados
- Las pantallas se importan de `src/screens/`, no se editan
- Los ganchos de animación son los atributos `data-anim` definidos en Claude Design. Listado en `docs/08-ganchos.md`
- Pedir siempre elementos editables desde el Studio (`/remotion-interactivity`) para que Edición pueda ajustar sin código

## Cómo se trabaja acá — cinco reglas de método

Salieron de meter la pata, no de la teoría. Son cortas a propósito: cambian **cómo** se
trabaja, no qué se construye.

### 1 · Si la medición no reproduce el defecto, se reporta y se espera

**No se cambia la imagen para tapar algo que no aparece en ninguna medición.** Se dice con los
números, se propone cómo distinguir entre el render y el camino de visualización (preview del
Studio, encode del MP4, escalado del visor), y se espera.

El caso que la fijó: una franja clara reportada en los bordes. El barrido de 32 holds midiendo
15 filas y columnas por borde dio el borde inferior como **el más plano de los cuatro** (+0,61
sobre 255, contra +5,65 arriba), y el peor caso geométrico del telón deja 98–414 px de margen
contra los 21 que pide el `blur(7px)`. Subir la escala del telón habría cambiado la imagen de
los 32 holds para tapar algo inexistente.

Endurecer el *assert* que documenta la garantía sí corresponde, porque no cambia un píxel.

### 2 · Para separar la pieza del fondo, usar NITIDEZ, no brillo

El fondo lleva `blur(7px)`, así que dos píxeles verticales contiguos nunca difieren mucho. La
pieza enfocada tiene bordes de 1 px y texto, o sea que cualquier columna que la cruce tiene al
menos un salto grande de luminancia. **Umbral 45.**

Es mucho más robusto que medir por brillo: el fondo desenfocado también tiene zonas claras, y un
umbral de luminancia las confunde con una tarjeta blanca.

### 3 · Los logos de terceros se igualan por TINTA, no por área de caja

Cada SVG oficial trae **distinta cantidad de aire adentro de su `viewBox`**, y `objectFit:
contain` lo respeta. Con las tres cajas al mismo tamaño, las manchas reales daban 181, 492 y
123 px²: Mastercard tenía cuatro veces la tinta de Visa.

El `inkRatio` de cada marca **se mide sobre el render** —píxeles que se apartan del fondo dentro
de la ranura, sobre el área de la caja declarada— y no se deduce del `viewBox`. Ver
`screens/shared/logoArea.ts` → `opticalBox()`. Si se cambia un archivo de logo, hay que volver a
medirlo.

⚠️ No sirve contar solo píxeles cromáticos: hay wordmarks casi acromáticos y así se subestima su
tinta en un 20 %.

### 4 · Verificar que un proceso murió de verdad

**"Stop Task" puede reportar detenido con el proceso vivo.** Mata el envoltorio, no
necesariamente al hijo.

Pasó con un render: dos procesos de Remotion compitieron por CPU y RAM durante 40 minutos, y la
lentitud se interpretó como *"PNG es más lento que JPEG"* en vez de buscar la causa. Después de
matar un trabajo en background, **listar los procesos hijos reales** y confirmar que no queda
ninguno.

Dos corolarios de la misma familia:

- **Antes de un render largo, verificar que el formato de salida sirva para la herramienta que
  va a medirlo.** `remotion render --sequence` sale en **JPEG por defecto**, y los artefactos
  del formato contaminan la sonda de nitidez: hay que pedir `--image-format=png`.
- **El Studio escribe al código fuente.** Cerrarlo antes de commitear y revisar `git status`
  buscando archivos que nadie tocó (ver `docs/09-bugs.md` → bug 9).

### 5 · Los cinco chequeos, y se corren los cinco

**Antes de todo render, y antes de todo commit que toque el mundo, la cámara o una región:**

```bash
npx remotion compositions                    # 30 composiciones — 22 + los stills de la 09.E, la 05.D, la 06.A, la 01.B y la 04.D + el medidor de regiones
npx --no-install tsx scripts/encuadre.ts     # 32/32 regiones
npx --no-install tsx scripts/recorrido.ts    # 4/4 chequeos del recorrido
npx --no-install tsx scripts/paneo.ts        # 45/45 vuelos
npx tsc --noEmit                             # sin errores
```

⚠️ **`npm run encuadre`, `recorrido` y `paneo` fallan tal cual**: `tsx` no está en
`node_modules`. Van con `npx --no-install tsx scripts/<script>.ts`.

Cada uno cubre algo que ningún otro mira, y los cinco se ganaron el lugar rompiendo algo:

| Chequeo | Qué mira | Qué se le escapa a los demás |
|---|---|---|
| `remotion compositions` | bundlea y evalúa el árbol entero | **es el único que evalúa `REGION_WINDOWS`** y sus consumidores (`Wash.tsx`, `Backdrop.tsx`, `ProductNode.tsx`) |
| `encuadre` | zoom, cuerpo de letra, que la pieza entre | — |
| `recorrido` | cierre del loop, mensajeros, velocidad **angular** (la rotación) | — |
| `paneo` | velocidad de **traslado**, en px de pantalla por frame | ninguno de los otros cuatro mira el traslado |
| `tsc --noEmit` | tipos | — |

**El caso que fijó `compositions`:** al cablear el `focusDy`, el cinturón de
`REGION_WINDOWS` quedó comparando el punto de la parada contra el centro de la pieza en vez
de contra el punto con `focusDy`, y **descartaba las 26 regiones recortadas sin tirar
error**. `encuadre` y `recorrido` daban verde. El síntoma apareció tres capas más abajo, en
`Wash.tsx`, y **recién a los 7 minutos de render**.

**El caso que fijó `paneo`** (16 sep 2026): al abrir la diagonal de la intro al ancho del
mundo, el vuelo del pivot pasó a barrer 1566 px de pantalla por frame y el de entrada al PMS
1906 —el cuadro entero, dos veces, en un frame—. **Los cuatro chequeos anteriores daban
verde en los dos casos**, porque ninguno mide traslado. El defecto sólo aparecía mirando el
video.

`paneo` mide **píxeles de pantalla, no de mundo**: no es lo mismo un vuelo largo con la
cámara abierta que uno corto con la cámara encima. Por eso el arreglo de un vuelo demasiado
rápido casi siempre es un `zoomDip` en su parada, no acortar la distancia. El piso del
`zoomDip` es `LOD_FLOOR_ZOOM` (0,25): por debajo, el cierre de `cameraPath.ts` tira error
con el valor mínimo exacto.

⚠️ **El tope de 1000 px/frame está calibrado sobre el pico actual del video** —el clavado
de apertura pica en 986— y por lo tanto **sirve para atrapar regresiones, no como objetivo
de calidad.** Un vuelo que entra por poco no es un vuelo bueno; es un vuelo que todavía no
empeoró. Cuando se trabaje el motion en serio ese número probablemente baje.

Tres corolarios:

- **Un descarte silencioso es peor que un throw.** El cierre de `REGION_WINDOWS` ahora cuenta
  que quede una ventana por región y tira si no cierra
- **Cuidado con enmascarar el exit code.** `remotion render … | grep -v "npm notice"` devuelve
  el status del `grep`, no el de Remotion: un render que abortó reporta **éxito**. Usar
  `set -o pipefail`, o no piped
- **Verde en cuatro no es verde.** Los dos casos de arriba pasaron todos los chequeos que
  existían en su momento. Cuando un defecto se cuela entero, lo que falta no es correr más
  veces los mismos cinco: es el sexto

## Zona segura

El manual define zona segura: el contenido ocupa ~80% del cuadro.

- **Margen horizontal mínimo: 120px** (no 50px, como se indicó en versiones previas de este archivo)
- Margen vertical: **70px**. Era ≥100 por overscan del televisor y **bajó a 70 el 16 sep 2026**,
  midiendo: es lo que permite encuadrar 501px de pieza con el cuerpo justo en el piso de 30
  (`docs/PENDIENTE-HORIZONTAL.md` §2). El número vive en `tokens.ts` → `safeZone`
- Tipografía grande: se mira caminando, de reojo, a 3-4 metros

En 1920×1080 eso deja **1680×940 de zona útil**. Los márgenes viven en un solo lugar,
`tokens.ts` → `safeZone`, y `framing.ts` los lee de ahí.

### El recorte de encuadre: `focusH` + `focusDy` al borde superior

**Las piezas de producto son retrato y el cuadro es apaisado.** Un tile de 420×700 contra
880 px de alto útil da zoom 1,26 y un cuerpo de 20px, por debajo del mínimo de 30 que se lee
a 3-4 metros. En el cuadro vertical no pasaba: ahí el eje que apretaba era el ancho
(840/420 = zoom 2,0) y los 1720 px de alto sobraban.

El arreglo **no toca ningún componente de tile, ni `bodyFontSize`, ni `MIN_BODY_PX`** — el
televisor es el mismo panel físico, así que 30px siguen siendo 30px reales. Lo que cambia es
**cuánto de la pieza se encuadra**:

- **`focusH: 455`** en las 26 regiones recortadas. `zoomToFrame()` usa `focusH` en vez de `h`,
  así que el zoom sube a 1,93 y el cuerpo a 30,9px. 455 es el máximo que se puede encuadrar
  sin bajar de 30 (el límite exacto es 469)
- **`focusDy = -(h - focusH)/2`**, que alinea el recorte al **borde superior** de la pieza

⚠️ **Hay una excepción, y es un plano distinto, no una variante de éste.** Un **push-in**
—una ventana sobre la pantalla real, como `ErpRowsPlane` (09.B) o `CrmInboxPlane` (06.A)—
puede cortar **arriba**, porque no encuadra una tarjeta con su título sino un fragmento que
termina donde termina el contenido. Lo que nunca se hace es lo que este `focusH` evita: una
fila partida al medio.

⚠️ **El signo importa y está verificado, no deducido.** El mundo tiene y positiva hacia abajo
(`Node.tsx` → `top: node.y`, nodo anclado por su centro), así que un `focusDy` **negativo sube
el encuadre**. Alinear arriba es lo que garantiza que **el título de la tarjeta entre siempre**;
el corte cae abajo, que es la figura de *"la interfaz sigue más allá"* que el plano del rail ya
usaba.

Sin el `focusDy` el recorte queda **centrado** en la pieza, y ahí una tarjeta recortada pierde
el título por arriba **y** su última fila por abajo a la vez. Eso se lee como error de render,
no como encuadre.

Dos cosas que la medición **no** cubre y hay que mirar en un still:

- **Dónde cae el corte de abajo.** El borde de arriba está garantizado por construcción; el de
  abajo cae donde caiga, y no hay medidor de bordes de fila en el repo. Derivarlo del CSS no
  sirve: el modelo da 533px para `PmsOccupancyTile` contra los **610 medidos**, 13% de error,
  más que una fila entera
- **`suppliers-rows`** es la única región que fallaba por **chica** (zoom 4,00 sobre el tope de
  3,0), así que se ensancha en vez de recortarse: la ventana pasa de 420 a 840 px. Qué columnas
  entran ahora no está medido sobre un still

## Las cuatro técnicas firma a replicar

Del análisis de la referencia (detalle completo en `docs/03-beats.md`):

1. **Tarjeta sólida con sombra en capas** — ~~vidrio esmerilado~~. Ver §7
2. **Código de color por producto** — un acento por producto, consistente en todo el video. Sujeto a la regla de superficie de §2a
3. **Mosaico → colapso en mazo → logo** — la metáfora de convergencia. `perspective` + `rotate3d`
4. **Vórtice radial** — tarjetas en círculo apuntando hacia afuera, girando hasta quedar de canto

Más dos detalles que hacen la mitad de la sensación premium:

- **Grano de película** sobre todo el video (~4-6%, overlay). Evita el banding
- **Gradiente mesh animado** de fondo — el `meshDrift` del DS, ver §8

### 7 · Glassmorphism: PROHIBIDO

> **Decisión (18 ago 2026).** El vidrio esmerilado venía de la referencia de ClickUp, no de Pxsol. El README del design system es textual: *"Pxsol intentionally avoids tech-bro gradients, **glassmorphism panels**, and cool blue/violet palettes."* Se saca.

Las tarjetas del video son **sólidas**:

| | Valor | Token del DS |
|---|---|---|
| Superficie | sólida — `#FFFFFF` o `#F9F9F9`, sin alpha | `--pxs-paper` / `--bg-2` |
| Radio | **26px** | `--radius-hero` |
| Sombra | en capas, **tintada con ink `#000017`** — nunca negro puro | `--shadow-card` / `--shadow-elevated` / `--shadow-hero` |
| Borde | hairline `#E4E4E7`, **o** sombra. Nunca los dos | `--pxs-stroke` |

`backdrop-filter` se permite en **un solo lugar**: el marco alrededor de una captura de pantalla (`blur(10px)`, es el patrón del DS para el frame de screenshots). **Nunca en un panel de UI**, nunca en una tarjeta de contenido, nunca en un fondo.

### 8 · Motion — el easing es uno solo

Del design system (`_ds/colors_and_type.css`, sección MOTION). **Es el easing de todo el video**, no una opción entre varias:

```ts
Easing.bezier(0.22, 0.61, 0.36, 1)   // --ease-pxs, out-quart suave
```

| Token | Valor | Frames @30fps | Uso |
|---|---|---|---|
| `--dur-hover` | 140ms | ~4 | Micro-respuesta |
| `--dur-ui` | 200ms | **6** | Transición de UI: un chip, un badge, un contador |
| `--dur-reveal` | 500ms | **15** | Entrada de un elemento: tarjeta, título, widget |

Reveals: fade + `translateY(8px → 0)`. Nada de parallax grande.

El **fondo animado** usa el `meshDrift` del design system, no el ciclo de 20 s que estaba inventado acá:

```css
@keyframes meshDrift {
  0%   { transform: translate3d(0,0,0)     scale(1.10); }
  50%  { transform: translate3d(-4%,3%,0)  scale(1.25); }
  100% { transform: translate3d(0,0,0)     scale(1.10); }
}
```

### 8b · Transpilar un `.dc`: el camino obligatorio

Los 11 exports de Claude Design traen **los mismos tres problemas de paleta**,
siempre en el mismo lugar: la tarjeta módulo. Verificado con grep sobre los 11.

**No se corrigen a mano.** Se usa `src/screens/shared/dcSurface.ts`:

| En el `.dc` | Qué se hace |
|---|---|
| `backdrop-filter: blur(24px)` + radio 28 + sombras en negro puro | `dcCardSurface` — sólida, radio 26, sombras tintadas con ink (§7) |
| `mesh-bg`: rojo al 85 % + violeta al 75 % + azul al 80 % sobre `#14001C` | **No se transpila.** El fondo lo pinta `MeshGradient` (§2) |
| Chips de sub-producto con color propio | `dcChipStyle(ramp)` — acento del paraguas (§2a) |

Corregirlo a mano una vez por producto es exactamente lo que se olvida al
sexto. Si aparece un cuarto problema, se agrega al helper, no a la pantalla.

**Además, siempre:**

- **`AppShell` compartido**, nunca el sidebar de la captura. El rail es el mismo
  en los ocho productos; cuando estaba duplicado dentro del PMS tenía a Pxsol IA
  con candado y nadie lo veía desde los otros
- **Todos los datos por `src/screens/shared/demo.ts`.** Si cada pantalla escribe
  su propio "Hotel Demo", al décimo se le escapa uno real
- **Conservar los `data-anim`** y anotarlos en `docs/08-ganchos.md`
- **Se usan TODAS las regiones de cada `.dc`, y todas se animan.** Incluidas las
  que el export marca como "no sale de una captura": Diseño las diseñó a partir
  de la estructura real del producto, así que **no son interfaz inventada** en el
  sentido que prohíbe la regla dura #1 (decisión del 18 ago 2026). El material
  de los 11 `.dc` es la fuente y alcanza — no se pide nada más

### 9 · Íconos: `lucide-react`, no el CDN

El export de Claude Design carga lucide desde `unpkg.com/lucide@latest`. **No sirve para render offline** y `@latest` no es reproducible. En el repo se usa el paquete `lucide-react`, con versión fija. 24×24, stroke 1.5, line-style.

## Estructura

```
src/
  screens/
    pms/         ← el PMS transpilado del .dc. NO EDITAR a mano
  scenes/
    intro/       ← los 7 beats
    products/    ← ProductBeat + los datos de los 10 productos
  components/    ← SolidCard, Grain, MeshGradient, helpers 3D
  tokens.ts      ← paleta de marca + rampas de producto + motion
docs/            ← ver README.md para el índice
assets/
  claude-design/ ← el export. Fuente de verdad del diseño, NO EDITAR
    *.dc.html    ← las 11 páginas (fuente, con templating x-dc)
    _ds/         ← design system: tokens, fuentes, logo oficial en SVG
    assets/      ← íconos de producto, logos de OTAs, agentes
  capturas/      ← PNG de referencia (ayuda.pxsol.com)
  marca/         ← logo, iconos
```

**`assets/claude-design/` es de solo lectura.** Si una pantalla necesita cambiar, se cambia en Claude Design y se vuelve a exportar (regla dura #1). `Standalone/` no se copia al repo: son las mismas 11 páginas empaquetadas, 30 MB de contenido derivado.

## Documentación del proyecto

Leer `README.md` para el índice completo. Los importantes:

- `docs/03-beats.md` — el mapa de beats, plano por plano. **Documento central**
- `docs/02-tokens.md` — tokens
- `docs/06-fuentes.md` — de dónde sale cada captura, y los riesgos detectados
- `docs/07-prompt-claude-design.md` — el spec de cómo vienen construidas las pantallas
