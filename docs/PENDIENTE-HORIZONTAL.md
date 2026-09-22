# Pendiente — rama `horizontal-1920x1080`

Lo que quedó sin hacer del pasaje a 1920×1080, medido. La rama
`arquitectura-lienzo-camara` sigue siendo la versión vertical y no se toca.

**Al 16 sep 2026 el único punto abierto es el 2**, y lo que le falta es una revisión
visual, no código: dónde cae exactamente el corte de abajo en las 17 regiones recortadas.

## 1 · Los nodos del intro a 1920×1080 · RESUELTO (16 sep 2026)

Los cuatro lienzos verticales hardcodeados pasaron a apaisados:

| Archivo | Antes | Ahora |
|---|---|---|
| `src/world/nodes/introNodes.tsx` | `W = 1080`, `H = 1920` | `1920 × 1080` |
| `src/world/nodes/sistemasField.tsx` | `W = 1080`, `H = 1920` | `1920 × 1080` |
| `src/world/nodes/caosField.tsx` | `W = 1080`, `H = 1920` | `1920 × 1080` |
| `src/world/nodes/ProductNode.tsx` | `POSTER 1080 × 1560` | `1560 × 1080` |

La **banda blanca vertical** con el mundo asomando a los costados desapareció: el nodo
mide exactamente lo que el cuadro y a zoom 1,0 lo llena.

### Lo que este documento daba por sentado y la medición no confirmó

> *"No alcanza con dar vuelta los números — deja el texto con el mismo cuerpo sobre un
> cuadro tres veces más ancho, o sea líneas larguísimas."*

**Eso no pasa, y el motivo es de arquitectura.** `TextBlock` no recibe un string que el
navegador reflowea: recibe `lines`, un array de arrays, y cada línea va con
`flexWrap: "nowrap"`. Los cortes de línea son **datos**, no una consecuencia del ancho del
contenedor. Ensanchar la tarjeta no puede alargar una línea.

Medido sobre el render, antes y después del cambio de lienzo:

| Beat | bloque de texto | antes | después |
|---|---|---|---|
| b1 | «Sistemas / sueltos.» | 532 × 231 px | **532 × 231 px** |
| b5 | «Es hora de / terminar con / el caos.» | 509 × 253 px | **509 × 253 px** |

O sea: **el copy, los tamaños y los cortes de línea aprobados el 13 ago 2026 no
se tocaron ni hizo falta tocarlos.** El reflow que este punto pedía era trabajo que no
existía.

### El trabajo real estaba en los dos campos gráficos

Ahí sí el aspecto cambia todo. En el nodo vertical el titular cruzaba el lienzo de lado a
lado y lo único libre eran dos franjas, arriba y abajo; por eso los dos asserts
verificaban la separación **solo en el eje y**. En 1920×1080 el titular ocupa 531 px de los
1920 y lo que sobra es sobre todo **espacio a los costados**: seguir con franjas dejaba los
elementos apretados en 213 px de alto desperdiciando 872 px de ancho.

Los dos campos pasaron a una regla de **rectángulo** — ningún elemento puede tocar el bbox
del texto dilatado por su `TEXT_CLEARANCE`, separándose en x **o** en y — y se
redistribuyeron alrededor del titular:

- `sistemasField.tsx` — los 14 círculos en cuatro zonas (dos bandas + dos columnas). Los
  catorce pares `(radio, tono)` son **los mismos**: el reparto de pesos está medido
  (`TONE`, `OPACITY_MAX`) y mover un círculo no invalida esa medición, cambiarle el radio
  sí
- `caosField.tsx` — los 16 elementos arman dos cadenas laterales de píldoras más una
  píldora arriba y otra abajo, cerrando un anillo alrededor del texto. Mismas frases,
  mismos anchos, mismos dos acentos rojos, mismas tres cajas `boxy`. El array sigue
  ordenado por `cy`, que es lo que la caída necesita

Los `TEXT_BOX` se **volvieron a medir**, no se estimaron:

| Campo | bbox del texto en el nodo | rectángulo prohibido |
|---|---|---|
| `sistemasField` | x 696–1227 · y 423–653 | x 556–1367 · y 283–793 (`clearance` 140) |
| `caosField` | x 692–1226 · y 405–671 | x 632–1286 · y 345–731 (`clearance` 60) |

### El afiche de producto NO movió el plano general

El miedo de la versión anterior de este documento —*"tocar `POSTER_W` mueve el frame 0 y
el 4500"*— **no se cumple, y se puede afirmar sin render**: `POSTER_W/H` solo dimensiona el
`div` del afiche. El bounding box del mundo lo alimenta `PRODUCT_HALF` (`{ w: 1200,
h: 2600 }`, o sea la caja de 2400×5200 del nodo), que es una constante independiente, y el
afiche entra holgado adentro en las dos versiones. `worldBounds`, `WORLD_CENTER` y
`WIDE_SHOT_ZOOM` no cambiaron un decimal. `npm run recorrido` se corrió igual: verde.

### De yapa: `coords.ts` estaba diciendo la verdad y los nodos no

`INTRO_HALF` es `{ w: videoConfig.width / 2, h: videoConfig.height / 2 }` desde el commit
`3471250` (fuente única de dimensiones), o sea **960 × 540: ya era apaisado**. Los nodos
seguían dibujando 1080×1920. El bounding box del mundo venía calculando con media caja de
540 px de alto sobre nodos que medían 960. Ahora los dos dicen lo mismo.

### Herramienta nueva

`scripts/pixeles.mjs` tenía `luz` y `diff` pero no medía bordes de tinta, que es justo lo
que hace falta para poner una gráfica alrededor de un texto. Se agregó `bbox`:

```
node scripts/pixeles.mjs bbox <png> [--zona=x,y,w,h] [--tinta=oscura|clara]
                                    [--umbral=N] [--zoom=N] [--nodo=WxH]
```

El umbral es lo que separa el texto de la gráfica que lo acompaña (en el beat 1 los
círculos más oscuros llegan a luz ~147 y el titular está en ~26). `--zoom` y `--nodo`
convierten el bbox del cuadro a coordenadas del nodo, que es en lo que razonan los campos.

**Se validó contra las dos mediciones que ya estaban documentadas** antes de usarlo para
medir las nuevas: reproduce `275–808 / 843–1073` (b1) y `270–808 / 825–1091` (b5) con 1-2
px de diferencia.

## 2 · El corte inferior de las tarjetas · MITIGADO, no resuelto

`SAFE_MARGIN_Y` bajó de 100 a 70 (zona útil 880 → 940) y el `focusH` subió de 455 a
**501** (516 en `p8.chat`, que tiene cuerpo 16,5). Es el máximo posible: el cuerpo queda
en **30,0 px exactos**, justo sobre el piso de `MIN_BODY_PX`. No hay más margen para dar
sin bajar la legibilidad.

Aun así **16 regiones** siguen con `focusH` puesto. Las cuatro peores y la más leve:

| Región | `h` | encuadra | queda afuera |
|---|---|---|---|
| `p8.team` | 759 | 501 | 34,0 % |
| `p1.today` | 700 | **485** | 30,7 % |
| `p5.kpis` | 713 | 501 | 29,7 % |
| `p8.chat` | 674 | 516 | 23,4 % |
| … | | | |
| `p5.pace` | 522 | 501 | 4,0 % |

⚠️ **`p7.sale` salió de la tabla el 17 sep 2026**, y no por el arreglo: **nunca había
estado recortada.** Ver abajo.

### ⚠️ `h` era un número declarado, y en 10 de 17 estaba mal

**Barrido completo del 17 sep 2026, medido región por región sobre su propio still** con la
composición `Region-Medida` (ver «El medidor», abajo). Ninguno de estos números sale del
CSS ni de una estimación.

| Región | `h` decl. | `h` medido | dif | `focusH` | ¿recortada? | fuente real | grupo |
|---|---|---|---|---|---|---|---|
| ~~`p1.today`~~ | ~~700~~ | ~~654~~ | ~~−46~~ | — | resuelta · era **B** | `PmsScreenFull` 01.A ⚠️ | ✅ |
| ~~`p1.plan`~~ | ~~610~~ | ~~598~~ | ~~−12~~ | — | resuelta · era **B** | `PmsOccupancyPlan` 01.B | ✅ |
| `p2.rates` | 620 | **487** | −133 | 501 | **no** | dudosa (`MotorModuleCard`) | **A** |
| `p2.scenarios` | 540 | **473** | −67 | 501 | **no** | `MotorScenarios` 02.F | **A** |
| `p2.chat` | 660 | **475** | −185 | 501 | **no** | `MotorAgentChat` 02.G | **A** |
| `p3.funnel` | 560 | **389** | −171 | 501 | **no** | `WebFunnel` 08.D | **A** |
| `p4.bulk` | 600 | **448** | −152 | 501 | **no** | `ChannelBulkSync` 03.C | **A** |
| `p5.kpis` | 713 | **713** | 0 | 501 | **sí** · 212 px (29,7 %) | — | **C** |
| `p5.pace` | 522 | **523** | +1 | 501 | **sí** · 22 px (4,2 %) | — | **C** |
| ~~`p5.decision`~~ | ~~609~~ | ~~605~~ | ~~−4~~ | — | resuelta · era **B** | `RmsDecisionGrid` 05.D | ✅ |
| ~~`p6.inbox`~~ | ~~620~~ | ~~538~~ | ~~−82~~ | — | resuelta · era **B** | `CrmInbox` 06.A | ✅ |
| `p6.templates` | 590 | **488** | −102 | 501 | **no** | `CrmInbox` 06.B | **A** |
| `p8.team` | 759 | **760** | +1 | 501 | **sí** · 259 px (34,1 %) | `AgentesRoster` (excluida) | **C** |
| `p8.chat` | 674 | **674** | 0 | 516 | **sí** · 158 px (23,4 %) | — | **C** |
| `p8.log` | 630 | **630** | 0 | 501 | **sí** · 129 px (20,5 %) | — | **C** |
| ~~`p8.routine-b`~~ | ~~560~~ | ~~598~~ | ~~+38~~ | — | resuelta · era **B** | `AgenteWorkflow` **04.D** ⚠️ | ✅ |
| ~~`p7.sale`~~ | ~~640~~ | ~~414~~ | ~~−226~~ | — | ya resuelta · era **A** | `ErpPosSale` 09.E | ✅ |

### La regularidad: el error tiene un archivo

No está repartido al azar. **Ordenado por quién dibuja la pieza, el error es de un solo
archivo:**

| Archivo | Regiones | Error de `h` |
|---|---|---|
| `shared/productTiles.tsx` | today, plan, rates, scenarios, chat, funnel, bulk, inbox, templates, sale | **−12 a −226, las diez sobredeclaradas** |
| `rms/tiles.tsx` | kpis, pace, decision | 0, +1, −4 — **medidas** |
| `agentes/tiles.tsx` | team, chat, log, routine-b | +1, 0, 0 … y **+38 en `routine-b`** |

O sea: **los `h` de `productTiles.tsx` se estimaron y los de los otros dos archivos se
midieron.** Es la misma división que ya había aparecido en B2 por otro lado —los dos
`tiles.tsx` driftearon del kit pero cada uno es internamente consistente—, y explica por
qué la tabla vieja de «17 recortadas» sobrevivió tanto: nadie volvió a medir las diez que
venían de una estimación.

⚠️ **`routine-b` es el único error al revés, y es el peor de los 17.** La pieza mide 598 y
la región declara 560: **la ventana es más chica que el contenido.** No es sólo un `focusH`
de más, es un `w/h` que miente sobre lo que hay adentro, que es justo lo que alimenta
`REGION_WINDOWS`.

### ⚠️ El grupo A ya está hecho (17 sep 2026, commit `0fbe487`)

Las seis del grupo A tienen su `h` corregido al medido y **`focusH`/`focusDy` borrados**.
Junto con ellas se arregló `routine-b`, que es grupo B pero era el mismo trabajo.

| Región | `h` antes | `h` ahora | zoom | cuerpo |
|---|---|---|---|---|
| `p2.rates` | 620 | **487** | 1,88 → **1,93** | 30,0 → **30,9 px** |
| `p2.scenarios` | 540 | **473** | 1,88 → **1,99** | 30,0 → **31,8 px** |
| `p2.chat` | 660 | **475** | 1,88 → **1,98** | 30,0 → **31,7 px** |
| `p3.funnel` | 560 | **389** | 1,88 → **2,42** | 30,0 → **38,7 px** |
| `p4.bulk` | 600 | **448** | 1,88 → **2,10** | 30,0 → **33,6 px** |
| `p6.templates` | 590 | **488** | 1,88 → **1,93** | 30,0 → **30,8 px** |
| `p8.routine-b` | 560 | **598** | 1,876 (igual) | 30,0 px (igual) |

**Quedan 5 regiones con `focusH`**, de las 17 con las que arrancó el punto 2, y **son las
cinco del grupo C**: `kpis` · `pace` · `chat`(Agentes) · `log` · `team`. Todo el 17 sep 2026:
las seis del grupo A (`0fbe487`), `p5.decision` (`bc2653a`), `p6.inbox` (`53ebdc7`),
**`p1.today` + `p1.plan` juntas** (`38ab201`) y `p8.routine-b` (`d486045`).

**El grupo B está terminado: 5 de 5.**

### `p5.decision` · lo que agregó al método, y no estaba en el piloto

**La palanca del ancho sola no siempre alcanza.** La 09.B, la 09.D y la 09.E se resolvieron
angostando el render: columnas proporcionales con texto de tamaño fijo, o sea que a menos
ancho más zoom y más cuerpo. Acá eso topó, y el motivo es que **el alto de la pieza no
depende del ancho**: 511 px a 1180 de ancho y 511 px a 840. Medido en los dos stills.

Entonces a 840 el zoom deja de mandarlo el ancho (1680/840 = 2,00) y pasa a mandarlo el
alto (940/511 = **1,839**): cuerpo 29,4 px, a 0,6 del piso. Angostar más no mueve ese
número ni un decimal.

Lo que lo movió fue **sacar una fila**. Cada fila mide 61 px exactos —511 → 450 → 389
midiendo con `rowsIn` 6, 5 y 4— y con cinco la pieza da 450, que devuelve el zoom a 2,00 y
el cuerpo a 32,0.

⚠️ **Y el número que aparece ahí ya lo conocíamos: 501.** El alto máximo que un cuerpo de
16 px admite sin bajar de 30 es `940 / (30/16)` = 501,3 — el mismo `focusH` que estas
regiones venían arrastrando. O sea que **501 nunca fue un número arbitrario: es el techo de
legibilidad del cuadro**, y lo sigue siendo después del reemplazo. Lo que cambia es que la
pieza ahora *mide* menos que el techo en vez de *quedar cortada* en él.

Corolario para las que faltan del grupo B: antes de tocar nada, **medir el alto de la
pantalla real y compararlo contra 501**. Si se pasa, la pregunta no es a qué ancho renderizar
— es qué se saca.

### `p1.today` + `p1.plan` · la receta de pantalla completa, y lo que el bug 10 ya sabía

Hechas juntas el 17 sep 2026 por decisión: sus fuentes son **la misma forma**
—pantallas de 1920 hardcodeado, la aplicación entera con rail y topbar, no un panel— así que
la receta se escribe una vez. Es la de `ErpRowsPlane` y no la del piloto: **ventana sobre la
pantalla**, con dos palancas separadas —el ancho de render decide *cuánto contenido* entra, el
tamaño de la ventana decide *la legibilidad*—.

| | Ventana | Render | Zoom | Cuerpo |
|---|---|---|---|---|
| `today` | 580 × 422 | 1920, el nativo | 2,227 | **31,2 px** |
| `plan` | 679 × 385 | **1000** | 2,442 | **30,5 px** |

En `plan` la palanca del ancho sí sirve, y es el caso más claro que hay: la grilla es
`250px 1fr` con los días en `repeat(14, 1fr)`, o sea que angostar el render angosta los días y
deja quieta la columna de habitaciones. **A 1920 entran 3,6 días en la ventana; a 1000 entran
8.** El cuerpo no cambia en ningún caso — lo que cambia es cuántas fechas ve el espectador.

#### ⚠️ El `today` que este documento prometía no existía, y el bug 10 lo decía desde agosto

`PmsTodayTile` dibuja cuatro KPI —OCUPACIÓN DE HOY 82 %, LLEGADAS 12, SALIDAS 9, EN LIMPIEZA
6— y **ninguno de los cuatro existe en `PmsScreenFull`**, que es el panel de bienvenida. La
tabla de este punto la daba como «fuente real» mirando de qué `.dc` venía, no qué dibujaba.

**No es un hallazgo nuevo: es el bug 10 de `docs/09-bugs.md`, abierto el 20 ago 2026**, que ya
había verificado exactamente esto contra el export —y también que la 01.B real es la grilla de
barras y no una lista de habitaciones con chips—. El inventario de `PLAN-REFLOW-2COL.md` lo
contradecía sin citarlo. **El bug tenía razón y el inventario no.**

Lección de método, que es la tercera vez que aparece: **«hay pantalla del mismo `.dc`» no es
«hay fuente». Hay que mirar qué dibuja.** Y antes de inventariar, leer `09-bugs.md`.

La parada pasó a la tarjeta **«Arribos (Check-in) y Salidas (Check-out) de hoy»**, que es lo
más cercano que el `.dc` tiene, y **el label de la región cambió** para decir lo que la pieza
muestra: se perdieron el 82 % de ocupación y EN LIMPIEZA, se ganaron los nombres y las fechas
reales. Con el label se fue el `displayFontSize`, que existía por las cifras grandes del tile.

#### ⚠️ Y encuadrar la 01.B real destapó un defecto del `.dc`

Las dos columnas de la grilla están **desfasadas 16 px sobre un paso de fila de 30** —medio
renglón—, así que el número de habitación queda a igual distancia de dos barras. La causa está
en `01 PMS.dc.html`: el botón «Ocultar categorías» lleva `height: 58px` **más `margin: 8px`** y
el encabezado de días lleva `height: 58px` sin margen.

Está en el `.dc`, no en la transcripción, así que **no se toca desde el repo** (regla dura #1)
y queda reportado como **bug 11**. Consecuencia práctica: como el hueco entre barras y el hueco
entre etiquetas no se superponen nunca, **no existe un borde horizontal que corte limpio**, y
por eso esa ventana termina en el final del contenido y no en un hueco.

### `p8.routine-b` · la fuente no era la que decía el inventario, y hubo que transpilarla

La última del grupo B, hecha al final por su `arc: -240` (pedido). El chequeo de
los 501 nunca llegó a correrse sobre la fuente que el plan indicaba, porque **esa fuente no
era.** `RutinasList` dibuja la **04.C** —la lista de rutinas, una tarjeta con chips de canal
y botones— y los pasos DISPARADOR · CONDICIÓN · ACCIÓN son la **04.D**, que no estaba
transpilada. Cuarta corrección al mismo inventario.

Los pasos **ya estaban en el video** desde siempre: el tile `AgenteRoutine` los dibuja con
los datos del `renderVals()` del export. Lo que faltaba era el layout, y ahí estaba lo de
siempre: en el `.dc` la pieza es apaisada —`grid 130px 1fr`— y el tile la deshacía.

#### ⚠️ El caso donde las dos palancas se pelean

Es el más instructivo de la tanda, y conviene tenerlo a mano para el grupo C:

| Ancho de render | pasos 2-5 | Zoom | Cuerpo |
|---|---|---|---|
| 1180 (`SCENE_WIDTH`) | 1180 × 395 | 1,424 | **20,6 px** ✗ |
| 900 | 900 × 418 | 1,867 | **27,1 px** ✗ |
| 800 | 800 × **463** | 2,030 | **29,4 px** ✗ |

**Angostar sube el zoom, pero hace envolver el cuerpo, y entonces el alto crece.** Entre 760
y 850 la pieza mide 463 fijo; recién a 900 baja a 418, cuando una línea deja de partirse. O
sea que el ancho que da zoom suficiente es justo el que rompe el alto: **ninguna combinación
pasa.**

Lo que lo resolvió no fue una palanca: fue **dejar de cortar la tarjeta en dos**. Las dos
paradas pasan a ser **dos ventanas sobre la misma tarjeta** —`routine-a` la tarjeta entera
con sus dos primeros pasos (800 × 303), `routine-b` el tramo de abajo desde y 285 (800 ×
429)— y ahí el alto que cuenta es el del tramo, el zoom lo manda el ancho, y las dos quedan
en **2,10 con cuerpo 30,5**.

De yapa, el corte de cada una pasa a decir algo cierto: la 'a' termina donde termina la
tarjeta y la 'b' entra cortada por arriba, que es *«esto sigue más arriba»*. Antes eran dos
tarjetas con el mismo pie y distinto contenido.

#### ⚠️ Y acá sí se movió un arco, que era el riesgo anunciado

`paneo` falló: el vuelo de la parada 40 —`F5·T1`, la red de Channel— tenía `arc: -1250`, que
a un zoom medio de 0,30 daban 375 px de pantalla. Al subir `routine-b` de 1,876 a 2,10, el
zoom medio del vuelo pasó a 0,31 y los mismos −1250 se convirtieron en **392 px contra un
tope de 378**.

El arco bajó a **−1200**. Es la segunda vez que pasa y estaba anotado que iba a pasar: B1
dejó escrito que cada pieza que deja de estar recortada mueve su zoom y puede mover otras
cosas, y el vuelo a Agentes ya había bajado de 1020 a 988 por lo mismo. **Ajuste forzado, no
elegido** — `cameraPath.ts` tira error y sin eso el repo no renderiza.

### `p6.inbox` · el chequeo de los 501 funcionando, y la respuesta fue otra

Hecha el 17 sep 2026 (commit `53ebdc7`). El chequeo dio **531 contra 501**: se pasa por 30
px, o sea el mismo diagnóstico que `decision`. Pero el remedio no pudo ser el mismo, y eso
es lo que esta parada agrega:

**Sacar una fila no siempre es barato.** `rowsIn` corta por el final, y la última fila de la
bandeja es **Booking — la única OTA de las cinco**. La parada se llama *"Bandeja: correo,
WhatsApp y OTA en una sola"*, así que esa fila **es** lo que el beat afirma. Medido, fila =
86 px y título = 75, o sea que las dos salidas eran:

| Encuadre | Pieza | Zoom | Cuerpo | Qué cuesta |
|---|---|---|---|---|
| tarjeta entera, 5 filas | 661 × 531 | 1,770 | **28,3 px** ✗ | — |
| tarjeta entera, 4 filas | 661 × 445 | 2,112 | 33,8 px ✓ | **la fila de Booking** |
| **ventana de las 5 filas** | **661 × 456** | **2,061** | **33,0 px** ✓ | el título |

Se eligió: se saca el título. **Y eso invierte la convención del recorte** —el repo
alinea arriba para que el título entre siempre— pero no inventa nada: es el push-in de la
09.B, que nunca tuvo título. La diferencia con el `focusH` que esto viene a sacar es que un
push-in **termina donde termina el contenido**, mientras que el recorte cortaba la fila de
Booking por la mitad.

⚠️ **Y dejó un bug que los cinco chequeos no vieron.** El plano es una ventana con la
pantalla trasladada adentro, y al `div` interno le faltaba declarar el ancho. `CrmInbox` es
un `display: flex`, así que sus dos tarjetas **encogieron** para entrar en los 661 px de la
ventana: cada fila se envolvía en dos líneas y la tarjeta de plantillas quedaba visible.
`encuadre` daba verde porque mide la región contra lo que ella declara medir, y la región
declaraba bien — lo roto era lo que se dibujaba adentro. **Lo atrapó el still del hold.**
Si un plano nuevo traslada una pantalla adentro de una ventana, el wrapper lleva `width`.

`paneo` no se movió: los diez vuelos más rápidos dan idénticos y el pico sigue en 955
px/frame. El riesgo que dejó anotado B1 —subir el zoom mueve el arco medido en píxeles de
pantalla— **no se materializó acá** porque ninguna de las seis tiene `flight` con `arc`, y
el zoom de `routine-b`, que sí tiene `arc: -240`, no cambió. **Va a estar vivo en el grupo
B.**

### Los tres grupos

- **A · 6 regiones · ✅ HECHO.** El `focusH` tapaba un número mal declarado, no un desborde.
  `rates` · `scenarios` · `chat`(Motor) · `funnel` · `bulk` · `templates`. Las seis miden
  **menos** que su propio `focusH`, así que `framedHeight()` devuelve un alto que la pieza
  no tiene y el zoom queda más bajo de lo que podría. **Se arregla corrigiendo el `h` y
  borrando el `focusH`. No hay que tocar ninguna pantalla.**
- **B · 5 regiones · ✅ TERMINADO** (17 sep 2026). ~~`decision`~~ · ~~`inbox`~~ ·
  ~~`today`~~ · ~~`plan`~~ · ~~`routine-b`~~. Es el camino del piloto, y de las cinco
  **sólo dos tenían la fuente que el inventario decía**: `today` y `routine-b` hubo que
  resolverlas contra otra región del `.dc`, y la de `routine-b` hubo que transpilarla. A `routine-b` ya se le corrigió el `h` con el grupo A, pero **sigue
  recortada**: le falta el reemplazo.

  ⚠️ **Las cinco fuentes no son la misma receta**, verificado leyendo las cinco: `decision`
  e `inbox` son paneles a `SCENE_WIDTH` —la forma del piloto—, `today` y `plan` son
  pantallas de **1920 hardcodeado** sin prop `width`, y `routine-b` sale de `RutinasList`,
  que es `AppShell`. `today` y `plan` **se hacen juntas**, que es una sola receta para las
  dos (decisión, 17 sep 2026), y `routine-b` va última por su `arc: -240`.
- ✅ **C · cerrado, 5 de 5, por reflow a apaisado** (decisión). El 18 sep 2026
  las tres de Agentes: `team` 840×448 con los 7 chibis y la grilla de cuatro del `.dc`,
  `chat` 840×489 y `log` 840×479. El **22 sep 2026** las dos del RMS: **`kpis` 700×248** —la
  fila de cuatro de la 05.A, y la única apaisada que no va a 840, ver la tabla de los tres
  stills en `rmsPlanes.tsx`— y **`pace` 616×389**, la tabla de cuatro columnas de la 05.B.
  **Con eso la métrica llega a 0: no queda ninguna región con `focusH`.**
  Y **el rótulo «sin fuente» era falso**: `kpis` es la 05.A del `.dc`, `pace` la 05.B, y
  `chat`+`log` son la 04.B, una sola pieza de dos columnas. Ver los recuadros del 18 y el 22
  de sep en `PLAN-REFLOW-2COL.md`.
- ~~**C · el texto viejo, que decía 5 regiones sin fuente.**~~ **Estaba mal y se deja
  tachado a propósito**, porque es el párrafo del que salieron seis planes equivocados: las
  cinco tenían fuente en el `.dc`. Lo único cierto de acá es que `AgenteWizardModal` no es
  la 04.B —la 04.B real está en el `.dc`, apaisada— y que `AgentesRoster` quedó descartada
  por decisión, porque cuesta los siete chibis.

### Dónde cae el corte, que era el otro pendiente de este punto

El medidor lo contesta de paso, porque dibuja la pieza entera: el corte cae en `focusH`
contado desde arriba. En **`p8.team`, el peor de los 17, cae a 501 sobre 760 — en el medio
de la fila «Customer Experience»**. O sea que el video muestra cuatro agentes enteros, uno
partido por la mitad, y **pierde Marketing y Operaciones**. Un corte de fila a la mitad se
lee como error de render, no como encuadre.

### El medidor

`Region-Medida` (carpeta «Medicion» de `Root.tsx`) dibuja **una región sola, a zoom 1 y sin
fondo**, para poder medirle el bbox de la tinta:

```
npx remotion still Region-Medida salida.png   --props='{"node":"p5-rms","region":"kpis","t":200}'
node scripts/pixeles.mjs bbox salida.png --tinta=clara --umbral=230
```

`t: 200` deja toda animación terminada — `rampCount` clampea de los dos lados. El lienzo es
900×1400, holgado a propósito: si la pieza lo tocara, el número medido sería un piso y no un
alto.

**Se validó antes de usarlo**, con el mismo criterio con el que se validó `bbox`: reproduce
los 840×285 de la 09.E que ya se habían medido por otro camino, sobre el still
`Screen-ERP-09E-VentaBar-848`.

El recorte está alineado al **borde superior** (`focusDy = -(h - focusH)/2`), así que el
título de la tarjeta entra siempre y lo que se pierde es el final de la lista.

**Lo que falta es la revisión visual**: dónde cae exactamente el corte de abajo. No hay
medidor de bordes de fila en el repo, y derivarlo del CSS no sirve — el modelo da 533 px
para `PmsOccupancyTile` contra los **610 medidos**, 13 % de error, más que una fila
entera. La salida de fondo es el reflow a dos columnas, descartado por costo: son **19
componentes de tile en 5 archivos**, y cada alto nuevo necesita su medición.

## 3 · La línea azul del borde izquierdo · NO EXISTE EN EL VIDEO

Medido sobre el primer render horizontal (`out/hotelga-horizontal.mp4`), en el plano
general (frame 0) y en un frame del intro (frame 200), las 6 columnas del borde
izquierdo:

```
max(B − max(R,G)) = 0   en las 6 columnas, en las 1080 filas
píxeles con azul > 15   = 0 / 1080
borde gris neutro exacto: 24,24,24 (frame 0) · 25,25,25 (frame 200)
```

Cero dominancia de azul en cualquier píxel. **Es el canto del reproductor**, no una
superficie del video que dejó de cubrir el cuadro. No se tocó nada — regla de método 1:
si la medición no reproduce el defecto, se reporta y se espera.

## 4 · El layout del mundo · RESUELTO (queda anotado por qué)

Estaba: contenido en el **21,3 %** del ancho, con 39,1 % de cuadro vacío a la izquierda y
39,6 % a la derecha (medido sobre el frame 0 del primer render). **Centrado, no corrido**
— la impresión de "tercio izquierdo" no se sostuvo en la medición.

La causa era la relación: mundo 11.760×24.740 (0,475) contra un cuadro de 1,778.
`WIDE_SHOT_ZOOM` es un `min()` de los dos ejes y mandaba el alto. En vertical no se
notaba porque el cuadro era 0,5625 y el mundo 0,475, casi iguales.

Se arregló pasando los ocho productos de dos filas en serpentina a **una sola fila**, y
`PRODUCT_STEP_X` de 3000 a 3960 — el valor que iguala la relación del mundo con la del
cuadro. Mundo nuevo: 30.480×17.140 (1,778), **87,7 % de uso en los dos ejes**, y
`WIDE_SHOT_ZOOM` de 0,0383 a 0,0553.

### Segunda vuelta: la intro estaba apretada en el cuarto superior izquierdo (16 sep 2026)

Arreglada la **caja** del mundo, quedaba mal el **reparto adentro**. Medido sobre el
frame 0, en una grilla de 8×4 sobre el cuadro:

```
           col0  col1  col2  col3  col4  col5  col6  col7
fila 0     9.86  9.50  1.23  0.00  0.00  0.00  0.00  0.00   ← la intro entera
fila 1     0.00  0.76  0.01  0.00  0.00  0.00  0.00  0.00
fila 2     0.00  0.31  0.00  0.00  0.00  0.00  0.00  0.00
fila 3     7.32  8.85  8.37  8.74  8.54  8.56  8.19  8.18   ← los 8 productos
```

Los siete nodos de intro caían entre **x 171 y 569** del cuadro —el 21 % izquierdo—,
cinco de las ocho columnas daban 0,00 exacto, y la banda del medio (media pantalla de
alto) daba 0,07 %, que era sólo la línea del camino pasando.

**Qué se cambió.** El paso de la diagonal de `STEP_X` (2400) a **7000**, el bloque
arrancando en `INTRO_X0` **3000** en vez de pegado al borde, y el eje del pivot de 4800 a
**6000**. La intro pasa a abarcar de x 327 a 1487, y la distancia media de un punto
cualquiera del cuadro al contenido más cercano baja de **163 a 96 px**.

**Lo que costó, y dónde se paga.** Abrir la diagonal alarga los vuelos. El quiebre
`b4` → `b5` pasa de 3.764 a 18.080 px de mundo, y a zoom ~1,0 eso barre **1566 px de
pantalla por frame** — el cuadro entero, casi dos veces. Se paga con un `zoomDip` de 0,30
en esa parada, que devuelve el pico a 986: exactamente el que el video ya tenía en su
clavado de apertura.

Se probó también dejar la columna del pivot a la derecha, siguiendo a la diagonal. El
reparto daba casi igual (98 contra 96) pero el tirón se mudaba al vuelo de cierre
`b7` → `p1-pms`, que llegaba a **1906 px/frame** — y ése ya entra con `zoomDip 0,22`, o
sea que no hay margen para abrirlo más: el piso de detalle está en 0,24. Por eso la
columna vuelve a la izquierda: **el único vuelo que puede pagar el tirón es el del pivot**,
que además es el beat de ÉNFASIS.

### Corrección: el `zoomDip` no muestra el mapa (16 sep 2026)

Este documento decía que la apertura "muestra la maraña entera justo antes de la línea que
dice basta". **Es falso, y lo desmiente la medición:**

- A zoom 0,30 el cuadro abarca **6400 × 3600 px de mundo** sobre un mundo de 30.120 ×
  17.140, o sea el **4,5 % del área**.
- En **13 de los 28 frames** de ese vuelo no hay ningún nodo que cubra siquiera el 5 % del
  cuadro. La cámara cruza vacío.

El `zoomDip` sigue siendo necesario —paga un barrido de 1566 px/frame— pero es
**compensación, no una decisión de motion**. Queda anotado como deuda al final de los
principios de motion en `CLAUDE.md`.

### Pendiente de motion: los frames vacíos que dejó el reparto

Abrir la diagonal dejó vuelos que cruzan espacio vacío. Medido, frames con menos del 5 %
del cuadro cubierto por un nodo:

| Vuelo | frames | vacíos |
|---|---|---|
| `b4` → `b5` · el quiebre, ÉNFASIS | 363–390 | **13 de 28** |
| `b1` → `b2` | 139–160 | 5 de 22 |
| `b2` → `b3` | 221–242 | 5 de 22 |
| `b3` → `b4` | 306–323 | 5 de 18 |

En el frame 140 el nodo cubre 97,7 % del cuadro, en el 150 cubre **0,0 %**, en el 160 vuelve
a 99,3 %.

⚠️ **Esto no se arregla acortando la diagonal: el reparto la necesita** (decisión,
16 sep 2026). Se arregla con **un elemento que cruce el cuadro durante el vuelo** —
referencia: el hilo con punto y estelas de velocidad. Queda para cuando se trabaje el
motion.

Ojo que **no es el caso del principio 4** de motion: ahí lo deseable es contenido
*ilegible* en el pico de velocidad, y un cuadro vacío no es contenido ilegible — es nada.

## Estado de los chequeos

**Ahora son cinco**, en verde al cierre (16 sep 2026):

```
npx tsc --noEmit          ✓
npm run encuadre          ✓ 32/32 regiones
npm run recorrido         ✓ 4/4 chequeos · pico angular 4,73°/frame
npm run paneo             ✓ 45/45 vuelos · pico 955 px/frame  ← NUEVO
npx remotion compositions ✓ 30 composiciones
```

### Por qué apareció `npm run paneo`

Los otros no miran el **traslado**. `encuadre` mide zoom y cuerpo de letra, `recorrido`
mide el cierre del loop, los mensajeros y la velocidad **angular** —o sea la rotación—, y
`compositions` evalúa el árbol.

El caso que lo fijó es el de acá arriba: al abrir la diagonal de la intro, dos vuelos
pasaron a barrer 1566 y 1906 px de pantalla por frame, y **los cuatro chequeos daban verde
en los dos casos**. El defecto sólo aparecía mirando el video.

Mide **píxeles de pantalla**, no del mundo: no es lo mismo un vuelo largo con la cámara
abierta que uno corto con la cámara encima, y por eso el arreglo típico es un `zoomDip` en
la parada, no acortar la distancia. El tope son 1000 px/frame, y sale del propio video —
el clavado de apertura pica en 986 y es el movimiento más violento que se permite a
propósito.

⚠️ **`npm run encuadre` falla tal cual**: `tsx` no está en `node_modules`. Va con
`npx --no-install tsx scripts/encuadre.ts`, igual que `recorrido`.

⚠️ Y **`encuadre` en verde no quiere decir "sin recorte"**: `framedHeight()` devuelve
`focusH ?? h`, así que la columna ENTERO mide la pieza contra lo que ella misma declara
que encuadra. Las 17 regiones del punto 2 pasan el chequeo **y** están recortadas.

⚠️ **`npx remotion compositions` no es opcional** (CLAUDE.md, regla de método 5): es el
único de los cuatro que evalúa `REGION_WINDOWS` y sus consumidores.
