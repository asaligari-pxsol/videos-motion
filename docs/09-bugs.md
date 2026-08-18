# Bugs

**No hay bugs abiertos.** Los tres que había (1, 2 y 3) están resueltos en `ea8ed97`.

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
