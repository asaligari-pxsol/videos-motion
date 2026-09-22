# Plan de reflow a dos columnas — B1 → B5

**El plan vivía sólo en la conversación.** Se escribe acá el 16 sep 2026 a pedido de
Diseño, porque el estado real sólo se podía reconstruir leyendo `src/` a mano.

> ## ⚠️ B3, B4 y B5 quedaron SUPERADOS el 16 sep 2026
>
> **No se van a reflowear los tiles a dos columnas.** La estrategia cambió a partir de un
> inventario, y el dato que la decidió es que **las pantallas reales ya están en el repo y
> el video no las usa**. Ver «El inventario que cambió la estrategia», abajo.
>
> ⚠️ **Ese inventario se corrigió dos veces el mismo día**, y la segunda corrección achica
> bastante el terreno: de las diez transpiladas, **sólo cinco son pantalla completa y sólo
> dos aceptan el prop `width`** que hace funcionar el patrón. Antes de comprometer los 17
> reemplazos hay que leer esa corrección.
>
> Lo que sigue vigente de este documento: **el problema** (17 regiones recortadas), **B1**
> como referencia de método, **B2** como hecho, y las tres tablas de grupos, que siguen
> describiendo qué forma tiene cada pieza. Lo que cambia es **con qué se reemplaza** cada
> una: no un tile reflowéado, sino la pantalla real encuadrada por módulos.
>
> Las secciones B3/B4/B5 se conservan tal como estaban —con sus mediciones de drift, que
> costaron trabajo y siguen siendo ciertas— por si el camino nuevo se cae. **No se ejecutan.**

## El problema, en una línea

**17 de las 32 regiones están recortadas, y las 17 miden 420 px de ancho.** Son piezas
retrato encajadas a la fuerza en un cuadro apaisado: la cámara encuadra `focusH` en vez de
`h`, alineado al borde superior, así que el título entra siempre y lo que se pierde es el
final de la lista.

Subir `focusH` no es salida: 501 ya es el máximo que permite el piso de 30 px de cuerpo
(`MIN_BODY_PX`). **La salida de fondo es que las piezas dejen de ser retrato.**

Hay dos formas de lograrlo, y el plan cambió de una a la otra el 16 sep 2026:

1. **Reflowear el tile a dos columnas** — lo que hizo B1 con el rail, y lo que iban a hacer
   B3/B4/B5 con los demás. **Descartado**, ver el recuadro de arriba.
2. **Reemplazar el tile por la pantalla real, encuadrada por módulos** — lo que ERP ya hace
   con `ErpRowsPlane`. Es el camino vigente.

En los dos casos la referencia de método es B1.

## Estado al 16 sep 2026

| | Qué es | Estado |
|---|---|---|
| **B1** | `RailPlane` apaisado: 840×470, panel en dos columnas por grupos | ✅ **hecho** — commit `1efb77e` |
| **B2** | Consolidación: migrar `rms/tiles.tsx` y `agentes/tiles.tsx` a `kit.tsx` | ✅ **hecho, parcial** — commit `7c285e8`. Ver abajo qué quedó afuera |
| **B3** | Mecanismo de 2 columnas en `kit` + `spanAll` del `Tile` | ⛔ **superado** — no se hace |
| **B4** | Aplicar a los 9 del Grupo 1 y los 4 del Grupo 2 | ⛔ **superado** — las piezas se reemplazan por pantallas reales |
| **B5** | Los 5 del Grupo 3 — chats, funnel, bulk, chart | ⛔ **superado** — ídem |
| **B6** | **El piloto del camino nuevo: `p7.sale` a la pantalla real** | ✅ **hecho** — 17 sep 2026, ver abajo |
| **B7** | **Grupo B · 1 de 5: `p5.decision` a `RmsDecisionGrid`** | ✅ **hecho** — 17 sep 2026, ver abajo |
| **B8** | **Grupo B · 2 de 5: `p6.inbox` a una ventana de `CrmInbox`** | ✅ **hecho** — 17 sep 2026, ver abajo |
| **B9** | **Grupo B · 3 y 4 de 5: `p1.today` y `p1.plan`, juntas** | ✅ **hecho** — 17 sep 2026, ver abajo |
| **B10** | **Grupo B · 5 de 5: `p8.routine-b`, y la 04.D transpilada** | ✅ **hecho** — 17 sep 2026, ver abajo |

**La métrica de progreso es cuántas regiones quedan con `focusH` puesto: hoy **0**.
✅ **Cerrada.**** (16 al escribirse este documento, 10 después del grupo A, 9 con
`decision`, 8 con `inbox`, 6 con `today` y `plan`, 5 con `routine-b`, 2 con las tres de
Agentes, **0 con `kpis` y `pace`** el 22 sep 2026.)

⚠️ **Este documento ya no tiene trabajo abierto.** Lo que queda de él es la memoria de
cómo se resolvió cada grupo y las seis correcciones al inventario — que es justamente lo
que conviene leer antes de escribir un plan nuevo a partir de acá.

> ## El grupo C se resolvió por reflow, no por reemplazo · 18 sep 2026
>
> **Decisión.** Las tres de Agentes —`team`, `chat` y `log`— pasaron a **piezas
> apaisadas de 840 px**, no a pantallas reales. Quedan `kpis` y `pace`, las dos del RMS.
>
> **El inventario decía «sin fuente» y estaba mal — quinta corrección al mismo documento.**
> Tres de las cuatro abiertas sí tenían fuente en el `.dc`: `kpis` es la 05.A (`RmsDaily`,
> con los cuatro KPI en `repeat(4, 1fr)`), `pace` es la 05.B (`RmsPace`, barras + tabla +
> franja de recomendación), y `chat` y `log` **son una sola pieza**, la 04.B «Conversación
> con acción», que el `.dc` ya dibuja apaisada en dos columnas. El error vino de que
> `AgenteWizardModal.tsx` se rotula a sí mismo «04.B» y está transcrito de una captura, no
> del `.dc`: el inventario leyó ese encabezado y dio el 04.B por ocupado.
>
> Es la misma idea de siempre con una cara nueva: **«no hay transpilada» ≠ «no hay fuente»**.
>
> Aunque la decisión fue reflowear y no reemplazar, **el layout apaisado salió igual del
> `.dc`**: la grilla de cuatro de `team` es literalmente la de la 04.A. No se inventó
> estructura.

> ## `kpis` y `pace` cierran el grupo C, y con él la métrica · 22 sep 2026
>
> **Las dos por reflow, y las dos terminaron siendo la estructura del `.dc`** — que ya es
> la tercera vez, después de `team`. La decisión de reemplazo contra reflow que había
> quedado abierta **no era la misma para las dos**, y se resolvió con aritmética, no con
> criterio:
>
> - **`kpis` (05.A): reemplazo y reflow son lo mismo.** Medía 722 contra el techo de 501
>   —el recorte más grande que quedaba, 30,6 %, y se llevaba RevPAR y Revenue total
>   enteros— porque los cuatro KPI estaban apilados en columna. El `.dc` los pone en una
>   **fila** (`repeat(4, 1fr)`), y así mide **248**.
> - **`pace` (05.B): el reemplazo está bloqueado.** La tarjeta completa de la 05.B tiene un
>   ancho mínimo que fija su propio CSS —barras `400 flex:none` + `gap 24` + tabla
>   `min-width: 560` + padding 60 = **1044 px**— contra los **896** de
>   `maxWidthForLegibility(16)`. Y con `flex-wrap: wrap`, por debajo de 1044 la tabla cae
>   debajo de las barras y el alto se dispara. **No entra ni apaisada ni envuelta.** Lo que
>   sí entra es su **tabla de cuatro columnas**, donde cada métrica es una fila en vez de
>   dos: la pieza pasa de 528 a **389**.
>
> **`kpis` es la única apaisada que no va a 840**, y el porqué está medido sobre tres
> stills: de 840 a 700 el alto **no se movió** (248 en los dos), así que angostar subió el
> zoom de 2,00 a 2,40 gratis. A 560 se rompe, y **el gate no es el cuerpo sino la cifra**:
> «USD 30» y «USD 59k» se parten en dos renglones y las cuatro columnas quedan
> desalineadas. Es la lección de los títulos otra vez — **el gate es el wrapping, no el
> tamaño**.
>
> **Sexta corrección al inventario.** El rótulo «sin pantalla real» seguía escrito en
> `rmsPlanes.tsx` y en `agentesPlanes.tsx` aunque este documento ya lo había corregido el
> 18/09, y de ahí salió un plan de trabajo que pedía rehacer `team`, `chat` y `log` — las
> tres ya hechas. **Corregir el documento no alcanza si el rótulo vive además en el
> código**: los dos encabezados se arreglaron el 22/09.

**Cómo se verificó que B3–B5 nunca se empezaron** (16 sep 2026): `grep -rn spanAll src/`
da cero y `kit.tsx` no tiene ningún mecanismo de columnas — su `tileBase` es
`flexDirection: "column"` y nada más. Quedaron superados antes de arrancar.

**El piloto era `p2-motor` y no puede serlo**: Motor no tiene pantalla completa, sólo
paneles. Se propuso `p4-channel` y **se eligió `p7.sale`** (17 sep 2026): *"un piloto
es donde conviene equivocarse barato, y sale está en el producto que ya tiene
`ErpRowsPlane` y `ErpAccountsPlane` andando al lado. Si el patrón falla, se ve comparando
contra dos casos que funcionan en el mismo archivo."* **`bulk` va segundo.**

---

## El inventario que cambió la estrategia (16 sep 2026)

El reflow a dos columnas parte de que **hay que rehacer el layout de cada tile**. El
inventario mostró que eso es rehacer algo que ya existe.

### Las pantallas reales están, y el video no las usa

**Verificado sobre el grafo de imports, no de lectura.** La composición `World` —la que se
renderiza, la del video— monta `ProductNode`, que monta **tiles**. Ninguna pantalla real
entra por ahí:

| Pantalla | Dónde vive | Quién la usa hoy |
|---|---|---|
| `WebFunnel` | `screens/web/index.tsx` | **nadie** |
| `RmsDecisionGrid` | `screens/rms/index.tsx` | **nadie** |
| `CrmInbox` | `screens/crm/index.tsx` | **nadie** |
| `ErpPosSale` | `screens/erp/index.tsx` | **nadie** |
| `MotorScenarios` | `screens/motor/MotorScenarios.tsx` | sólo su `index.ts` (re-export) |
| `MotorAgentChat` | `screens/motor/MotorAgentChat.tsx` | sólo su `index.ts` (re-export) |
| `ChannelBulkSync` | `screens/channel/ChannelBulkSync.tsx` | sólo su `index.ts` (re-export) |
| `PmsOccupancyPlan` | `screens/pms/PmsOccupancyPlan.tsx` | `Root.tsx` (still de inspección) y código muerto |
| `AgentesRoster` | `screens/agentes/AgentesRoster.tsx` | `Root.tsx` (still) y otras pantallas de agentes |
| `RutinasList` | `screens/agentes/RutinasList.tsx` | `Root.tsx` (still) y código muerto |

⚠️ **Ojo con la formulación.** "Nadie las instancia" es impreciso: varias **sí** se
instancian, en las composiciones `Screen-*` de `Root.tsx`, que son stills de inspección. Lo
exacto —y lo que decide— es que **ninguna llega a la composición `World`**. Un re-export en
un `index.ts` tampoco es uso.

### `src/world/nodes/ProductScreen.tsx` es código muerto

Se llama *"La pantalla real de un producto, usándose"*, importa tres pantallas reales, y
**no lo importa nadie**. Es el único lugar del repo donde las pantallas se animan en uso, y
está desconectado. Verificado: `grep -rn "from .*ProductScreen"` en `src/` da cero.

### ⚠️ Corrección: «transpilada» no quiere decir «pantalla». Sólo hay 5 pantallas

**Segunda corrección al inventario, el mismo día.** La tabla de arriba dice qué está
transpilado y quién lo usa, y eso es cierto. Lo que **no** distinguía es lo único que
importa para el patrón nuevo: **panel** contra **pantalla completa**.

Barrido del repo, verificado:

| | Cuántos | Cuáles |
|---|---|---|
| Usan `AppShell` — o sea son **pantalla** | **5** | `AgentesRoster` · `RutinasList` · `ChannelListScreen` · `ErpSuppliersScreen` · `ErpCollectAccountsScreen` |
| Aceptan prop `width` | **2** | sólo los dos de ERP |

Todo lo demás —los dos de Motor incluidos— es un **panel**: `dcCardSurface` con
`width: SCENE_WIDTH` (1180), sin `AppShell`, sin rail y sin topbar. Verificado en
`MotorScenarios.tsx:31` y `MotorAgentChat.tsx:39`.

**Y el prop `width` no es un detalle: es la palanca del patrón.** Renderizar la pantalla más
angosta agranda el texto respecto del recorte, que es lo que hace que un módulo encuadrado
pase el piso de 30 px. Sin ese prop, el patrón de ERP no se puede replicar.

Medido con zona útil 1680×940 y piso de 30 px (este documento decía 880, que es la zona
de antes de bajar `SAFE_MARGIN_Y` a 70; los cinco números de la tabla los manda el **ancho**,
así que no se mueven):

| Pieza | Encuadre | Zoom | Cuerpo | ¿Pasa? |
|---|---|---|---|---|
| `MotorScenarios` | ancho completo | 1,42 | **22,8 px** | ✗ |
| `MotorScenarios` | ventana de 896 | | 30,0 px | ✓ pero **pierde la columna ESTADO** |
| `MotorAgentChat` | ancho completo | 1,26 | **21,4 px** | ✗ |
| `ChannelListScreen` | entera, `establishing` | | 13,1 px | ✓ — el flag exime del mínimo, para eso existe |
| `ChannelListScreen` | ventana de 900 | | 28,0 px | ✗ sin el prop `width` |

**Consecuencia para el plan: el piloto no puede ser `p2-motor`.** Motor no tiene pantalla
completa que encuadrar. El único candidato con pantalla real y no excluido es **`p4-channel`**.

Y la consecuencia de fondo, que hay que mirar antes de comprometer los 17 reemplazos: de las
5 pantallas, dos son de ERP —cuyas regiones ya entran enteras, o sea que no aportan a las
17—, una es `AgentesRoster`, que está excluida por los chibis. **Quedan `RutinasList` y
`ChannelListScreen`.** El resto de las 17 regiones no tiene hoy una pantalla que las
reemplace: hay que transpilarla o ensanchar el panel a pantalla.

### El patrón de reemplazo ya está probado: ERP

No hay que inventarlo. `ErpRowsPlane` / `ErpAccountsPlane` ya hacen exactamente esto: un
plano contenedor con la pantalla completa como establishing, y regiones que encuadran
módulos adentro. Las dos regiones de ERP que salen de ahí —`suppliers-rows` y `cash`—
**están entre las 15 que entran enteras**, no entre las 17 recortadas.

### El costo conocido: los siete chibis

`p8.team` es la excepción que se dejó **explícitamente afuera**. Verificado:

- Los siete PNG de `public/agentes/` los referencia **un solo lugar**:
  `src/screens/agentes/tiles.tsx:80`, o sea el tile inventado.
- `AgentesRoster` —la pantalla real— dibuja `AgentSparkles`, un ícono, no fotos.

Reemplazar ese tile por la pantalla real **cuesta los siete chibis**. Es una pérdida de
contenido, no un refactor.

---

## B1 · `RailPlane` apaisado · HECHO

Commit `1efb77e`, 11 sep 2026. Queda como **la referencia de qué significa "reflow a dos
columnas" en este repo**, y sus cuatro lecciones valen igual para el camino nuevo: el
encuadre por módulos también hace entrar piezas enteras, y eso mueve zooms y obliga a sacar
`focusH`/`focusDy` en el mismo commit.

Las nueve paradas de rail eran el peor recorte del video: 420×1020 con `focusH` 501, o sea
que **nunca se veía la mitad de abajo del panel**. 50,9 % perdido, repetido en 9 de las 32
regiones. Ahora la tarjeta tiene la proporción del cuadro y entra entera, a zoom 2,00 y
cuerpo de 32 px.

Lo que hay que copiar de ahí:

- **Las columnas salen de la estructura del contenido, no de partir por la mitad.**
  `panelSplitAt()` reparte **grupos enteros** —nunca parte uno— con un corte contiguo, así
  que el orden de lectura sigue siendo arriba-abajo, izquierda-derecha. Los separadores del
  panel ya eran la jerarquía del producto; en vertical se dibujaban como filetes
  horizontales y en apaisado pasan a ser la calle entre columnas. **No es un layout
  inventado** (regla dura #1).
- **El corte se verifica, no se estima.** Se comprobó contra los nueve paneles que el corte
  contiguo coincide con el óptimo global en los nueve.
- **Al entrar la pieza entera el zoom sube, y eso mueve otras cosas.** El arco del vuelo a
  Agentes tuvo que bajar de 1020 a 988: el tope mide el arco en píxeles de **pantalla**
  (`arc × midZoom`), y al subir el zoom de 1,876 a 2,00 el mismo arco de mundo pasó de
  374,3 a 386,4 px y cruzó el tope. **Cada pieza que deje de estar recortada va a mover su
  zoom.** Contar con eso.
- **`focusH`/`focusDy` se sacan en el mismo commit que arregla la pieza.** Dejarlos puestos
  con una pieza que ya entra es peor que no tenerlos: con `h` 470 un `focusH` 501 es más
  alto que la propia tarjeta, `framedHeight()` devolvería 501, el zoom caería y el `focusDy`
  correría el encuadre 487 px hacia arriba — **y los chequeos pasarían igual.** Un mal
  encuadre silencioso.

---

## B2 · Consolidación: los dos `tiles.tsx` a `kit.tsx`

**Es higiene, pero también es el prerrequisito de B3:** si el mecanismo de columnas se
agrega a `kit` y hay dos archivos que no lo usan, **nueve** regiones quedan afuera del
arreglo.

### De dónde se partía, y dónde quedó

| Archivo | Líneas | Componentes | `tileBase` del kit | Primitivas de fila |
|---|---|---|---|---|
| `src/screens/shared/productTiles.tsx` | 664 | 28 exports | ✅ desde siempre | ✅ `Bar, Bubble, ListRow, PairRow, StatRow, Tile` |
| `src/screens/rms/tiles.tsx` | 387 | 4 componentes | ✅ **desde `7c285e8`** | ❌ todavía no — driftea, ver abajo |
| `src/screens/agentes/tiles.tsx` | 416 | 4 componentes | ✅ **desde `7c285e8`** | ❌ todavía no — pero coincide, ver abajo |

**El patrón destino ya existe y está probado.** `productTiles.tsx` arma todo con las
primitivas del kit. Los otros dos ya comparten la caja; falta que compartan las filas, y
eso es lo que arrastra B3.

### Los ocho componentes a migrar

```
rms/tiles.tsx       RmsKpis · RmsPace · RmsRateChart · RmsDecisionTile
agentes/tiles.tsx   AgentesTeam · AgenteConversation · AgenteSystemLog · AgenteRoutine
```

Dibujan **9 regiones en total**: 7 de las 17 recortadas (`p5.kpis`, `p5.pace`,
`p5.decision`, `p8.team`, `p8.chat`, `p8.log`, `p8.routine-b`) más las **dos que entran
enteras**, `p5.chart` y `p8.routine-a`.

### Cómo se verifica

Un diff de píxeles contra un still de cada región **antes** de la migración. B2 no debe
cambiar un solo píxel: si cambia, es un bug de migración, no una mejora.

```
npx remotion still World antes.png --frame=<llegada de la región>
# … migrar …
node scripts/pixeles.mjs diff antes.png despues.png
```

⚠️ Son **nueve regiones, no siete**. Las tablas de B4 y B5 listan sólo las recortadas, y
esos dos archivos también dibujan `p5.chart` y `p8.routine-a`, que entran enteras. Verificar
siete deja dos sin comparar.

### Resultado (16 sep 2026, commit `7c285e8`)

**0 píxeles de 2.073.600 en cada una de las nueve regiones**, y los nueve pares dan md5
idéntico — o sea byte a byte, no "por debajo del umbral".

### ⚠️ Lo que B2 NO hizo, y por qué

**Sólo se eliminó la copia de `tileBase`.** Los dos archivos ahora lo importan de `kit`,
pero **siguen sin usar las primitivas de fila** (`StatRow`, `PairRow`, `ListRow`, `Tile`).

No es pereza: adoptarlas **habría movido píxeles**, porque las dos familias driftearon del
kit. Medido:

| | `kit.tsx` | `rms/tiles.tsx` | `agentes/tiles.tsx` |
|---|---|---|---|
| hairline | `rgba(0,0,23,.08)` | **`.09`** | `.08` ✅ |
| caja | `28px 26px` | **`30px 28px`** | `28px 26px` ✅ ¹ |
| fila | 15 / 14 / 13 `px 0` | **16** y 15 | 13 y 14 ✅ |
| primera fila | sin `borderTop` (`first`) | **`borderTop` en todas** | sin `borderTop` ✅ |

¹ salvo `AgenteConversation`, que usa `26px 24px` — pero es Grupo 3, o sea rediseño propio.

**`rms/tiles.tsx` driftea en las cuatro dimensiones. `agentes/tiles.tsx` coincide en las
cuatro.** Eso decide por dónde empieza B3: agentes es el candidato real a adoptar `Tile`.

### La trampa que queda servida para B3

`kit.Tile` **siempre** le pone `marginBottom: 10` al encabezado cuando recibe `title`.
Verificado en los dos componentes de agentes que están en B4:

- `AgentesTeam` → su título lleva `marginBottom: 10`. **Adoptaría `Tile` sin mover un
  píxel.**
- `AgenteSystemLog` → su título **no** lo lleva. Adoptar `Tile` le agrega 10 px y mueve
  todo lo de abajo.

O sea que "migrar agentes a `Tile`" no es una decisión única: dos de sus cuatro componentes
entran gratis y dos no. Resolverlo es trabajo de B3, y la salida barata —hacer el
`marginBottom` un prop del `Tile`— hay que pensarla contra el hecho de que hoy es una
constante justamente para que todas las tarjetas respiren igual.

**Dato de regalo para el `spanAll` del Grupo 2:** en `AgenteSystemLog` el encabezado ya es
un `<span>` suelto seguido de un badge, hermanos directos de la pila. Ya está
estructuralmente separado, así que no hay que desarmar nada para que haga `spanAll`.

---

## B3 · El mecanismo de dos columnas en `kit`

### Qué hay que agregar

1. **Dos columnas en el contenedor.** Hoy `tileBase` es `flexDirection: "column"` y punto.
2. **`spanAll` en el `Tile`** — la puerta de escape para la fila que no se puede partir: un
   header, un total, un gráfico que necesita el ancho entero.

### Lo que B1 ya enseñó y hay que respetar

- **El corte reparte grupos enteros.** Ver `panelSplitAt()` en `RailPlane.tsx` como
  referencia de implementación y de criterio.
- **El orden de lectura se conserva**: arriba-abajo, izquierda-derecha, con corte contiguo.
- **No inventar jerarquía.** Si el `.dc` no tiene grupos en esa pieza, el corte no se
  improvisa: se pregunta. Regla dura #1.

### El número que hay que medir antes de escribir código

**El alto de una fila no se deriva del CSS.** Está documentado en `PENDIENTE-HORIZONTAL.md`
§2 y es la razón por la que el reflow se había descartado: el modelo da 533 px para
`PmsOccupancyTile` contra los **610 medidos**, 13 % de error, más que una fila entera. Cada
alto nuevo necesita su medición sobre un still, con `node scripts/pixeles.mjs bbox`.

---

## Los tres grupos

**División de Diseño, 16 sep 2026.** El criterio es la **forma del contenido**, no el
archivo donde vive ni cuánto recorte tiene. Por eso `RmsKpis` y `PmsTodayTile` caen juntas
aunque las dibujen archivos distintos: las dos son una pila de filas.

| Grupo | Forma | Componentes | Regiones | de ellas recortadas |
|---|---|---|---|---|
| **1** | pila pura — reflow mecánico | 9 | 10 | **9** |
| **2** | encabezado + pila — el encabezado hace `spanAll` | 4 | 4 | **4** |
| **3** | layout propio — rediseño a mano | 5 | 5 | **4** |
| | | **18** | **19** | **17** |

Las 19 son **todas las regiones de 420 px de ancho** del video, o sea todas las piezas
retrato. Las otras 13 regiones (los 9 rails de 840, el mosaico, los logos, las filas de
proveedores y las recaudadoras) no entran en este plan.

⚠️ **Dos de las 19 no están recortadas y entran enteras**, así que no suman a la métrica de
progreso: `p5-rms.chart` (h 443, Grupo 3) y **`p8-agentes.routine-a` (h 430, Grupo 1)**.
Eso es lo que hace que el Grupo 1 tenga 10 regiones pero sólo 9 recortadas, y que la cuenta
cierre exacta: **9 + 4 + 4 = 17**.

---

## B4 · Los 9 del Grupo 1 y los 4 del Grupo 2

### Grupo 1 — pila pura, reflow mecánico · 9 componentes, 10 regiones

| Componente | Región | `h` | afuera | Archivo |
|---|---|---|---|---|
| `AgentesTeam` | `p8.team` | 759 | 34,0 % | `agentes/tiles.tsx` |
| `PmsTodayTile` | `p1.today` | 700 | 30,7 % | `productTiles.tsx` |
| `RmsKpis` | `p5.kpis` | 713 | 29,7 % | `rms/tiles.tsx` |
| `PmsOccupancyTile` | `p1.plan` | 610 | 17,9 % | `productTiles.tsx` |
| `RmsDecisionTile` | `p5.decision` | 609 | 17,7 % | `rms/tiles.tsx` |
| `CrmInboxTile` | `p6.inbox` | 620 | 19,2 % | `productTiles.tsx` |
| `AgenteRoutine` | `p8.routine-b` | 560 | 10,5 % | `agentes/tiles.tsx` |
| `MotorScenariosTile` | `p2.scenarios` | 540 | 7,2 % | `productTiles.tsx` |
| `RmsPace` | `p5.pace` | 522 | 4,0 % | `rms/tiles.tsx` |
| ↳ *el mismo* `AgenteRoutine` | `p8.routine-a` | 430 | **entera** | `agentes/tiles.tsx` |

⚠️ **`routine-a` no necesita reflow por recorte: entra entera.** Se toca igual porque
comparte componente con `routine-b`, que sí está recortada — o sea que va de arrastre, y
**no suma a la métrica de progreso**. Si al reflow la empeora visualmente, hay que
plantearse partir el componente en vez de forzar las dos.

### Grupo 2 — encabezado + pila, el encabezado hace `spanAll` · 4

| Componente | Región | `h` | afuera | Archivo |
|---|---|---|---|---|
| ~~`ErpPosSaleTile`~~ | `p7.sale` | ~~640~~ | ~~21,7 %~~ | ✅ **hecha** — pasó a `ErpSalePlane`, y el `h` estaba mal: ver B6 |
| `AgenteSystemLog` | `p8.log` | 630 | 20,5 % | `agentes/tiles.tsx` |
| `MotorRatesTile` | `p2.rates` | 620 | 19,2 % | `productTiles.tsx` |
| `CrmTemplatesTile` | `p6.templates` | 590 | 15,1 % | `productTiles.tsx` |

**Estos cuatro son la razón de ser de `spanAll`.** El encabezado cruza las dos columnas y
la pila se reparte debajo. Si `spanAll` no existe, estos cuatro no tienen reflow posible sin
romper la lectura.

---

## B5 · Los 5 del Grupo 3 — layout propio, rediseño a mano

| Componente | Región | `h` | Estado hoy | Qué es |
|---|---|---|---|---|
| `AgenteConversation` | `p8.chat` | 674 | recortada (`focusH` **516**, el único distinto) | 04.B · La conversación del Agente de Reservas |
| `MotorChatTile` | `p2.chat` | 660 | recortada | 02.G · El agente cotiza y cierra reserva directa |
| `ChannelBulkSyncTile` | `p4.bulk` | 600 | recortada · **ÉNFASIS** | 03.C · Sincronizar masivamente — "la joya" |
| `WebFunnelTile` | `p3.funnel` | 560 | recortada | 08.D · Del buscador al pago, con eventos GA4 |
| `RmsRateChart` | `p5.chart` | 443 | **entera, no recortada — va última** | 05.C · Tu tarifa contra la sugerida — el gap |

Van aparte de B4 porque **ninguno es una lista de filas**, que es lo que el mecanismo de
dos columnas resuelve bien:

- Los dos **chats** son una conversación: partir burbujas en dos columnas rompe el orden
  temporal, que es lo único que un chat comunica. Probablemente necesiten `spanAll` o un
  tratamiento propio.
- **`bulk`** es el plano ÉNFASIS del Channel Manager, "la joya" según los beats. Es el que
  más caro sale equivocar.
- **`chart`** ya entra entera, así que acá el objetivo **no es ganar altura**: es que no
  quede desalineada respecto de sus vecinas cuando las otras cuatro pasen a dos columnas.
  Si el reflow la empeora, se deja como está.

---

## Los cinco chequeos

Cada paso de B2 a B5 cierra con los cinco en verde (CLAUDE.md, regla de método 5):

```bash
npx remotion compositions                    # 30 composiciones — 22 + los stills de la 09.E, la 05.D, la 06.A, la 01.B y la 04.D + el medidor de regiones
npx --no-install tsx scripts/encuadre.ts     # 32/32 regiones
npx --no-install tsx scripts/recorrido.ts    # 4/4
npx --no-install tsx scripts/paneo.ts        # 45/45 vuelos
npx tsc --noEmit
```

⚠️ **`encuadre` en verde no quiere decir "sin recorte"**: `framedHeight()` devuelve
`focusH ?? h`, así que mide la pieza contra lo que ella misma declara encuadrar. Las 17
regiones recortadas de este plan pasan el chequeo **y** están recortadas. La métrica de
progreso de B4/B5 **no es que `encuadre` dé verde** —ya lo da— sino **cuántas regiones
quedan con `focusH` puesto**: hoy 17, el objetivo es 0.

Se cuenta así:

```bash
npx --no-install tsx -e "import {NODE_REGIONS} from './src/world/nodes/regions'; \
  console.log(Object.values(NODE_REGIONS).flat().filter((r:any)=>r.focusH!==undefined).length)"
```

Y ojo con B1: al sacarle el recorte a una pieza, **`focusH` y `focusDy` se borran en el
mismo commit**. Dejarlos puestos sobre una pieza que ya entra es un mal encuadre silencioso
que los cinco chequeos no atrapan.

---

## ⚠️ Tercera corrección al inventario: hay fuente real para 11 de las 17

**17 sep 2026.** La segunda corrección filtró por **`AppShell`** y concluyó que quedaban
dos pantallas usables. Ese filtro es el equivocado, y se ve en el patrón que el plan dice
copiar: **`erpPlanes.tsx` no encuadra por chrome de aplicación.** Renderiza el contenido
más angosto y recorta una ventana. El hallazgo que cita es textual —*"renderizar la
pantalla MÁS ANGOSTA la vuelve MÁS legible"*— y no dice nada de rail ni de topbar.

El filtro que decide es otro, y son tres preguntas: **¿hay fuente transpilada del mismo
`.dc`?**, **¿se puede renderizar más angosta?**, **¿el resultado pasa los 30 px?**

Mapeando las 17 regiones contra su sección del `.dc`:

| | Cuántas | Cuáles |
|---|---|---|
| **Fuente real del mismo `.dc`** | **11** | `today` 01.A `PmsScreenFull` · `plan` 01.B `PmsOccupancyPlan` · `scenarios` 02.F · `chat`(p2) 02.G · `funnel` 08.D `WebFunnel` · `bulk` 03.C `ChannelBulkSync` · `decision` 05.D `RmsDecisionGrid` · `inbox` 06.A y `templates` 06.B `CrmInbox` · **`sale` 09.E `ErpPosSale`** · `routine-b` 04.C `RutinasList` |
| Excluida por decisión | 1 | `team` 04.A — cuesta los siete chibis |
| Fuente dudosa | 1 | `rates` 02.D → `MotorModuleCard` es tarjeta de módulo, no la pantalla |
| **Sin fuente real** | 4 | `kpis` 05.A · `pace` 05.B · `chat`(p8) y `log` 04.B — el único 04.B transpilado es `AgenteWizardModal`, que es otro contenido |

El inventario de diez también dejaba afuera `PmsScreenFull`, `MotorModuleCard`,
`AgenteWizardModal`, `ChannelFlow` y `MotorFlow`.

### Y la fila del `establishing` se tacha

La tabla de mediciones de la segunda corrección listaba *"`ChannelListScreen` entera,
`establishing` → 13,1 px ✓ el flag exime del mínimo, para eso existe"*. **Eso es
exactamente el plano contenedor que se sacó el 20 ago 2026**, por la regla:
*ninguna parada puede quedarse sobre una pantalla que no se lee*. Verificado: hoy la única
región con `establishing` en todo el video es el mosaico de tres webs, que es un plano de
**reconocimiento**, no de lectura. No es una salida disponible.

---

## B6 · El piloto · `p7.sale` a la pantalla real · HECHO (17 sep 2026)

La región `09.E · La venta del bar baja el stock por receta` la dibujaba `ErpPosSaleTile`:
una pila retrato de 420 px de ancho. La transcripción del `.dc`, **`ErpPosSale`, dibuja el
mismo contenido ya apaisado** —el ticket a la izquierda, el depósito a la derecha—, y no la
usaba nadie.

O sea que **el reflow a dos columnas que B4 iba a escribir a mano para esta pieza ya estaba
hecho en la fuente**, y el tile era la versión que lo deshacía. Ése es el argumento entero
del camino nuevo, y acá se ve sin interpretación.

### Qué se tocó

| Archivo | Qué |
|---|---|
| `screens/erp/index.tsx` | `ErpPosSale` recibe el prop `width`, con default `SCENE_WIDTH` — el default reproduce la transcripción tal cual |
| `Root.tsx` | dos composiciones de still, `Screen-ERP-09E-VentaBar-1180` y `-848`, mismo criterio que los dos anchos de la 09.B |
| `world/nodes/erpPlanes.tsx` | `ErpSalePlane` + `ERP_SALE_W/H/BODY` |
| `world/nodes/ProductNode.tsx` | la región dibuja el plano; **los props de animación son los mismos** |
| `world/nodes/regions.ts` | `w/h/bodyFontSize` nuevos y **`focusH`/`focusDy` borrados en el mismo commit** (lección de B1) |

### La medición

Sobre stills, no deducida del CSS:

| Ancho de render | Pieza | Zoom | Cuerpo en cuadro |
|---|---|---|---|
| 1180 (`SCENE_WIDTH`, nativo) | 1159 × 285 | 1,449 | **23,2 px** ✗ |
| **848** | **840 × 285** | **2,000** | **32,0 px** ✓ |

**El alto no se movió: 285 px a los dos anchos**, o sea que angostar no partió ninguna
línea. Verificado en el still: ni el nombre del insumo ni la píldora «Cargado a la
habitación 214» se truncan.

848 da una pieza de 840 px, que es la mitad justa de la zona útil y deja el zoom en 2,00 —
el mismo de `suppliers-rows`. El texto más chico de la pieza es la bajada «1 unidad» de
15 px, que a ese zoom da **30,0 px**: la pieza entera queda sobre el piso, no sólo lo que
declara `bodyFontSize`.

### Lo que el piloto enseñó, y es lo caro

**El `h` declarado de la región estaba mal, y el recorte que este plan iba a arreglar no
existía.** El detalle está en `PENDIENTE-HORIZONTAL.md` §2: `p7.sale` declaraba `h: 640`
y la pieza medía **414**. Entraba entera con 22 px de sobra.

Así que el piloto **no recuperó 21,7 % de contenido perdido: no había nada perdido.** Lo
que sí dio, y es real:

- cuerpo de **30,0 → 32,0 px**
- la pantalla real del `.dc` en vez de un tile inventado que duplicaba `recipe`
- composición apaisada: la pieza ocupa **1680 × 570** del cuadro contra los 788 × 776 de
  antes, en un cuadro que es apaisado
- una región menos con `focusH`: **17 → 16**

**Antes de comprometer los otros 10 reemplazos hay que volver a medir el `h` de cada región
sobre su still.** Tres del barrido —`p8.team`, `p5.kpis`, `p1.today`— están recortadas de
verdad, así que el problema es real; pero al menos un `h` de la tabla era ficción, y un
reemplazo que se justifica con un número inventado no se puede defender después.

### Lo que quedó afuera

`ErpPosSaleTile` sigue exportado en `productTiles.tsx` y ya no lo usa nadie en `World`. No
se borró en este commit a propósito: borrar tiles es una decisión de limpieza que conviene
tomar de una sola vez cuando se sepa cuántos van a quedar huérfanos.

---

## B7 · Grupo B, 1 de 5 · `p5.decision` a la pantalla real · HECHO (17 sep 2026)

Elegida sobre `today` —que está más recortada— porque **`RmsDecisionGrid` es un panel a
`SCENE_WIDTH`, o sea exactamente la forma del piloto**, y `PmsScreenFull` no: es una
pantalla de 1920 hardcodeado, que es receta nueva. Primero repetir el caso probado, después
inventar el segundo.

⚠️ **Las cinco fuentes del grupo B no son la misma receta**, verificado el 17 sep 2026
leyendo las cinco: `decision` e `inbox` son paneles a `SCENE_WIDTH`; `today` y `plan` son
pantallas de **1920 hardcodeado** sin prop `width`; `routine-b` sale de `RutinasList`, que
es `AppShell`. O sea que de las cuatro que quedan, **sólo `inbox` es copia de este caso.**

### El tile no era sólo más chico: mostraba menos

Es el mismo argumento del piloto, y acá está escrito en el repo. `decisionTileRows` se
documenta a sí mismo como *"las fechas con sugerencia, **recortadas a lo que entra en
vertical**"*:

| | Tile (`decisionTileRows`) | Pantalla (`decisionRows`) |
|---|---|---|
| Columnas | 4 · fecha, tu tarifa, sugerida, diferencia | **7** · + **OCUP.**, **PICKUP** y el botón |
| Filas | 4, y el recorte se comía la última | **5 enteras** |

`OCUP.` y `PICKUP` no son relleno: son **de dónde sale la sugerencia**. El paso 01 del flujo
del `.dc` es textual —*"Lee tus propios datos: ocupación del plano en vivo, pick up de las
últimas 24 h"*—, o sea que el tile cortaba justo la evidencia que el beat afirma.

### La medición, y la lección nueva

| Ancho de render | Filas | Pieza | Zoom | Cuerpo |
|---|---|---|---|---|
| 1180 (`SCENE_WIDTH`, nativo) | 6 | 1180 × 511 | 1,449 | **23,2 px** ✗ |
| 840 | 6 | 840 × 511 | 1,839 | **29,4 px** ✗ |
| **840** | **5** | **840 × 450** | **2,000** | **32,0 px** ✓ |

⚠️ **La palanca del ancho sola no alcanzó, y es la primera vez que pasa.** El alto de la
pieza **no depende del ancho** —511 px a los dos anchos, medido— así que a 840 el zoom lo
empieza a mandar el alto y se clava en 1,839, a 0,6 px del piso. Lo que lo movió fue sacar
una fila: cada fila mide 61 px exactos y con cinco la pieza cae a 450.

El detalle completo, con el techo de 501 px y por qué es el mismo número del `focusH` que la
región arrastraba, está en `PENDIENTE-HORIZONTAL.md` §2.

### Lo que se dice y no se tapa

A zoom 2,00 los **encabezados de columna (12,5 px) dan 25,0 px** y la píldora `Aceptar`
(13,5) da 27,0: por debajo del piso, que mide el `bodyFontSize` declarado y no el texto más
chico de la pieza. Subirlos a 30 pide zoom 2,40, o sea 700 × 391, o sea **cuatro filas**.
Cambiar una fila de datos por agrandar un encabezado es mal negocio, así que queda anotado.

Aun así es **mejor que lo que había**: el tile se encuadra a 1,876 y su texto más chico
—labels de 13 px— da 24,4.

### Qué se tocó

| Archivo | Qué |
|---|---|
| `screens/rms/index.tsx` | `RmsDecisionGrid` recibe `width`, default `SCENE_WIDTH` — el default reproduce la transcripción tal cual |
| `Root.tsx` | dos composiciones de still, `Screen-RMS-05D-Decision-1180` y `-840` |
| `world/nodes/rmsPlanes.tsx` | **archivo nuevo** · `RmsDecisionPlane` + `RMS_DECISION_W/H/BODY/ROWS` |
| `world/nodes/ProductNode.tsx` | la región dibuja el plano; `rowsIn` pasa de 4 a 5, `accepted` queda en 4 |
| `world/nodes/regions.ts` | `w/h/bodyFontSize` nuevos y **`focusH`/`focusDy` borrados en el mismo commit** |

**Por qué se aceptan 4 de 5 y no las 5:** con las cinco, la última «Aplicada» caía en el
frame 112 de 113 de hold. Y dejar una sin aceptar es el argumento del `.dc` —*"Aceptás,
rechazás o corregís. El modelo no publica solo."*

### Lo que quedó afuera

`RmsDecisionTile` y `decisionTileRows` siguen exportados en `rms/tiles.tsx` y ya no los usa
nadie en `World`. **Misma política que el piloto**: borrar tiles huérfanos es una limpieza
que conviene hacer de una sola vez, cuando se sepa cuántos quedan.

---

## B8 · Grupo B, 2 de 5 · `p6.inbox` a una ventana de la pantalla real · HECHO (17 sep 2026)

La región la dibujaba `CrmInboxTile`, retrato de 420×538 con `focusH: 501`: **37 px
afuera**, que es la fila de Booking partida al medio.

Es el primer caso del camino nuevo que **no** termina en «la pieza entera», y las dos
razones valen para lo que viene.

### 1 · La pantalla trae DOS paradas, así que el plano es una ventana

`CrmInbox` dibuja las dos tarjetas del `.dc` —la bandeja (06.A) y el panel de plantillas
(06.B)— una al lado de la otra. Y la 06.B **tiene parada propia**, la siguiente del mismo
beat, que además ya entra entera (grupo A). Mostrar la pantalla completa en la 06.A sería
adelantar el plano que viene.

Así que la pieza es la **tarjeta izquierda sola**, con el patrón de `ErpRowsPlane`: ventana
con `overflow: hidden` y la pantalla trasladada adentro.

⚠️ **Antes de reemplazar, mirar si la pantalla cubre más de una parada.** De las que quedan,
`RutinasList` es la que hay que revisar con esto en la mano: el beat de Agentes tiene
`routine-a` y `routine-b`.

### 2 · El chequeo de los 501 dio «hay que sacar», pero no una fila

Medido sobre `Screen-CRM-06A-Bandeja-1180`: **fila = 86 px exactos, título = 75**.

| Encuadre | Pieza | Zoom | Cuerpo | Qué cuesta |
|---|---|---|---|---|
| tarjeta entera, 5 filas | 661 × 531 | 1,770 | **28,3 px** ✗ | — |
| tarjeta entera, 4 filas | 661 × 445 | 2,112 | 33,8 px ✓ | **la fila de Booking** |
| **ventana de las 5 filas** | **661 × 456** | **2,061** | **33,0 px** ✓ | el título |

`rowsIn` corta por el final y la última fila es **Booking, la única OTA de las cinco**. La
parada se llama *"Bandeja: correo, WhatsApp y OTA en una sola"*: sacar esa fila era sacar lo
que el beat afirma. Se eligió sacar el título.

**Eso invierte la convención del recorte del repo** —alinear arriba para que el título entre
siempre— y está anotado en CLAUDE.md como lo que es: un **push-in** es otro plano, no una
variante del encuadre con `focusH`. Termina donde termina el contenido, en vez de partir una
fila al medio. Lo que el título decía lo siguen diciendo los cinco chips de canal.

### 3 · El bug que los cinco chequeos no vieron

El `div` que traslada la pantalla adentro de la ventana **no declaraba ancho**. `CrmInbox`
es un `display: flex`, así que sus dos tarjetas encogieron para entrar en los 661 px: cada
fila se envolvía en dos líneas y la tarjeta de plantillas quedaba visible.

`tsc`, `encuadre`, `recorrido`, `paneo` y `compositions` daban **los cinco verdes**, porque
`encuadre` mide la región contra lo que ella misma declara medir y la región declaraba bien.
Lo atrapó el still del hold (frame 2940). Es el corolario de la regla de método 5 otra vez:
**verde en cinco no es verde.**

Regla práctica que queda: **si un plano traslada una pantalla adentro de una ventana, el
wrapper lleva `width`.** Es lo que `ErpRowsPlane` ya hacía con `PUSHIN_SCREEN_W`.

### Qué se tocó

| Archivo | Qué |
|---|---|
| `screens/crm/index.tsx` | `CrmInbox` recibe `rowsIn`, default `cardThreads.length` — lo necesita la cascada, que ya existía en el tile |
| `Root.tsx` | **un** still de medición, `Screen-CRM-06A-Bandeja-1180`, no dos: acá no hay palanca de ancho |
| `world/nodes/crmPlanes.tsx` | **archivo nuevo** · `CrmInboxPlane` + `CRM_INBOX_W/H/BODY` |
| `world/nodes/ProductNode.tsx` | la región dibuja el plano; `rowsIn` y `opened` sin cambios |
| `world/nodes/regions.ts` | `w/h/bodyFontSize` nuevos y **`focusH`/`focusDy` borrados en el mismo commit** |

---

## B9 · Grupo B, 3 y 4 de 5 · `p1.today` y `p1.plan`, juntas · HECHO (17 sep 2026)

Van juntas por decisión, y el motivo es el que las distingue de las dos anteriores:
**sus fuentes son la misma forma.** `PmsScreenFull` y `PmsOccupancyPlan` son pantallas de 1920
hardcodeado —la aplicación entera, con rail y topbar— y no paneles `dcCardSurface`. La receta
es una sola y se escribe una vez.

### La receta de pantalla completa

Es la de `ErpRowsPlane`, no la del piloto: **ventana con `overflow: hidden` y la pantalla
trasladada adentro**. Lo que conviene tener separado son sus dos palancas, porque hacen cosas
distintas:

1. **El ancho de render** decide *cuánto contenido* entra en la ventana. No cambia el cuerpo.
2. **El tamaño de la ventana** decide *la legibilidad*: el zoom es `min(1680/w, 940/h)`.

Y el wrapper lleva `width`, que es la trampa de B8.

| | Ventana | Render | Zoom | Cuerpo |
|---|---|---|---|---|
| `today` | 580 × 422 | 1920, el nativo | 2,227 | **31,2 px** |
| `plan` | 679 × 385 | **1000** | 2,442 | **30,5 px** |

`plan` es el caso más limpio de la palanca 1 que hay en el repo: la grilla es `250px 1fr` con
los días en `repeat(14, 1fr)`, así que angostar el render angosta los días y deja quieta la
columna de habitaciones. **A 1920 entran 3,6 días en la ventana; a 1000 entran 8.**

### ⚠️ Este documento tenía mal a `today`, y el bug 10 lo sabía desde agosto

El inventario de este plan daba `PmsScreenFull` 01.A como «fuente real» de `today`. **La
pantalla no tiene lo que el tile dibuja**: los cuatro KPI —ocupación 82 %, llegadas 12, salidas
9, en limpieza 6— no están en ninguna parte de la 01.A, que es el panel de bienvenida.

Eso estaba **verificado y escrito desde el 20 ago 2026** en `docs/09-bugs.md` → bug 10, que
además dice lo mismo de la 01.B (la lista de habitaciones con chips no existe; la 01.B real es
la grilla de barras). El inventario lo contradijo sin citarlo.

**Tercera vez que el inventario se corrige, y siempre por lo mismo:** «hay pantalla del mismo
`.dc`» no es «hay fuente». Las tres correcciones fueron *transpilada ≠ pantalla completa*,
*pantalla completa ≠ acepta `width`*, y ahora *existe ≠ dibuja lo que la parada muestra*.
Antes de inventariar, leer `09-bugs.md`.

`today` pasó a la tarjeta de arribos y salidas —lo más cercano que el `.dc` tiene— y **el label
de la región cambió**, con su `displayFontSize`. Se pierden el 82 % de ocupación y EN LIMPIEZA.

### ⚠️ Encuadrar la 01.B real destapó el bug 11

Las dos columnas de la grilla están desfasadas **16 px sobre un paso de fila de 30**, y la causa
está en el `.dc`: el botón «Ocultar categorías» lleva `margin: 8px` y el encabezado de días no.
No se toca desde el repo (regla dura #1). El detalle y la medición están en `09-bugs.md` → 11.

Consecuencia para el encuadre: **no existe un borde horizontal que corte limpio**, porque el
hueco entre barras y el hueco entre etiquetas no se superponen nunca. La ventana termina en el
final del contenido —seis habitaciones y 10 px de aire— y no en un hueco. La primera versión
medía 375 y partía el `Doble` de la habitación 212: **se vio en el still, no en un chequeo**,
que es la segunda vez seguida.

### Qué se tocó

| Archivo | Qué |
|---|---|
| `screens/pms/PmsScreenFull.tsx` | `width`/`height` + `arribosIn` |
| `screens/pms/PmsOccupancyPlan.tsx` | `width`/`height` + `roomsIn`, que corta las **dos** columnas |
| `Root.tsx` | un still, `Screen-PMS-01B-PlanoOcupacion-1000`. La 01.A no lleva: no hay nada que angostar |
| `world/nodes/pmsPlanes.tsx` | **archivo nuevo** · `PmsTodayPlane` y `PmsPlanPlane` |
| `world/nodes/ProductNode.tsx` | las dos regiones dibujan sus planos; el gesto pasa a ser cascada en las dos |
| `world/nodes/regions.ts` | `w/h/bodyFontSize` nuevos, **`focusH`/`focusDy` borrados**, y el label de `today` reescrito |

---

## B10 · Grupo B, 5 de 5 · `p8.routine-b` y la 04.D transpilada · HECHO (17 sep 2026)

Última del grupo, hecha al final por su `arc: -240` (pedido). El riesgo del arco
se materializó, pero recién al final y en otra parada — ver abajo.

### La cuarta corrección al inventario, y la más cara

`RutinasList` **no era la fuente**. Dibuja la **04.C**, la lista de rutinas; los pasos
DISPARADOR · CONDICIÓN · ACCIÓN son la **04.D**, que no estaba transpilada. Verificado: ni
un archivo de `src/screens/agentes/` la dibujaba.

Las cuatro correcciones, juntas, son una sola lección con cuatro caras:

| # | Decía | Y en realidad |
|---|---|---|
| 1 | «hay transpilada» | transpilada ≠ **pantalla completa** |
| 2 | «hay pantalla» | pantalla ≠ **acepta `width`** |
| 3 | «hay fuente» | existe ≠ **dibuja lo que la parada muestra** (`today`) |
| 4 | «hay pantalla del mismo `.dc`» | la pantalla es **otra región** de ese `.dc` (`routine-b`) |

**De las cinco del grupo B, sólo dos tenían la fuente que este documento decía.**

Y al transpilar la 04.D apareció lo mismo que en el piloto: **en el `.dc` la pieza ya es
apaisada** (`grid 130px 1fr`) y el tile la deshacía en una pila de 420. Los datos ya estaban
en el video —el tile los dibuja desde el `renderVals()` del export—; lo que faltaba era el
layout.

### El caso donde las dos palancas se pelean

| Ancho | pasos 2-5 | Zoom | Cuerpo |
|---|---|---|---|
| 1180 | 1180 × 395 | 1,424 | **20,6 px** ✗ |
| 900 | 900 × 418 | 1,867 | **27,1 px** ✗ |
| 800 | 800 × **463** | 2,030 | **29,4 px** ✗ |

Angostar sube el zoom **pero hace envolver el cuerpo**, y el alto crece: entre 760 y 850 la
pieza mide 463 fijo y recién a 900 baja a 418. El ancho que da zoom suficiente es el que
rompe el alto.

Lo resolvió **dejar de cortar la tarjeta en dos**: una tarjeta de 800 × 714 y una ventana por
parada —`routine-a` 800 × 303 desde y 0, `routine-b` 800 × 429 desde y 285—. Las dos quedan
en zoom **2,10** y cuerpo **30,5 px**.

⚠️ **`routine-a` se tocó sin estar recortada**, y es correcto: las dos paradas dibujan la
misma región del `.dc`, y tenerla partida en dos componentes distintos era justo lo que este
camino viene a sacar.

### El arco que se movió

`paneo` falló en la parada 40 —`F5·T1`, la red de Channel—: su `arc: -1250` daba 392 px de
pantalla contra un tope de 378, porque el zoom medio del vuelo lo fija en parte la parada
anterior, que es `routine-b`. Bajó a **−1200**. Segunda vez que pasa, y B1 lo tenía anotado.

**Es un ajuste forzado, no una decisión de motion**, y está dicho así en `cameraPath.ts`: el
chequeo tira error y sin eso el repo no renderiza.

### Qué se tocó

| Archivo | Qué |
|---|---|
| `screens/agentes/AgenteWorkflow.tsx` | **archivo nuevo** · la 04.D transpilada, con `width`, `from`/`to` y `stepsIn` |
| `screens/agentes/index.ts` | la exporta, y **corrige la nota** que daba la 04.D por reemplazada |
| `screens/agentes/tiles.tsx` | exporta `AVATARS`, que la pantalla necesita para el chibi del dueño |
| `Root.tsx` | still `Screen-IA-04D-Workflow-1180` |
| `world/nodes/agentesPlanes.tsx` | **archivo nuevo** · `RoutineAPlane` y `RoutineBPlane` |
| `world/nodes/ProductNode.tsx` | las dos paradas dibujan sus planos |
| `world/nodes/regions.ts` | `w/h/bodyFontSize` nuevos y `focusH`/`focusDy` de `routine-b` borrados |
| `world/cameraPath.ts` | el arco de la parada 40, forzado |

---

## El barrido de los 16 `h` · 17 sep 2026 · **cambia el alcance del plan**

Pedido después del piloto: *"antes de seguir con más reemplazos, medí el `h` real
de las 16 regiones restantes sobre su still. Es barato y puede cambiar todo el plan."*

**Cambió todo el plan.** La tabla completa —`h` declarado, `h` medido, diferencia y si el
`focusH` compensa un desborde real o un número mal declarado— está en
`PENDIENTE-HORIZONTAL.md` §2. Acá va lo que decide el alcance.

| Grupo | Qué es | Cuántas | Cuáles |
|---|---|---|---|
| **A** | `h` mal declarado · **no están recortadas** | **6** ✅ **hecho** | `rates` · `scenarios` · `chat`(Motor) · `funnel` · `bulk` · `templates` |
| **B** | recortadas de verdad · **con fuente real** | **5** ✅ | ~~`decision`~~ · ~~`inbox`~~ · ~~`today`~~ · ~~`plan`~~ · ~~`routine-b`~~ |
| **C** | recortadas de verdad · ~~sin fuente~~ **las 5 tenían fuente en el `.dc`** | **5** → ✅ 0 | `kpis` · `pace` · `chat`(Agentes) · `log` · `team` |

### Lo que esto le hace al plan

1. **Las 11 "reemplazables" no son 11: son 5.** La tercera corrección contó fuentes reales,
   que es una pregunta distinta de *¿hace falta reemplazar?*. Seis de esas 11 no necesitan
   nada de la pantalla real para dejar de estar recortadas, **porque no lo están**.
2. **`bulk` —"la joya", el ÉNFASIS que iba a ser el segundo piloto— es grupo A.** Mide 448
   contra un `focusH` de 501: el plano entra entero y siempre entró. Si igual se quiere
   pasar a `ChannelBulkSync`, el argumento tiene que ser el contenido —la pantalla real
   pinta los 7 meses y propaga el log— y **no el recorte**, que no existe.
3. **El grupo A no toca pantallas.** Es corregir un número y borrar dos campos por región:
   el `focusH` cae solo. Y al caer, el zoom sube: las seis piezas pasan a encuadrarse contra
   su alto real.
4. **El error tiene un archivo.** Las diez regiones de `productTiles.tsx` están
   sobredeclaradas (−12 a −226 px) y las siete de `rms/tiles.tsx` y `agentes/tiles.tsx`
   están medidas (±4). La única excepción es `routine-b`, **subdeclarada en 38 px**: su
   ventana es más chica que su contenido, que es peor que un `focusH` de más.

### El orden que sale de acá

**A primero** — ✅ **hecho el 17 sep 2026**, commit `0fbe487`, junto con el `h` de
`routine-b`. Bajó la métrica de 16 a **10** sin tocar una sola pantalla, y `paneo` no se
movió: ninguna de las seis tiene `flight` con `arc`. Después —
Después **B**, que es el camino del piloto y ya tiene un caso probado. **`decision` e
`inbox` son las dos primeras de las cinco, hechas el 17 sep 2026** — ver B7 y B8. El orden
que queda lo fijó **`today` y `plan` juntas** —misma forma, una sola receta para las
dos— y **`routine-b` al final**, por su `arc: -240`. **C queda para decidir**: cuatro piezas sin fuente (hay que transpilar o rediseñar) más `team`, que Diseño
ya excluyó por los chibis.

⚠️ **Y ojo con el grupo A**: sacar el `focusH` sube el zoom de esas seis paradas, y B1 dejó
anotado que **cada pieza que deja de estar recortada mueve su zoom y puede mover otras
cosas** —el arco del vuelo a Agentes tuvo que bajar de 1020 a 988 por eso—. Los cinco
chequeos se corren igual, y `paneo` es el que mira eso.
