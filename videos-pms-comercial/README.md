# PMS Pxsol · 5 videos comerciales

Videos para que Comercial comparta con hoteleros: General del PMS, Plano de ocupación, Caja
diaria, Inventario y productos adicionales, y Facturación. Cada uno en **16:9 (1920×1080)** y
**1:1 (1080×1080)**, 30 fps, **sin audio** (voz y música: Edición).

- **Pantallas:** capturas del PMS real (`11 Navegador PMS.dc.html` del repo de diseño) tomadas
  manejándolo con clics: `node scripts/cap.mjs <escenario>` (servir `../sistema-pxsol/pantallas` en :8766).
- **Guiones:** `src/videos.ts`. Motor de cámara, cursor, subtítulos y placas: `src/motor.tsx`.
- **Piezas complementarias:** `src/piezas.tsx` (medios de pago, cobro, productos, comprobante, logos).
- **Locución con tiempos:** `docs/LOCUCION.md` y `out/PXSOL PMS <Video>.srt`.
- **Nombres de entrega:** `out/PXSOL PMS <Video>-16x9.mp4` y `-1x1.mp4` (los genera así `render.sh`).
- **Render:** `bash scripts/render.sh` — por tramos con checkpoint, resumible.
- **Revisión:** `node scripts/stills.mjs <compId> pasos` saca un still por paso.

Sistema de diseño: `../sistema-pxsol/`. Receta completa: **`APRENDIZAJES.md`**.
Puesta en marcha: `npm install` en esta carpeta.

## ⚠️ Pantallas recreadas

**Web Check-in** y **Ajustes automáticos de reservas** no existen en el `.dc`: se recrearon a
pedido (23/09/2026) dentro del cromo real del PMS (`scripts/recreadas/pantallas.mjs`).
Columnas, estados y reglas son **supuestos**: confirmarlos con producto. Aparecen sólo en el
video General.

**Videos de producto (30/09/2026):** CRM + 7 cortos en `src/productos/`, escenarios en
`scripts/escenarios/`, pantallas recreadas desde Jams en `scripts/recreadas/`. Receta en la
sección 8 de `APRENDIZAJES.md`; qué es real y qué es recreado, en `docs/ENTREGA-PRODUCTOS.md`.
