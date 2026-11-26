# Diseño, Motion Design y Pantallas PXSOL

Fuente de verdad de **diseño, motion y pantallas de producto** de Pxsol.

No es un proyecto de video: es el **sistema** del que se sirven los proyectos. Cuando llega un
pedido de *"hacé un video con pantallas"* o *"animá esto"*, todo lo necesario para empezar ya está
acá.

---

## Estructura

```
pantallas/      12 .dc.html de producto + design system + assets del export
                └─ INVENTARIO.md   ← se consulta ANTES de recrear cualquier pantalla
marca/          logos · íconos · tipografías
                └─ INVENTARIO.md   ← dice también qué FALTA
sistema/        PLAYBOOKS-PXSOL-2026-compilado.md   (original, no se edita)
                └─ tokens.md       ← colores, tipografía, motion y PROHIBICIONES
referencias/    videos y links de referencia, con notas
                └─ INVENTARIO.md
motion/         los proyectos de video (Remotion), uno por carpeta
                └─ README.md       ← qué hay y de qué rama de videos-motion vino
web/            esqueleto de landing, menú y footer reales
                └─ paginas-producto-q4/   las 17 páginas de producto (Nexus)
.claude/skills/ skills de Pxsol y de Remotion (se cargan solas)
CLAUDE.md       lo que se lee al empezar cada sesión
PROYECTOS.md    cómo se monta un proyecto encima, y cómo entran las skills externas
```

## Para trabajar con tu Claude

```bash
gh repo clone <org>/pxsol-design-system   # la primera vez
git pull                                             # cada vez que arrancás
```

Abrí Claude **en la raíz del repo**: lee `CLAUDE.md` y carga las skills de `.claude/skills/`. Para
un video, `cd motion/<proyecto>` y `npm install`. Si la invitación de GitHub da «page not found»,
es que no iniciaste sesión con la cuenta invitada.

## Qué hay cargado

| | |
|---|---|
| **Pantallas** | **12** archivos `.dc.html`, catalogados uno por uno · 60 secciones rotuladas |
| **Design system** | tokens CSS, fuentes y `README.md` del DS Pxsol Hoteles Web |
| **Logo** | 4 variantes SVG oficiales |
| **Íconos** | 11 de producto + Lucide para interfaz |
| **Tipografías** | Work Sans (roman + itálica) y Geist Mono, variables |
| **Playbook** | motion, addendum, adenda de diseño, adenda de imprenta y colores por producto |

## Las dos reglas que ordenan todo lo demás

1. **Si existe la pantalla real, se usa la pantalla real.** No se inventan mockups de producto, ni
   íconos, ni datos, ni logos.
2. **Los tokens rigen sobre cualquier decisión estética propia.** Si un valor choca con lo que
   parece mejor a ojo, gana el token.

## Estado

**Conflictos:** 5 detectados, **2 cerrados** por Diseño el 22/09/2026 —el peso del titular y la
nomenclatura de colores de producto—, **3 abiertos**. Listados en `sistema/tokens.md` §6.

**Bloqueado para piezas públicas:** `#9A6DCE`, `#827F7F` y `#1F315F`, hasta confirmarlos contra el
tablero oficial de productos.

**Lo que falta:** íconos de PMS, RMS, Huésped+ y Agentes de IA; el interior del Gestor de Redes
Sociales y de MyLinks. Detalle en los inventarios de `/marca/` y `/pantallas/`.
