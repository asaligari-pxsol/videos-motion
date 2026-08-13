# Bugs abiertos

Documento vivo. Cada bug tiene: qué se ve, dónde está en el código, y la causa raíz confirmada contra el render — no una hipótesis sin chequear. Ninguno de los cuatro está arreglado todavía.

Verificado con `npx remotion still Intro --frame=N` sobre la composición `Intro` completa, no sobre los beats sueltos (los bugs 1 y 3 son de la interacción *entre* dos beats, no se ven aislando uno solo).

---

## 1 · Solape excesivo en las scale transitions

**Qué se ve:** en 2→3, durante varios frames se leen **las dos frases enteras superpuestas** — "Cada canal, un mundo aparte." encima de "Planillas que no se hablan entre sí." — ninguna de las dos se lee bien. No es un parpadeo de un par de frames: dura la ventana completa de solape.

**Confirmado también en 3→4** (mismo mecanismo) **y en 6→7** (mismo mecanismo, pero ahí se nota menos porque los dos fondos son oscuros — ver bug 3).

**Dónde:** `src/scenes/intro/sceneTransitions.ts` (`scaleTransitionEnterScale`/`ExitScale`/`ExitOpacity`) + el `<Sequence from={...}>` que monta cada beat como "peek" dentro de la cola del anterior (`Beat2Planillas.tsx`, `Beat3Canales.tsx`, `Beat6Puente.tsx`).

**Causa raíz — no es lo que parece a simple vista:** el corte NO usa `<TransitionSeries.Transition>` (`Intro.tsx` lo dice explícitamente en el comentario de cabecera) — no hay rangos de `TransitionSeries` pisándose. El mecanismo real es manual: el beat que sale monta al que entra en su propia cola vía `Sequence`, y cada uno anima su propia escala/opacidad por separado.

El problema es un **desfase de timing entre dos sistemas que no se hablan entre sí**:
- La ventana de la scale transition dura `overlapFrames` = **9 frames** (`DEFAULT_SCALE_TRANSITION`, `sceneTransitions.ts`).
- Cada palabra del beat que entra (`StaggeredWord.tsx`) tarda **14 a 20 frames** en terminar su propia entrada (`wordEntranceDuration`, `wordVariance.ts`).

O sea: para cuando la transición "termina" (frame 9), el texto que entra todavía está a mitad de su propia animación de aparición — ni terminó de entrar ni el que sale terminó de salir. Los dos quedan legibles al mismo tiempo bastante más de lo que se ve en cualquier corte con flash o pass-through.

**Dirección de arreglo (no implementada):** o se alarga `overlapFrames` para que cubra el `wordEntranceDuration` completo, o se acorta la entrada de palabra específicamente para los beats que reciben scale transition, o el beat que entra arranca con las palabras ya bastante avanzadas en su propia entrada en vez de en frame 0. Cualquiera de las tres requiere decidir cuál se prioriza — quedó sin resolver a propósito para no tocar código en esta vuelta.

---

## 2 · Texto fuera de cuadro en Beat 3

**Qué se ve:** en Beat 3, la línea "un mundo aparte." se corta por los dos lados — no es que invada la zona segura de 120px, **se sale directamente del cuadro de 1080px**, se pierde la "u" de "un" a la izquierda y el final de "aparte." a la derecha.

**Dónde:** `src/scenes/intro/Beat3Canales.tsx`, el contenedor de esa línea:
```tsx
<div style={{ display: "flex", overflow: "hidden", fontSize, gap: "0.28em", paddingBottom: "0.08em" }}>
```

**Causa raíz:** el contenedor de línea es `display: flex` sin `flexWrap` y sin `maxWidth` — mide el ancho natural de sus hijos y no wrappea. "un mundo aparte." a `fontSize: 120` en Work Sans mide más que los 840px disponibles dentro de la zona segura (1080 − 120×2), y como el flex no tiene tope, no hace salto de línea: sigue de largo y el propio `overflow: hidden` del contenedor (pensado para el clipping vertical de la entrada — ver `docs/03-beats.md`) no ayuda acá porque el desborde es horizontal, no vertical.

**Nota:** el mismo contenedor SÍ funciona bien en Beat 1 y Beat 5 — ahí ninguna línea individual llega a medir tanto. No es un problema del patrón en sí, es que Beat 3 tiene la línea más larga (3 palabras largas) al `fontSize` más grande de los tres.

**Dirección de arreglo (no implementada):** `max-width` en el contenedor + `flexWrap: "wrap"`, o bajar el `fontSize` de Beat 3 hasta que la línea más larga entre en los 840px, o partir "un mundo aparte." en dos líneas de guion.

---

## 3 · Fondo fuera de paleta durante las scale transitions

**Qué se ve:** durante 2→3 y 3→4, el fondo completo se ve de un gris medio — a ojo, algo como **`#9a9a9a`**. Ni `#F9F9F9` (blanco, pilar) ni `#1A1A1A` (Negro Grafito, pilar) — un tercer color que no está en la paleta del manual (docs/02-tokens.md).

**No aparece en 6→7:** ahí los dos beats tienen fondo oscuro (`MeshGradient`), así que el crossfade no cambia de luminosidad y no se nota.

**Dónde:** no está hardcodeado en ningún componente — no hay ningún `#9a9a9a` ni similar en `src/`. Es un resultado **emergente** de cómo se arma la scale transition: `Beat2Planillas.tsx` (fondo `#1A1A1A`) hace `opacity` de 1 a 0 encima del peek de `Beat3Canales.tsx` (fondo `#F9F9F9`) montado detrás. A mitad de camino del crossfade (opacity ≈ 0.5), el compositor mezcla los dos fondos — la cuenta da `26×0.5 + 249×0.5 ≈ 137` en cada canal, o sea **`#898989`** — muy cerca del gris que se ve. Beat3→Beat4 es el mismo problema al revés (blanco saliendo sobre negro).

**Dirección de arreglo (no implementada):** cualquier corte de scale transition entre un fondo claro y uno oscuro va a producir este gris mientras el mecanismo sea un crossfade de opacidad plano. Alternativas: que el fondo no haga crossfade de opacidad (que se corte seco y solo el contenido haga scale/fade), un wipe/máscara en vez de opacidad, o evitar poner scale transition en cortes que cambian de luminosidad (dejarlos como flash, que sí tapa el corte con blanco en vez de mezclarlo).

---

## 4 · Beat 4 — el que quedó bien, usarlo de referencia

**"Contexto perdido."** es el único beat de los siete sin ninguno de los tres problemas de arriba en su estado asentado (fuera de los frames de transición hacia/desde él, que sí heredan los bugs 1 y 3 igual que el resto):

- Una sola palabra por línea ("Contexto" / "perdido.") — nunca se acerca al ancho del cuadro, por eso no dispara el bug 2.
- Fondo negro absoluto (`#000000`) sostenido durante todo el beat, sin gradiente ni crossfade de color en su propio cuerpo.
- Layout centrado sin `flex` con `gap` en la línea — cada línea es un `<div>` simple.

Si hay que elegir un punto de partida para corregir el patrón de línea de Beat 3 (bug 2), la estructura de Beat 4 es la más simple de las siete y la que no tiene el problema — comparar contra `src/scenes/intro/Beat4Contexto.tsx`.
