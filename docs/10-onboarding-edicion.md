# Onboarding — Edición

Guía para levantar el repo y saber qué tocar y qué no. Leé esto antes de abrir el Studio.

## 1 · Levantar el proyecto

```bash
git clone <URL DEL REPO>
cd pxsol-hotelga-tv
npm i
npx skills add remotion-dev/skills
npm run dev
```

`npm run dev` levanta el Remotion Studio.

⚠️ **Las skills de Remotion NO vienen en el repo.** `.agents/skills/` y `.claude/skills/` están en `.gitignore` a propósito — cada uno las instala local con `npx skills add remotion-dev/skills`. Si te salteás ese paso, tu Claude Code no tiene cargadas las convenciones del framework (`interpolate()` sobre `spring()`, `data-anim`, zona segura, easing) y va a animar a ciegas. Correlo siempre después de clonar.

## 2 · Qué está hecho

- **Capa base:** `Grain`, `MeshGradient`, `GlassCard`, helpers de perspectiva 3D (`src/components/`) — el vocabulario visual compartido de todo el video.
- **Intro completa, 0:00 a 0:24 (720 frames, 30fps):** los 7 beats (`src/scenes/intro/`), encadenados en `Intro.tsx` con tres tipos de corte — pass-through, scale transition, flash. Paleta y tipografía ya sobre el Manual de Marca 2026.
- **Primitivas para los beats de producto (Fase A, sin cablear todavía):** `Cursor`, `CountUp`, `AnimatedPath`/`AnimatedBar`, `clickReveal` (`src/components/`), con previews standalone en la carpeta "Product" del Studio. Corren sobre contenido placeholder — no hay ninguna pantalla real todavía.

## 3 · Qué falta

- **Los 10 beats de producto** (0:24 a 1:29): esperan a que lleguen las pantallas de Claude Design. Ver `docs/08-ganchos.md` — hoy solo PMS tiene `data-anim` cargados.
- **Convergencia + cierre** (1:29 a 1:43): mosaico → colapso en mazo → vórtice radial → logo. `src/components/perspective3d.ts` tiene las funciones de pose (`mosaicTileTransform`, `radialVortexTransform`) pero todavía no hay ninguna escena armada con ellas.
- **Los bugs de la intro (docs/09-bugs.md) ya están arreglados** (18 ago 2026) — igual conviene leer ese documento antes de tocar los beats 2, 3 o 6: explica por qué el fondo de un beat con scale transition nunca debe llevar `opacity`, solo `scale` (el patrón que ya seguía Beat 4 desde el principio).

## 4 · Reparto de carpetas

| Carpeta | De quién | Regla |
|---|---|---|
| `src/scenes/` | **Tuya.** Ahí va cada beat, uno por composición | Libre — es donde se anima |
| `src/screens/` | **De Claude Design, no se edita acá.** | Si una pantalla necesita un cambio, se cambia en Claude Design y se vuelve a traer. Este repo no es la fuente de verdad del diseño (CLAUDE.md, regla dura #1) |
| `src/components/` | Compartida | Primitivas reutilizables entre escenas (Grain, MeshGradient, Cursor, CountUp, etc.) |
| `docs/` | **Compartida** | El contrato entre Claude Design, Remotion y CapCut. Si un valor vive en dos lados y difiere, se va a notar en el video |

## 5 · Una regla de tráfico: no animar dos la misma escena a la vez

Si vos y Claude (o vos y otra persona) están tocando el mismo beat al mismo tiempo, alguno de los dos pierde cambios. Antes de empezar a animar un beat, avisá cuál estás tocando — un mensaje alcanza, no hace falta nada más formal. Si un beat queda a medio animar, dejalo en un estado que compile (`npx tsc --noEmit` sin errores) antes de soltarlo, para que quien sigue no herede algo roto.

## 6 · Antes de tocar un color

**Leé `CLAUDE.md` completo y `docs/02-tokens.md` completo primero.** Resumen para no perder tiempo, pero no reemplaza leer los dos documentos:

- Blanco `#F9F9F9` y Negro Grafito `#1A1A1A` son los pilares — dominan las composiciones
- Rojo `#D20A11` es **acento únicamente** — nunca fondo, nunca color dominante de una pieza completa
- Celeste `#E7F1FA` es auxiliar — nunca en texto, botones o íconos funcionales
- No existen violeta, magenta ni naranja en la paleta de Pxsol, ni siquiera como gradiente
- Tipografía: Work Sans, sin excepciones
- Nada de decoración inventada — regla dura #6 de `CLAUDE.md`. Si un plano se siente vacío, la solución es tipografía más grande o mejor movimiento, no un elemento gráfico nuevo

Si un color no está en `docs/02-tokens.md`, no se inventa uno — se pregunta.
