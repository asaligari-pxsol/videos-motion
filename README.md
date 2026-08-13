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
- [x] Color de marca identificado (#c41414)
- [ ] Tokens completos → salen del output de Claude Design (tiene el DS cargado)
- [ ] Confirmar versión de UI a mostrar por producto (conviven v8 y v10) → **pendiente**
- [ ] Confirmar si RMS tiene pantalla propia → **pendiente**
- [ ] Manual de marca de Pxsol (el brandbook de Figma es de RoomFares) → **pendiente**
- [ ] Descargar capturas del centro de ayuda
- [x] Guion oficial: Storyboard v4 (ver docs/03-beats.md)
- [x] Copy de intro **aprobado** (13 ago 2026)
- [ ] Piloto: 1 producto completo (pantalla → animado → renderizado)
- [ ] Producción del resto de las escenas
- [ ] Armado en CapCut

## Nota sobre el orden de trabajo

La idea original era recrear las 8 pantallas y recién después animar. **Propongo un cambio:** hacer primero **un solo producto de punta a punta** — captura, recreación, animación en Remotion, render. Toma un día y valida que las pantallas estén construidas de una forma que sirva para animar.

Si recreamos las ocho primero y en la novena hora descubrimos que hacen falta separadas en capas de otra manera, o que en vertical no entra el sidebar completo, hay que rehacer las ocho.
