# Bugs

**Hay dos bugs abiertos: el 6 y el 10.** Resueltos: los tres de la intro (1, 2 y 3) en `ea8ed97`; el del lienzo (5), el del re-rasterizado (7) y el del Preflight (8) el 19 ago 2026; el del Studio (9) el 20 ago.

Documento vivo. Cada bug tiene: qué se ve, dónde está en el código, y la causa raíz confirmada contra el render — no una hipótesis sin chequear.

Verificado con `npx remotion still Intro --frame=N` sobre la composición `Intro` completa, no sobre los beats sueltos (los bugs 1 y 3 son de la interacción *entre* dos beats, no se ven aislando uno solo).

**Estado (18 ago 2026):** los bugs 1, 2 y 3 están **RESUELTOS** en el commit [`ea8ed97`](../../commit/ea8ed97) — *"fix: arreglar los 3 bugs de la intro (scale transitions + overflow Beat 3)"*, de Edición. Verificados contra stills antes/después. Diagnóstico: los tres venían de apilar demasiadas capas de animación en simultáneo sobre el mismo corte (stagger + secondary animation + scale transition + opacity crossfade del fondo). El arreglo en los tres casos fue **sacar una capa**, no agregar código para compensarla. `npx tsc --noEmit` corrido después de cada arreglo, sin errores.

---

## 1 · Solape excesivo en las scale transitions — RESUELTO en `ea8ed97`

> Arreglado por Edición el 18 ago 2026. Archivos tocados: `Beat2Planillas.tsx`, `Beat3Canales.tsx`, `Beat6Puente.tsx`.

**Qué se veía:** en 2→3, durante varios frames se leían **las dos frases enteras superpuestas** — "Cada canal, un mundo aparte." encima de "Planillas que no se hablan entre sí." Confirmado también en 3→4 y 6→7.

**Causa raíz confirmada:** la ventana de scale transition (`overlapFrames` = 9 frames) es más corta que la entrada de palabra (`wordEntranceDuration`, 14–20 frames) — eso ya estaba diagnosticado. Pero lo que hacía el solape *visible* era una capa más: el fondo de pantalla completa de Beat2/Beat3/Beat6 tenía `opacity: exitOpacity` además de `scale: exitScale`. Esa opacidad dejaba pasar el "peek" del beat siguiente (montado detrás, semitransparente) durante toda la ventana de salida — el compositor mezclaba el texto que se iba (a través del fondo cada vez más transparente) con el texto que ya estaba entrando detrás.

**Qué se sacó:** el `opacity: exitOpacity` del contenedor de **fondo** en `Beat2Planillas.tsx`, `Beat3Canales.tsx` y `Beat6Puente.tsx`. El fondo ahora solo hace `scale` (el zoom de cámara se mantiene) y nunca fade — corta seco al terminar el beat. El fade de salida se re-aplicó al contenedor de **contenido** (el texto), que es donde ya vivía la necesidad real de desvanecerse. No se tocó `overlapFrames` ni `wordEntranceDuration` — no hizo falta: al no dejarse ver el "peek" a través de un fondo transparente, no hay ventana en la que ambas frases convivan.

**Efecto colateral bueno:** esto también eliminó un artefacto no documentado que aparecía 1–2 frames *después* del corte (un remanente fantasma del texto anterior sobre el primer frame del beat entrante) — desapareció al dejar de aplicar cualquier opacidad fraccional al fondo.

---

## 2 · Texto fuera de cuadro en Beat 3 — RESUELTO en `ea8ed97`

> Arreglado por Edición el 18 ago 2026. Archivo tocado: `Beat3Canales.tsx`.

**Qué se veía:** en Beat 3, la línea "un mundo aparte." se salía directamente del cuadro de 1080px por los dos lados — se perdía la "u" de "un" a la izquierda y el final de "aparte." a la derecha. Confirmado con un still de la composición standalone `Intro-Beat3-Canales` (bug estático, no de transición).

**Causa raíz confirmada:** el contenedor de línea es `display: flex` sin `flexWrap` y sin `max-width` — a `fontSize: 120` en Work Sans, "un mundo aparte." mide más que los 840px de zona segura (y más que los 1080px del cuadro completo).

**Qué se sacó:** no se agregó `max-width` ni `flexWrap` (eso hubiera sido una capa nueva de compensación). Se bajó `fontSize` de **120 a 92** — el mismo valor que ya usa Beat 2 en la intro, así que de paso queda más consistente con el resto. Verificado con un still: la línea más larga ahora entra con margen dentro de los 840px de zona segura (~115px–955px sobre 1080, contra el mínimo de 120px que pide el manual).

---

## 3 · Fondo fuera de paleta durante las scale transitions — RESUELTO en `ea8ed97`

> Arreglado por Edición el 18 ago 2026 (mismo cambio que el bug 1 — es la misma línea de estilo).

**Qué se veía:** durante 2→3 y 3→4, el fondo completo se veía de un gris medio fuera de paleta (~`#9a9a9a`) — ni `#F9F9F9` ni `#1A1A1A`, un tercer color que no existe en `docs/02-tokens.md`.

**Causa raíz confirmada:** exactamente la misma que el bug 1 — el `opacity: exitOpacity` en el contenedor de **fondo**. Un fondo negro opaco perdiendo opacidad sobre un fondo blanco opaco montado detrás es, por definición, un crossfade de color: a mitad de camino el compositor promedia los dos y da gris. No era hardcodeado en ningún lado — era un resultado emergente de esa única línea de estilo.

**Qué se sacó:** el mismo cambio que en el bug 1 (es el mismo `opacity: exitOpacity` en el mismo lugar) — al dejar el fondo siempre en opacidad 1 y mover el fade al contenido, el fondo nunca se mezcla con el del beat vecino: corta seco de un color sólido de la paleta a otro. Verificado con stills en 2→3 y 3→4: ya no aparece ningún gris intermedio en ningún frame.

**Nota para el próximo que anime un corte con scale transition:** el patrón correcto es **`scale` en el contenedor de fondo, `opacity` en el contenedor de contenido** — nunca los dos en el mismo contenedor de fondo. Ver `Beat4Contexto.tsx`, que ya seguía este patrón desde el principio (por eso nunca tuvo este bug).

---

## 4 · Beat 4 — el que quedó bien, usarlo de referencia

**"Contexto perdido."** sigue siendo el único beat de los siete que nunca tuvo ninguno de los problemas de arriba:

- Una sola palabra por línea ("Contexto" / "perdido.") — nunca se acerca al ancho del cuadro, por eso nunca disparó el bug 2.
- Fondo negro absoluto (`#000000`) sostenido durante todo el beat, y el `scale` de entrada (`enterScale`) vive en el `div` del texto, no en el contenedor de fondo — el patrón que los bugs 1 y 3 terminaron adoptando también.
- Layout centrado sin `flex` con `gap` en la línea — cada línea es un `<div>` simple.

Sigue siendo el punto de partida recomendado para cualquier beat nuevo que use scale transition o tipografía grande.

---

## 5 · El vuelo triple deja frames sin nada en foco — RESUELTO (19 ago 2026)

**Qué se veía.** En el beat de ERP, entre dos paradas, un frame donde el cuadro es
**solo fondo desenfocado**: ninguna pantalla, ninguna tarjeta. Duraba ~13 frames, medio
segundo. Diseño lo reportó como *"por momentos se ve raro, como si no hubiera nada"*.

**Dónde estaba.** `src/world/nodes/ProductNode.tsx`, en la ventana de montaje de regiones.

### La hipótesis que parecía obvia y era falsa

El vuelo sospechoso hacía **tres cosas a la vez en 44 frames**: traslación entre dos
regiones, giro de 90° (la contra-rotación que salía del plano contenedor apaisado) y un
`zoomDip`. El giro tira la pieza de destino fuera del cuadro justo mientras el zoom está
en su mínimo, así que el hueco caía en el medio del vuelo. Encajaba.

**Se sacó el contenedor rotado y el hueco no se cerró: se movió.** Los frames vacíos
pasaron de 3303–3333 a 3365 y 3447. Eso descartó la rotación como causa.

### La causa raíz real: la ventana de montaje era asimétrica

```ts
// Antes
frame >= w.arrival - w.travelFrames - REGION_FADE_FRAMES &&
frame <= w.arrival + w.holdFrames + 3
```

La región se montaba **con toda la anticipación del vuelo de entrada** y se desmontaba
**3 frames después de terminar su hold**. O sea: en el vuelo que va de la región A a la
región B, A ya se desmontó y B todavía no se montó. Con las regiones de ERP a 1050
unidades de mundo de distancia —2100 px de cuadro a zoom 2,0— ninguna de las dos cae
dentro del cuadro en el medio del tramo. Cuadro vacío.

El `+ 3` alcanzaba cuando los vuelos internos eran de 12 frames y las regiones estaban
pegadas. Dejó de alcanzar cuando los push-in se separaron.

**El arreglo** es hacer la ventana simétrica, tomando la duración del vuelo de salida de
la ventana siguiente:

```ts
const exitTravel = REGION_WINDOWS[i + 1]?.travelFrames ?? 0;
frame <= w.arrival + w.holdFrames + exitTravel + REGION_FADE_FRAMES
```

⚠️ **Era un bug global, no de ERP.** La asimetría afectaba a los ocho productos; ERP solo
fue el primero en tener regiones lo bastante separadas para que se viera. Arreglarlo en
`ProductNode` lo cierra en todos.

### La sonda por nitidez

Lo que hizo medible el bug, y sirve para cualquier plano de ahora en adelante. Vive en el
scratchpad como `extension.mjs`; el criterio se puede reimplementar en diez líneas:

> **El fondo lleva `blur(7px)`, así que dos píxeles verticales contiguos nunca difieren
> mucho. La pieza enfocada tiene bordes de 1px y texto, o sea que cualquier columna que la
> cruce tiene al menos un salto grande de luminancia. Umbral 45.**

Para cada columna del PNG se guarda el salto vertical máximo; el `bbox` de las columnas
que pasan el umbral es la **extensión de la pieza en foco**. Devuelve qué porcentaje del
ancho y del alto del cuadro ocupa lo que está nítido.

Es mucho más robusto que medir por brillo: el fondo desenfocado también tiene zonas
claras, y un umbral de luminancia las confunde con una tarjeta blanca.

**El barrido de ERP después del arreglo** — ningún frame por debajo del 50 % del ancho en
foco en el tramo, que era el criterio de aceptación:

| Frame | En foco | Dónde |
|---|---|---|
| 3365 / 3368 | 74,6 % / 77,8 % | El hueco de la primera vuelta, cerrado |
| 3447 / 3450 | 86,1 % / 72,6 % | El segundo hueco, cerrado |
| 3173 → 3297 | 74,2 – 77,5 % | Vuelos internos, piso 74,2 % |
| 3372 / 3454 | 77,8 % / 77,1 % | Entradas a los dos push-in |

### Lo que queda abierto, y es por diseño

Los **vuelos entre productos** (3057→3095 de entrada, 3548→3586 de salida) sí tienen
frames por debajo del 50 %: la sonda da 11,2 % en 3082 y nada medible en 3070 y 3562.

Eso **no es este bug**. Esos vuelos bajan a zoom ~0,36 a propósito, porque es el zoom al
que se ve el camino entero y el pulso mensajero viajando por él (`docs/11-motion-spec.md`).
A ese zoom el afiche de producto ocupa ~36 % del ancho, y con el `arc` del vuelo los dos
afiches quedan momentáneamente fuera del cuadro. El plano es de **red**, no de pieza.

Es idéntico en los ocho beats y es una decisión de puesta en escena, no un defecto de
montaje. Si Diseño lo quiere cerrado, se cierra bajando el `arc` o subiendo el piso de
`zoomDip` de los siete vuelos `rail` — pero se paga con el pulso mensajero, que es lo que
le da causa al movimiento de cámara.

---

## 6 · El beat 5 nunca muestra su revelado por color — ABIERTO (20 ago 2026)

**Qué se ve.** Nada, y ése es el problema. `Es hora de terminar con el caos.` es el plano
de **ÉNFASIS** de la intro —3,0 s, el hold más largo de los siete— y su texto aparece ya
terminado. La mecánica 1 del spec (`docs/11-motion-spec.md`), que es la mecánica de
revelado de todo el video, en este plano **no se ve nunca**.

**Dónde está.** `src/world/nodes/introNodes.tsx`, en `NodePivot`. Es el único de los siete
planos de intro que monta su `TextBlock` **sin pasarle `startFrame`**:

```tsx
// NodePivot — el único sin startFrame
<TextBlock on="dark" color={colors.white} fontSize={92} lines={[…]} />

// Los otros seis, incluido el vecino NodeContexto
<TextBlock … startFrame={startFrame} />
```

Contado sobre el archivo: 6 de los 7 `TextBlock` reciben `startFrame={startFrame}`.

**Causa raíz confirmada.** `TextBlock` declara `startFrame = 0` como default. Sin la prop,
el revelado por color de este beat se agenda desde el **frame 0 del video**, no desde la
llegada de la cámara: `wordStart(0, i)` con 6 palabras termina de asentarse en el frame 26
(`blockSettled`), y la cámara llega en el **391**. O sea que las seis palabras llevan 365
frames en su color final antes de que alguien las mire.

No es una hipótesis: es la misma razón por la que existe el párrafo *"`startFrame`: cuándo
se revela el texto"* en el encabezado de `introNodes.tsx`, que explica exactamente este
riesgo — *"sin eso, el texto se oscurecería en el frame 0 del video, cuando la cámara
todavía está en el plano general y nadie lo está mirando"*.

**Por qué no se arregló hoy.** Decisión: se anota y se atiende aparte. El
arreglo es una línea, pero **no es gratis**, porque hay algo colgado de este bug:

> ⚠️ `CAOS_STRIKE_START` se bajó de 40 a **10** el 20 ago 2026, y la justificación fue
> justamente este bug: como el texto ya está revelado al llegar, esos 40 frames eran tiempo
> muerto. La gráfica del caos (`nodes/caosField.tsx`) cuelga su caída del frame en que el
> tachado completa el trazo, que hoy es el **415**.
>
> El día que se pase `startFrame`, el bloque va a tardar 26 frames en asentarse y el
> tachado en 10 se va a dibujar sobre palabras todavía grises — los "dos cosas a la vez"
> que el comentario original quería evitar. **Hay que subir `CAOS_STRIKE_START` a 30 como
> mínimo en el mismo commit**, y volver a chequear que la caída más los 30 frames de cuadro
> limpio sigan entrando en los 90 del beat. Con el tachado en 30 completa en el 435 y
> quedan 46: entran, con el cuadro limpio bajando de 30 a 10 frames.

**Cómo verificarlo.** Un still del frame 395 (cuatro frames después de la llegada) tendría
que mostrar las palabras a medio revelar y hoy las muestra en su color final.

---

## 7 · Animar la `opacity` del fondo re-rasterizaba la pieza enfocada — RESUELTO (19 ago 2026)

**Qué se veía.** En el hold de la 09.D, la tarjeta enfocada quedaba quieta 81 frames y de
golpe cambiaba **1.144 píxeles con delta 81** en el frame 3538. La pieza no se movía: cambiaba
cómo se dibujaba. El texto chico y los filetes de 1 px se veían distintos de un frame al otro.

**Dónde estaba.** `src/world/Backdrop.tsx`, en el fundido de salida del fondo desenfocado.

**Causa raíz confirmada.** El frame 3538 es exactamente donde arrancaba el fadeout. Al bajar la
`opacity` de 1, Chrome promueve esa capa a **compositada**, y al promoverla re-rasteriza el
texto de la pieza enfocada, **que es una hermana en el mismo contexto de apilado**. No es que
la pieza se moviera: es que pasó a dibujarse por otro camino.

**Probado y descartado:** mover la `opacity` a un envoltorio interno. Da exactamente el mismo
número — la promoción ocurre igual.

**El arreglo.** El fundido **no se hace con `opacity`**. Es un velo del color del telón que
sube encima del fondo, y la capa del fondo queda en opacidad 1 siempre. Animar un **color** no
promueve nada, y el resultado visual es idéntico porque lo que hay detrás del fondo es
justamente ese color.

Es la misma familia que ya documentan `Camera.tsx` (nada de `will-change`) e `idle.ts` (sin
contexto 3D cuando el idle es cero): **una capa compositada que aparece cambia el rasterizado
de lo que tiene al lado.** Si aparece un cuarto caso, va en esta lista.

---

## 8 · El Preflight de Tailwind no deja que un `<Img>` desborde su contenedor — RESUELTO (19 ago 2026)

**Qué se veía.** Un sliver claro de altura completa en el borde derecho de las tres capturas
del mosaico de webs (`08.A`). Se identificó midiendo columnas sobre el still: x 909 con desvío
**0,1 en 90 filas muestreadas**, o sea una franja uniforme — la firma de un riel de barra de
scroll, no de contenido.

**Dónde estaba.** `src/world/nodes/webPlanes.tsx`, en el `<Img>` de cada captura.

**Causa raíz confirmada.** `src/index.css` importa Tailwind, y su **Preflight trae
`img { max-width: 100% }`**. Un `width` inline **no vence** a un `max-width` de hoja de
estilos: en vez de medir 767,6 px y ser recortada por la caja de 758, la imagen se comprimía a
758 y entraba **el ancho completo del archivo**, barra de scroll del navegador incluida, solo
más chica.

**El arreglo.** `maxWidth: "none"` explícito en el estilo del `<Img>`. No es decorativo y no se
saca.

⚠️ **Vale para cualquier `<Img>` del repo que tenga que desbordar su contenedor**, que es el
patrón de todos los push-in. Si aparece un recorte que “no toma”, esto es lo primero que hay
que mirar.

---

## 9 · El Studio escribe al código fuente — RESUELTO (20 ago 2026)

**Qué se veía.** `src/components/Grain.tsx` aparecía modificado en `git status` sin que nadie lo
hubiera editado, con una línea agregada:

```diff
     <Interactive.Svg
       name="Grano de película"
       ...
+      from={-139}
```

**Causa raíz confirmada.** Es un `Interactive.Svg`, o sea uno de los elementos editables desde
el Studio (el patrón que pide `/remotion-interactivity` para que Edición pueda ajustar sin
código). **Un arrastre en el timeline del Studio escribe la prop de vuelta al archivo.** No fue
una decisión: fue un arrastre accidental con el Studio abierto.

**Por qué importaba más que otros archivos.** El grano es la capa que cubre todo el cuadro al
5 % de opacidad y es **una de las cuatro capas periódicas** que `assertLoopCloses()` audita
(`GRAIN_CYCLE_FRAMES = 90`). Un offset de −139 le corre la fase, y eso no se ve mirando el
video de corrido: se ve como un salto de textura cada vez que el loop reinicia, en un stand,
durante ocho horas. `tsc` y `eslint` pasan igual.

**El arreglo.** `git checkout --` del archivo. Y la lección operativa: **el Studio es una
herramienta de escritura, no de solo lectura.** Auditados los 19 `Interactive.*` del repo — los
otros 18 solo llevan `name` y `style`, o props que llegan por variable, así que no tienen dónde
recibir un arrastre sin que se note.

> **Regla:** cerrar el Studio antes de commitear, y revisar `git status` buscando archivos que
> nadie tocó.

---

## 10 · `p7-erp.sale` muestra una tarjeta del repo, no una pantalla del `.dc` — **PARCIALMENTE RESUELTO** (17 sep 2026)

**Qué se ve.** La parada rotulada `09.E · La venta del bar baja el stock por receta`
(frames 3185–3285) muestra un ticket de bar: *Bar · Mesa 4*, *Gin tonic*, *$ 8.400*, y una
receta descontando stock.

**Causa raíz confirmada.** La `09.E` del `.dc` es **`PosInventory`**: una tabla de inventario
con 12 insumos, con código, categoría, stock y último movimiento. Verificado extrayendo la
sección del export: las cadenas `"Gin tonic"`, `"Mesa 4"` y `"Agua tónica"` **no existen en
ninguno de los 11 `.dc`**. La tarjeta la compuso este repo, que es exactamente lo que prohíbe
la regla dura #1.

**No es la única.** El mismo chequeo, cruzando lo que renderiza cada parada contra el
`renderVals()` de su `.dc`, encontró cuatro más del mismo tipo:

| Parada | Rótulo | Qué dice el `.dc` de verdad |
|---|---|---|
| `p1-pms.today` | 01.A | La 01.A es el panel de bienvenida (saludo, arribos, novedades). **No tiene tira de KPIs**: `82 %`, `38 de 46` y `OCUPACIÓN DE HOY` no están en ningún `.dc` |
| `p1-pms.plan` | 01.B | La 01.B es la grilla de 30 días con las reservas como barras. La lista de 6 habitaciones con chips de estado no existe, y `productTiles.planRooms` **sombrea** al `planRooms` real de `pms/data.ts` |
| `p2-motor.scenarios` | 02.F | El `.dc` trae `RACK - BAJA (-10%)`, `RACK - BAJA (-20%)`, `FIN DE SEMANA (+15%)` por fecha. Ni un nombre coincide, y la columna Activo/Pausado no existe |
| `p2-motor.chat` | 02.G | El `.dc` trae 5 burbujas con texto propio y un bloque `outcome`. Acá hay 4 reescritas |

Y tres parciales, donde la estructura sale del `.dc` pero se le agregó o reescribió contenido:
`p6-crm.inbox` (la columna de canal Correo/WhatsApp/Booking se agrega acá; en el `.dc` las
cinco filas son mails), `p6-crm.templates` (nombres recaseados y la columna de uso
reemplazada), y `p5-rms.chart` (las dos líneas no son las series de la 05.C sino 7 puntos
armados desde el `decisionRows` de la 05.D, más un punto extrapolado).

**Agravante.** Las transpilaciones fieles **existen y no las usa nadie**:
`MotorScenarios.tsx`, `MotorAgentChat.tsx`, `AgentesRoster.tsx` y `ChannelBulkSync.tsx` tienen
**cero referencias** desde `src/world` o `src/scenes`. `PmsOccupancyPlan` y `RutinasList` solo
se usan desde `src/world/nodes/ProductScreen.tsx`, que es **código huérfano** (cero referencias
desde todo `src/`). `PmsScreenFull` aparece únicamente como fondo desenfocado.

**Por qué estuvo abierto un mes.** Decisión: se reporta y se atiende aparte. El
arreglo no es cosmético — es reemplazar cinco paradas por sus regiones reales del `.dc`, y eso
cambia altos, y con los altos cambia el zoom que calcula `framing.ts`.

### Estado al 17 sep 2026 · tres de las cinco, hechas

Se atendieron desde el otro lado: el punto 2 de `PENDIENTE-HORIZONTAL.md` venía arreglando el
**recorte** de las regiones, y el camino que eligió —reemplazar el tile por la pantalla real—
es el arreglo de este bug.

| Parada | Estado |
|---|---|
| `p7-erp.sale` | ✅ **resuelta** · pasó a `ErpPosSale`, el piloto del camino nuevo |
| `p1-pms.today` | ✅ **resuelta** · pasó a la tarjeta de arribos y salidas de la 01.A real. **El label de la región cambió**: los cuatro KPI no existían y la parada ya no los promete |
| `p1-pms.plan` | ✅ **resuelta** · pasó a una ventana sobre la grilla real, con la banda de conteos y las reservas como barras |
| `p2-motor.scenarios` | ⛔ **abierta** |
| `p2-motor.chat` | ⛔ **abierta** |

⚠️ **Las dos que quedan son el eje que el punto 2 no toca.** El barrido del 17 sep midió que
`scenarios` y `chat` **no están recortadas** (grupo A: miden 473 y 475 contra un `focusH` de
501), así que por el lado del encuadre no había nada que hacer y se les borró el `focusH` sin
tocar la pantalla. Pero su **contenido** sigue siendo el que este bug describe: inventado. Son
dos problemas distintos sobre la misma parada, y arreglar uno no arregla el otro.

### ⚠️ Corrección a la lista de parciales: `p6-crm.inbox` no era una

Este bug decía: *"la columna de canal Correo/WhatsApp/Booking se agrega acá; en el `.dc` las
cinco filas son mails"*. **Es falso**, verificado sobre el export el 17 sep 2026:
`06 CRM.dc.html` trae las cinco filas **con su chip de canal** —Correo, WhatsApp, Correo,
WhatsApp y Booking— y una nota que es textual:

> *"Los hilos entran de arriba hacia abajo y los pills de canal aparecen después, uno por uno:
> correo, WhatsApp, Booking. Es el plano que muestra que todo llega al mismo lugar."*

La lista de mails que este bug miraba es **otra región** del mismo `.dc` (la de la casilla, con
`mailbox`/`from`/`subject`). `CrmInbox` transcribe la correcta y es fiel.

Importa porque el 17 sep esa fila decidió un encuadre: al pasar `p6-crm.inbox` a la pantalla
real había que sacar contenido, y sacar una fila costaba justo la de Booking. Se sacó el título
en su lugar. **La nota del `.dc` dice que eso estuvo bien.**

## 11 · La 01.B tiene las dos columnas desfasadas medio renglón — ABIERTO (17 sep 2026)

**Qué se ve.** En la parada `p1-pms.plan`, que desde el 17 sep 2026 encuadra la grilla real, el
número de habitación **no se alinea con su barra de reserva**: queda a igual distancia de dos.
Lo mismo le pasa a la banda de arriba — `Disponibles` no cae en la fila de conteos que le
corresponde, sino entre esa y la siguiente.

**Medido**, aislando tres habitaciones con `Region-Medida` sobre la pieza a 1:1:

| | y de la pieza |
|---|---|
| etiqueta `101` | 206–254 |
| su barra (`R. Ovalle`) | 185–244 |
| paso de fila | 30 px exactos en las dos columnas |

O sea **16 px de desfasaje sobre un paso de 30**: medio renglón.

**Causa raíz, en el `.dc` y no en la transcripción.** En
`assets/claude-design/01 PMS.dc.html`, la columna izquierda arranca con el botón «Ocultar
categorías» declarado `height: 58px` **más `margin: 8px`** —74 px ocupados— y la columna de
días arranca con su encabezado de `height: 58px` **sin margen**. Son exactamente los 16 px.

**Por qué recién ahora.** El desfasaje siempre estuvo, pero la 01.B no se veía en el video: la
parada mostraba un tile inventado (ver bug 10). Al encuadrar la pantalla real a zoom 2,44 los
16 px del `.dc` pasan a ser 39 px de pantalla, y ahí se lee.

**No se toca desde el repo** (regla dura #1): si hay que corregirlo, se corrige en Claude Design
y se vuelve a exportar. Queda reportado y no tapado (regla de método 1).

**Consecuencia mientras tanto**, y está documentada en `pmsPlanes.tsx`: como el hueco entre
barras y el hueco entre etiquetas no se superponen nunca, **no existe un borde horizontal que
corte limpio**. Por eso la ventana de esa parada no termina en un hueco sino en el final del
contenido: entran seis habitaciones y el recorte cae 10 px después de la última.
