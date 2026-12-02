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
| `docs/03-beats.md` | Mapa de beats plano por plano. **El documento central.** Lo aprueba Diseño. |
| `docs/04-capturas.md` | Inventario de capturas: qué falta, qué está listo. Lo llena Edición. |
| `docs/05-productos.md` | Lista cerrada de productos y color asignado a cada uno. |
| `docs/06-fuentes.md` | De dónde sale el material de producto. Incluye el mapa del centro de ayuda y los riesgos detectados. |
| `docs/07-prompt-claude-design.md` | Brief + prompt listo para pegar en Claude Design. **Este es el que se comparte con Edición.** |
| `docs/08-remotion-setup.md` | Setup de Claude Code + Remotion: comandos, skills oficiales, convenciones. |
| `docs/08-ganchos.md` | Listado de `data-anim` por pantalla. El contrato Claude Design → Remotion. |
| `CLAUDE.md` | Instrucciones para Claude Code en el repo de Remotion. |

Estos cuatro archivos son el **contrato entre las tres herramientas**. Claude Design, Remotion y CapCut leen los mismos números. Si un hex vive en dos lados, en algún momento van a diferir y se va a ver en el video.

## Estado

- [x] Análisis de la referencia (ClickUp 4.0) — ver `docs/03-beats.md`
- [x] Catálogo de productos relevado (pxsol.com)
- [x] Fuente de capturas resuelta (ayuda.pxsol.com, ~400 páginas públicas)
- [x] Manual de Marca 2026 recibido y cargado — color de marca real `#D20A11` (no `#c41414`, que era del `theme-color` del sitio), Work Sans, tokens completos en `docs/02-tokens.md`
- [x] Guion oficial: Storyboard v4 (ver `docs/03-beats.md`)
- [x] Copy de intro **aprobado** (13 ago 2026) — tagline oficial "Software Hotelero all-in-one"
- [x] **Intro animada completa, 0:00–0:24** (7 beats, 3 tipos de corte) — los 3 bugs de las scale transitions y el overflow de Beat 3 quedaron arreglados el 18 ago 2026 (ver `docs/09-bugs.md`)
- [x] Primitivas reutilizables para los beats de producto (Fase A: Cursor, CountUp, gráficos animados) — sin cablear todavía, esperan pantallas reales
- [x] Repo creado y compartido con Edición — ver `docs/10-onboarding-edicion.md`
- [ ] Confirmar versión de UI a mostrar por producto (conviven v8 y v10) → **pendiente**
- [ ] Confirmar si RMS tiene pantalla propia → **pendiente**
- [ ] Descargar capturas del centro de ayuda
- [ ] Piloto: 1 producto completo (pantalla → animado → renderizado) → **bloqueado, esperando la primera pantalla de Claude Design**
- [ ] Producción del resto de las escenas (10 beats de producto + convergencia)
- [ ] Armado en CapCut

## Nota sobre el orden de trabajo

La idea original era recrear las 8 pantallas y recién después animar. **Propongo un cambio:** hacer primero **un solo producto de punta a punta** — captura, recreación, animación en Remotion, render. Toma un día y valida que las pantallas estén construidas de una forma que sirva para animar.

Si recreamos las ocho primero y en la novena hora descubrimos que hacen falta separadas en capas de otra manera, o que en vertical no entra el sidebar completo, hay que rehacer las ocho.

## Última sesión

**13 de agosto de 2026.**

Próximos 3 pasos:

1. Arreglar los 4 bugs abiertos de la intro (`docs/09-bugs.md`) antes de seguir sumando escenas.
2. Conseguir de Claude Design la primera pantalla real (PMS) para destrabar el piloto y el cableado de las primitivas de producto.
3. Resolver el conflicto entre `docs/03-beats.md` (10 productos) y `docs/05-productos.md` (8 productos) antes de animar los beats de producto.

## Regla: todo diseño nuevo entra a este repo, con su ficha técnica (02/12/2026)

Este repo es la fuente que linkea el **manual de animación y video de PXSOL** que usan todos los equipos (íconos, logos, pantallas del PMS). Por eso:

1. **Cada diseño nuevo se agrega acá** apenas está aprobado: pantallas, íconos, logos, recortes, mockups, piezas animadas y sus fuentes.
2. **Siempre con sus reglas y su detalle técnico**, en un `LEEME.md` en la carpeta de la pieza (o en la sección del proyecto), con:
   - qué es, para qué se usa y fecha de aprobación;
   - medidas y formatos (px, DPR, relación de aspecto, PNG/SVG/MP4, perfil de color sRGB / BT.709);
   - tipografía, pesos y tamaños; colores con HEX;
   - si lleva motion: duración, fps, easing, orden de entrada, loop y motor o composición que lo genera;
   - de dónde sale (nodo de Figma, captura, script) y cómo se regenera;
   - qué NO se puede hacer con la pieza (recortes, deformar, cambiar color, usar sin anonimizar).
3. **Pantallas del PMS: sólo anonimizadas** (nombres, hotel, montos y datos ficticios). Las capturas crudas nunca entran.
4. **Nada de Racimo con marca Pxsol** ni datos internos (endpoints, tokens, IDs) en piezas que vayan al manual.
5. Antes de cerrar la tarea, revisar que los links del manual sigan apuntando a archivos que existen.
