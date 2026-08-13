# Remotion + Claude Code — setup

Lo que viste en el video es real y está mantenido por el equipo de Remotion. No es un plugin de terceros: son **Agent Skills oficiales** publicadas por `remotion-dev`, que funcionan en Claude Code, Codex y Cursor.

## Instalación

```bash
# 1 · Crear el proyecto de Remotion
npx create-video@latest --yes --blank pxsol-hotelga-tv

cd pxsol-hotelga-tv

# 2 · Instalar las skills oficiales de Remotion
npx skills add remotion-dev/skills
```

Al crear un proyecto con `bun create video` también te ofrece instalar las skills directamente.

Repo de las skills: `github.com/remotion-dev/remotion/tree/main/packages/skills`

## ⚠️ Un detalle importante: SÍ queremos Tailwind

La guía por defecto de la skill sugiere scaffoldear con `--no-tailwind`. **En nuestro caso hay que instalarlo.**

El design system de Pxsol es `DS Shadcn v1 - Pxsol`, y shadcn es Tailwind. Los componentes que salgan de Claude Design van a venir con clases de Tailwind. Si el proyecto de Remotion no lo tiene, hay que reescribir cada pantalla a CSS a mano — y ahí se pierde la fidelidad que fuimos a buscar.

Así que: scaffold sin el flag `--no-tailwind`, o agregarlo después siguiendo la guía de Remotion para Tailwind.

## Las skills que nos sirven

| Skill | Para qué en este proyecto |
|---|---|
| `/remotion-best-practices` | Engloba todas las demás. Si hay duda, esta |
| `/remotion-create` | Crear el proyecto y las composiciones |
| `/remotion-markup` | **La central.** Composiciones, animaciones, layout, tipografía, media, efectos, timing |
| `/remotion-studio` | Levantar el Studio para previsualizar |
| `/remotion-render` | Renderizar los clips |
| `/remotion-interactivity` | **Clave para Edición** — ver abajo |
| `/remotion-docs` | Buscar en la documentación de Remotion antes de implementar |
| `/remotion-upgrade` | Actualizar Remotion y las skills |

No nos hacen falta: `/remotion-maps`, `/remotion-captions`, `/remotion-saas`, `/remotion-multimedia`.

### Por qué `/remotion-interactivity` importa

Sirve para que los elementos sean **seleccionables y editables desde el Remotion Studio**. Con eso, Edición puede ajustar posiciones, tiempos y tamaños desde una interfaz con sliders, sin tocar código ni pedirle un cambio a nadie.

Es la diferencia entre "Edición revisa y pide cambios" y "Edición ajusta". Vale pedirlo explícitamente al animar cada escena.

## Convenciones técnicas de Remotion

Sale de las skills, lo anoto para que no se discuta después:

- Animar con `useCurrentFrame()` + `interpolate()`
- **Preferir `interpolate()` antes que `spring()`**, salvo que se quiera física explícita
- `Easing.bezier()` para timing custom, incluido overshoot y movimiento seco
- Antes de diseñar escenas visuales, cargar `rules/video-layout.md` de la skill, que tiene guía de layout y tamaño de texto pensada para video

## Composición de nuestro proyecto

```
width:     1080
height:    1920
fps:       30
duración:  ~1650 frames (55 s)
```

Una composición por beat, renderizadas como clips separados. CapCut las ensambla.

### Zona segura

En un televisor de stand no hay chrome de plataforma, pero sí hay dos cosas:

- **Overscan de TV**: dejar margen, no poner nada crítico en los últimos 40-50 px del borde
- **Distancia de lectura**: se mira a 3-4 metros, caminando. Tipografía grande y nada de texto largo

## Handoff desde Claude Design

El punto donde se puede desincronizar todo. El acuerdo:

1. Claude Design produce los componentes de cada pantalla, con las capas separadas según el spec de `07-prompt-claude-design.md`
2. Esos componentes se commitean en `src/screens/<producto>/`
3. Con cada pantalla viene su **listado de `data-anim`** — es el contrato: si un gancho existe en Claude Design pero no está en el listado, la animación no lo va a usar
4. Los `data-anim` se van acumulando en `08-ganchos.md`
5. Remotion **no modifica** las pantallas: las importa y las anima desde afuera

Si Remotion empieza a editar los componentes de las pantallas, el archivo de Claude Design deja de ser la fuente de verdad y aparecen dos versiones que divergen. Cualquier corrección de diseño se hace en Claude Design y se vuelve a traer.

## Orden de trabajo

1. Scaffold + skills + Tailwind
2. Capa base: grano, gradiente mesh con la paleta Pxsol, `GlassCard`, helpers de perspectiva 3D
3. **Piloto: el PMS de punta a punta** — pantalla → animada → renderizada
4. Revisión con Diseño y Edición
5. El resto de las escenas
6. Render de todos los clips
7. CapCut

El paso 3 es el que valida que las pantallas estén construidas de una forma que sirva para animar. Si salta un problema estructural, aparece ahí y no en la escena ocho.
