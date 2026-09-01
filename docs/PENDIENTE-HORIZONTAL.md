# Pendiente — rama `horizontal-1920x1080`

Lo que quedó sin hacer del pasaje a 1920×1080, medido. La rama
`arquitectura-lienzo-camara` sigue siendo la versión vertical y no se toca.

## 1 · Los nodos del intro siguen a 1080×1920 · PENDIENTE

**Es el único punto abierto de verdad.** Los siete nodos de la intro y los afiches de
producto se dibujan con un lienzo vertical hardcodeado:

| Archivo | Constantes |
|---|---|
| `src/world/nodes/introNodes.tsx:45-46` | `W = 1080`, `H = 1920` |
| `src/world/nodes/caosField.tsx:62-63` | `W = 1080`, `H = 1920` |
| `src/world/nodes/sistemasField.tsx:61-62` | `W = 1080`, `H = 1920` |
| `src/world/nodes/ProductNode.tsx:106-107` | `POSTER_W = 1080`, `POSTER_H = 1560` |

Se ve como una **banda blanca vertical** con el mundo asomando a los costados: el nodo
es más angosto que alto y el cuadro es lo contrario, así que en cualquier plano que
encuadre un nodo de intro entero sobra cuadro a izquierda y derecha.

**Qué habría que cambiar.** No alcanza con dar vuelta los números — `1080×1920` a
`1920×1080` deja el texto de la intro con el mismo cuerpo sobre un cuadro tres veces más
ancho, o sea líneas larguísimas que rompen la regla de *"una palabra grande se lee, una
frase de tres líneas no"* (`docs/11-motion-spec.md`). Lo que hay que rehacer es el
**layout interno** de cada nodo:

- `introNodes.tsx` — los siete bloques de texto: reflow a un ancho de medida legible
  dentro del cuadro apaisado, no a todo el ancho
- `caosField.tsx` y `sistemasField.tsx` — son campos de partículas/cajas generados sobre
  `W×H`; hay que redistribuirlos para el nuevo aspecto o quedan con densidad despareja
- `ProductNode.POSTER_W/H` — el afiche del plano general. Si se cambia, hay que rever
  `PRODUCT_HALF` en `coords.ts` (hoy `{ w: 1200, h: 2600 }`), que alimenta el bounding
  box del mundo y por lo tanto `WIDE_SHOT_ZOOM`

⚠️ Tocar `POSTER_W` mueve el plano general, que es el frame 0 y el 4500. Cualquier
cambio ahí exige volver a correr `npm run recorrido` (chequeo 2, el del loop).

## 2 · El corte inferior de las tarjetas · MITIGADO, no resuelto

`SAFE_MARGIN_Y` bajó de 100 a 70 (zona útil 880 → 940) y el `focusH` subió de 455 a
**501** (516 en `p8.chat`, que tiene cuerpo 16,5). Es el máximo posible: el cuerpo queda
en **30,0 px exactos**, justo sobre el piso de `MIN_BODY_PX`. No hay más margen para dar
sin bajar la legibilidad.

Aun así las piezas altas siguen cortadas abajo:

| Región | `h` | encuadra | queda afuera |
|---|---|---|---|
| `rail` ×9 | 1020 | 501 | 50,9 % |
| `p8.team` | 759 | 501 | 34,0 % |
| `p5.kpis` | 713 | 501 | 29,7 % |
| `p1.today` | 700 | 501 | 28,4 % |
| `p8.chat` | 674 | 516 | 23,4 % |
| `p5.pace` | 522 | 501 | 4,0 % |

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

## Estado de los chequeos

Los cuatro en verde al cierre:

```
npx tsc --noEmit          ✓
npm run encuadre          ✓ 32/32 regiones
npm run recorrido         ✓ 4/4 chequeos
npx remotion compositions ✓ 22 composiciones
```

⚠️ **`npx remotion compositions` no es opcional** (CLAUDE.md, regla de método 5): es el
único de los cuatro que evalúa `REGION_WINDOWS` y sus consumidores.
