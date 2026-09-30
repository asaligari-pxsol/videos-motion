---
name: pxsol-video-pantallas
description: Receta aprobada para hacer videos de producto de Pxsol con pantallas reales del PMS (motion con cámara que sigue a la acción, cursor, subtítulos, placas, piezas y fotos de situaciones, en 16:9 y 1:1). Usar cuando pidan un video comercial, explicativo o de producto que muestre el PMS u otro módulo de Pxsol. Cargar junto con pxsol-diseno.
---

# Videos de producto con pantallas del PMS

**No se arranca de cero.** En este repo hay un proyecto completo y aprobado que se copia y se
adapta: **`videos-pms-comercial/`** (5 videos comerciales del PMS, 23/09/2026).

## Leer antes de empezar, en este orden

1. **`videos-pms-comercial/APRENDIZAJES.md`** — todo lo aprobado y lo corregido. Es la receta.
2. La skill **`pxsol-diseno`** → `sistema-pxsol/CLAUDE.md` y `sistema-pxsol/sistema/tokens.md`.
3. **`sistema-pxsol/pantallas/INVENTARIO.md`** — qué pantallas existen de verdad.
4. **`videos-pms-comercial/README.md`** — dónde está cada cosa del proyecto.

## Cómo se arma un video nuevo

1. **Guion:** escribirlo como pasos en `src/videos.ts` (un paso = un estado real del PMS que se
   sostiene quieto mientras se lee su subtítulo). El subtítulo es también la locución.
2. **Capturas:** si hace falta un estado que no está en `public/cap/`, agregar un escenario en
   `scripts/escenarios.mjs` y correr `node scripts/cap.mjs <escenario>` (con
   `sistema-pxsol/pantallas/` servido en el puerto 8766). Nunca maquetar la pantalla a mano.
3. **Revisar con stills** (`node scripts/stills.mjs <compId> pasos`) **antes** de renderizar:
   que ningún subtítulo tape un aviso, que la placa de cierre esté centrada, que no se corte texto.
4. **Mostrar un video terminado temprano** y aplicar cada corrección a todos.
5. **Render por tramos** (`bash scripts/render.sh`) y **medir** (`python scripts/medir.py`).
6. **Entregar** sin audio, con `docs/LOCUCION.md` y los `.srt`.

## Video de un producto o módulo (receta del 30/09/2026)

Así salieron el CRM y 7 cortos en un día (sección 8 de `APRENDIZAJES.md`):

1. **Mirar el `11` primero** (`INVENTARIO.md`): navega 48 pantallas. Lo que no tenga, pedir un
   **Jam** que abra los «Nuevo…» y «Editar». Bajarlo con `node scripts/jam.mjs <url>` y sacar
   cuadros a 1 fps.
2. **Recrear** lo que falta dentro del cromo del `11` (`scripts/recreadas/<producto>.mjs`,
   medidas del Jam ×1.29), con datos ficticios coherentes. Declararlo en la entrega.
3. **Escenario** en `scripts/escenarios/<producto>.mjs` con clics reales en el rail y el flyout
   y la op `["js", "<modulo>.mjs", "<export>", arg]`.
4. **Guion** en `src/productos/<producto>.ts` (helpers de `comun.ts`), registrado en
   `src/productos/index.ts`.
5. Stills → render **sólo 16:9 en 4K**, en primer plano → `medir.py` → `npx tsx scripts/guion.ts`
   para locución y `.srt`.

## Puesta en marcha (una vez por máquina)

```
cd videos-pms-comercial
npm install
```

- **Chrome** instalado (si no está en la ruta por defecto: variable `CHROME`).
- **ffmpeg y ffprobe** en el PATH (o variable `FFMPEG`), para unir tramos y medir.
- **Python 3 con Pillow** para `medir.py` y `hoja.py`.
- Estudio: `npx remotion studio src/index.ts`.
- Servir las pantallas: desde `sistema-pxsol/pantallas/`,
  `python -m http.server 8766 --bind 127.0.0.1`.

## Lo que más se equivoca

- Inventar interfaz, íconos o logos. **Si no existe, se pide** (o, si es una pantalla chica y
  Diseño lo autoriza, se recrea dentro del cromo real y se declara).
- Titulares en SemiBold/Bold. Van en Light o Regular, énfasis en itálica.
- Cámara que se mueve mientras hay algo para leer, o que «amaga» antes de acomodarse.
- Subtítulo encima de un toast.
- Contar «10 videos» cuando son 5 en dos formatos.
- Meter un logo de tercero sin respaldo, o agregarlo como fila en una pantalla real. Va en un
  **tablero de marca** y sólo si Pxsol lo afirma en público: `sistema-pxsol/sistema/logos-terceros.md`.
- Igualar logos por el tamaño de la caja. Se igualan **por tinta**, con los archivos recortados de
  `sistema-pxsol/marca/logos-terceros/listos/`.
- Agrandar un logo chico. Se busca el **vector** (en la web oficial o en Wikimedia Commons) y se
  compara contra el que pasaron.
- Separar grupos con una línea divisoria: está prohibido. Se separan con aire.
- Nombres, mails o fotos reales de los Jams; saludos del `.dc` con nombres de gente real.
- Prometer en la locución lo que la pantalla no muestra («sin comisión», «sin sobreventa»).
- Una pantalla oscura recortada en la animación de la portada: queda cortada y vacía.
- Ampliar un video ya revisado sin que lo pidan: se espera la revisión.
- Lanzar un render 4K largo como tarea de fondo de Claude Code: la sesión lo corta por memoria.
  Va por tramos y como proceso aparte de Windows: `sistema-pxsol/sistema/render-4k.md`.
