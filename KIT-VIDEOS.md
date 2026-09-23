# Kit de videos de producto Pxsol

Rama **`kit-videos-producto`**. Todo lo necesario para hacer videos de Pxsol con pantallas reales
del PMS, con la técnica que se aprobó en los 5 videos comerciales del 23/09/2026.

## Qué hay

| Carpeta | Qué es |
|---|---|
| **`sistema-pxsol/`** | El sistema de diseño completo: las **12 pantallas del PMS** (`pantallas/*.dc.html`, incluido el `11 Navegador PMS` navegable con 25 pantallas), logos, íconos, tipografías, tokens, reglas de motion y referencias. **Fuente de verdad de la marca.** |
| **`videos-pms-comercial/`** | El proyecto de Remotion de los 5 videos (General, Plano de ocupación, Caja diaria, Inventario, Facturación) en 16:9 y 1:1, con capturas, fotos, logos, guiones, motor de cámara, scripts de captura, render y medición. **Se copia y se adapta para un video nuevo.** |
| **`videos-pms-comercial/APRENDIZAJES.md`** | **La receta**: lo aprobado y lo corregido. Leerlo primero. |
| **`.claude/skills/`** | Skills para Claude: `pxsol-diseno` (marca), `pxsol-video-pantallas` (la receta de video) y las de Remotion (`remotion-best-practices`, etc.). |

Lo del video del televisor de Hotelga (`src/`, `assets/`, `docs/` en la raíz) sigue igual.

## Para Edición · poner esto en marcha

Pedile a tu Claude:

> «Hacé `git fetch` y `git checkout kit-videos-producto` en el repo pxsol-hotelga-tv, después
> `npm install` dentro de `videos-pms-comercial`, y leé `KIT-VIDEOS.md` y
> `videos-pms-comercial/APRENDIZAJES.md`.»

A mano sería:

```
git fetch origin
git checkout kit-videos-producto
cd videos-pms-comercial
npm install
npx remotion studio src/index.ts
```

Requisitos de la máquina: **Node 22+**, **Chrome**, **ffmpeg/ffprobe** en el PATH y **Python 3
con Pillow** (`pip install pillow`). Si Chrome no está en la ruta de siempre, variable `CHROME`.

Los videos terminados **no** están en el repo (pesan): se renderizan con
`bash scripts/render.sh` o se piden a Diseño.

## Para Claude · cómo trabajar acá

1. Ante cualquier pedido de video, pieza o pantalla de Pxsol: cargar las skills **`pxsol-diseno`**
   y **`pxsol-video-pantallas`**.
2. Leer `videos-pms-comercial/APRENDIZAJES.md` antes de proponer nada.
3. **No inventar interfaz.** Si la pantalla existe en `sistema-pxsol/pantallas/INVENTARIO.md`, se
   usa la real (capturándola con `scripts/cap.mjs`).
4. Revisar con stills y **medir** (`scripts/medir.py`) antes de entregar.
