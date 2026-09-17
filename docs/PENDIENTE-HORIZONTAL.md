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

### ⚠️ `h` es un número declarado, y al menos uno estaba mal

**Medido el 17 sep 2026 sobre el still del hold, no deducido.** La región `p7.sale`
declaraba `h: 640` con `focusH: 501`, o sea "21,7 % afuera". El tile que dibujaba **medía
414 px de alto**:

```
still World frame 3245 · bbox de la tarjeta = 788 × 776 px de pantalla
zoom de la parada 1,876  →  pieza 420 × 413,6
```

788 / 1,876 da los 420 de `TILE_W` exactos, así que el zoom está bien y la pieza medía
**414, no 640**. La tarjeta terminaba en y 1058 de un cuadro de 1080: **entraba entera, con
22 px de sobra.** El `focusH: 501` era más alto que la propia pieza, o sea el caso que B1
dejó anotado como *mal encuadre silencioso* — `framedHeight()` devolvía 501, el zoom
bajaba a 1,876 cuando la pieza permitía 2,27, y los cinco chequeos daban verde igual.

**Lo que esto NO significa.** Se verificaron tres regiones más de la tabla en el mismo
barrido y las tres están recortadas de verdad: `p8.team` y `p5.kpis` llegan a y 1079 —el
borde del cuadro— y `p1.today` también. O sea que el recorte es real y el problema sigue
siendo el problema. Lo que está mal es **el número `h` de al menos una fila**.

**Consecuencia para el plan:** antes de comprometer el resto de los reemplazos hay que
**volver a medir el `h` de cada región sobre su still**. Cuesta un still por región
(~40 s) más un `bbox`, y decide si la pieza necesita reemplazo o sólo que le corrijan el
número. La métrica de progreso —cuántas regiones quedan con `focusH`— sigue valiendo, pero
mide declaraciones, no recortes.

⚠️ **La fila `rail` ×9 salió de esta tabla** (corregido el 16 sep 2026). Listaba
`h 1020 · 50,9 % afuera`, que es justo lo que arregló el commit `1efb77e`: `RailPlane`
pasó a 840×470 apaisado con el panel en dos columnas, así que el rail **no tiene recorte**
— entra entero a zoom 2,00 sin `focusH`. El número viejo sobrevivió a su propio arreglo.

⚠️ Y `p1.today` encuadra **485**, no 501: bajó en el commit `0a66007`, medido sobre el
still.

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
npx remotion compositions ✓ 24 composiciones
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
