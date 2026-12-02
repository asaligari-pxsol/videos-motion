# Brochures de Pxsol · reglas y recetas (Q4 2026)

Vale para todo brochure de producto (PDF continuo de hojas 1920×1080, propuestas A4 y brochures digitales). Sale de las correcciones de Diseño al brochure de PxsolPay (19/10), de Marketing (02/11) y de los kits de las verticales (`KITS-Q4.md`).
Racimo tiene su propio sistema (`RACIMO.md` §3); Pxsol IA pisa el énfasis (`PXSOL-IA.md` §1).

---

## 1 · Contenido

- **De un brochure viejo se toma la información, nunca la estética.** Se cruza con la Ficha de Producto de Nexus y con lo que dice el líder. Lo dudoso (precios, estimaciones, cifras sin fuente) no se publica: se anota y se pregunta.
- **Brochure modular** cuando el producto cambia rápido (Channel, 15/10): canales, integraciones, planes, países y novedades en hojas o componentes separados, fáciles de reemplazar, con fecha de versión. En el Figma se marcan como «MÓDULO actualizable».
- Cuando se piden hojas nuevas para un brochure **existente**: se insertan al lado de su tema, se renumera todo y no se toca lo que ya estaba. Si ese brochure usa otra plantilla, las hojas nuevas siguen esa.
- Se trabaja sobre una **copia** (`… · v2 Q4`) y el original queda intacto.
- Pantallas siempre reales, rearmadas en vector, con datos de ejemplo. Nunca datos ni nombres de clientes reales (los nombres de hotel de casos aprobados, sí).
- **Planes:** de `nexus_get_planes_por_producto`, no de pantallas viejas del Navegador.

## 2 · Tipografía (19/10)

- Siempre Work Sans y los tokens del sistema.
- **H1 en Light o Regular, mucho más grande que el 60 de antes:** 96 a 112 px en las hojas, 176 en la portada. Tracking −2 %, interlineado ~100 %. No es Thin: es Light. Nunca Bold.
- **2 líneas largas mejor que 3 cortas** (ajuste de Diseño en Pay).
- **Énfasis:** itálica o **remarcado** (rectángulo `#FCE2E3` detrás de las palabras del beneficio, como en los ads). Como mucho uno por título y **variando el recurso** a lo largo del brochure. (En Pxsol IA, el énfasis va en SemiBold: `PXSOL-IA.md`.)
- **Cuerpo** en Light de 28 a 40 px, en `#2B2B33` o `#1A1A1A`. Nunca el gris `#55555C`.
- Títulos homogéneos en todo el brochure (Agentes IA, 02/11: portada Light 134, títulos de hoja Light 98, hojas con mockup al costado Light 60).

## 3 · Listas, íconos y logos

- **Nada de «›» ni de números** (01/02 es «muy IA»).
- **Listas sueltas:** ícono Lucide con significado en un medallón con degradé y sombras en capas, o texto agrupado por proximidad.
- **Listas dentro de tarjetas** (aprobado en la hoja 07 de Pay): Lucide de 28 px, trazo 1,5, rojo, **sin medallón**, alineado a la primera línea, texto a 46 px.
- Sin hairlines decorativas.
- **Proveedores juntos** (tablas, tarjetas por país): **sólo isotipos**, se ve más homogéneo.
- **Países:** círculo de 40 px con los colores de la bandera junto al nombre.
- **Siempre logos, nunca nombres de canales escritos** (Channel, 15/10).

## 4 · Composición

- **Una idea focal por hoja**, alineación a la retícula (margen 120), proximidad para agrupar, cada elemento con su porqué (Gestalt).
- **Variar la composición entre hojas** (POS 19/10): no siempre texto a la izquierda + mockup a la derecha. Alternar:
  - espejo (mockup a la izquierda a sangre, texto a la derecha);
  - centrada (título centrado, ítems en fila, pantalla a sangre abajo);
  - texto arriba con ítems al costado y pantalla ancha abajo;
  - hoja de objeto (el recorte protagonista).
- **Portadas: el mockup es protagonista.** Notebook grande a sangre, celular adelante y un objeto por novedad. Una portada sólo con texto y una tarjeta chica «no alcanza».
- Mockups de Mokker **grandes y a sangre**. El patrón que funcionó en Channel: notebook grande sangrando a un lado + sombra de piso + un recorte nítido de la UI flotando adelante.
- **Más mockup, pantalla y recorte de UI que fotos generadas** (Channel, 15/10: diseño premium, de marca cara, fino).

## 5 · Sin difuminados (02/11)

Los difuminados **se rompen cuando el material pasa por Comercial** (exports y conversiones).
- Fondos: color sólido del token, **sin halos con LAYER_BLUR**.
- Tarjetas: sólidas (blanco → `#F1F1F5` opaco), **sin BACKGROUND_BLUR** (nada de glass).
- Fotos: **a sangre** contra uno o más bordes de la hoja, con un solo canto recto y limpio. Nada de «Fundido L/T/B».
- Para integrar el canto: chips o medallones sólidos con sombra que **muerden** el borde de la foto.
- En landings y piezas sociales los halos siguen permitidos; la regla es para lo que se exporta como brochure.

## 6 · Recortes simbólicos

- **Se generan en Diseño**: estéticos, de marca cara, no anticuados, simbólicos e integrados al diseño. **Un objeto por pieza, sin acompañantes.** No sumar objetos por iniciativa propia.
- Aprobados: tarjetero de cuero coñac con tarjeta black VISA (Pay) · porta-cuenta de cuero con el ticket «CARGO A LA HABITACIÓN 402», sin pluma (POS) · taza de café (RMS) · valija de cuero (Huésped+).
- Rechazados: llave (anticuada) · tarjeta-llave blanca con línea roja («re fea») · notas adhesivas · campanilla.
- Receta: Figma `generate_image` sobre fondo claro liso → `rembg` (isnet-general-use) → ×2 Lanczos → `upload_assets`, con sombra de piso. **Nunca rembg sobre capturas de UI** (ver `APRENDIZAJES-KIT-VERTICALES.md`).
- Tarjetas de crédito generadas: chip, contactless y datos ficticios coherentes con las pantallas del kit. En el prompt, cada texto «una sola vez, horizontal, en dirección de lectura». Revisar con zoom.

## 7 · Exportar el PDF

- **No se exporta hasta que Diseño lo pida.** Todo pasa revisión en Figma.
- El PDF directo de Figma pesa demasiado (Channel: 206 MB). Se arma con PyMuPDF a partir de JPEG (receta en `EXPORT-ADS-Y-COLOR.md`, «PDF fijo»). Meta: **menos de 5 MB**.
- Escalas y calidades que entraron:

| Brochure | Hojas | Escala y calidad | Peso |
|---|---|---|---|
| Motor | 19 | 1,4x q80 | 4,87 MB |
| PxsolPay | 12 | 2x q86 | 4,83 MB |
| Agentes IA | 24 | 1,33x q80 | 4,99 MB |
| PMS | 25 | 1,33x q76 | 4,98 MB |
| Propuesta Ads (A4) | 24 | 1,4x q84 | 4,9 MB |

- Se exporta con un frame temporal de clones con `rescale(2)` y después se borra por ID.
- **Exportar desde la sección vigente**, no desde copias viejas sueltas en la página (error del Motor, 04/11: se exportaron las hojas viejas `2340:*`).
- **PDF continuo de una sola página larga** (FITPAR, 14/10): render de cada hoja a 1,4x con PyMuPDF → JPEG q85 4:4:4 → `insert_image`. El camino vectorial pesó 52 MB y rompió los degradés.
- Con `python -I` no se lee `PYTHONUTF8`: usar `-X utf8`.

## 8 · Editar un PDF sin Figma (Ecosistema para Comercial, 14/10)

- PyMuPDF: redact con `fill=False` + `PDF_REDACT_IMAGE_NONE` saca el texto sin tocar los fondos. Work Sans instalada en la PC para reescribir con la misma letra.
- Si el cambio tiene que quedar, se pasa después al Figma.
- **Clientes por país (criterio de Marketing):** para Colombia, clientes colombianos con web. Sólo clientes **activos en Nexus** (`nexus_search_companies`) cuya web cargue y use Pxsol.

## 9 · Brochures que existen (dónde viven)

| Brochure | Figma | Nota |
|---|---|---|
| Channel Manager 2026 | PRODUCTOS `2390:367` | 13 hojas, modular |
| Motor 2026 | PRODUCTOS `1475:80` | 19 hojas |
| PxsolPay 2026 | PRODUCTOS `2486:372` | 12 hojas |
| POS 2026 | PRODUCTOS `2549:19` | 11 hojas |
| RMS 2026 (estética nueva) | PRODUCTOS `2575:4` | 12 hojas |
| Huésped+ | PRODUCTOS `1883:976` | 21 hojas; portada con Radisson, retenido |
| Agentes IA 2026 | PRODUCTOS `1308:2` | 24 hojas |
| CRM · Email Marketing 2026 | PRODUCTOS `2137:40` | 17 hojas |
| PMS 2026 · v2 Q4 | PRODUCTOS `2880:340` | 25 hojas |
| Propuesta comercial Ads (A4) | PRODUCTOS `2340:4869` | + hoja única para vendedores `2843:239` |
| Ecosistema Pxsol (presupuesto comercial) | PRODUCTOS «PRESUPUESTO COMERCIAL 2026 (Argentina)» | PDF de Marketing en la carpeta de Drive del proyecto; faltan RMS, Huésped+, Studio y MyLinks |
| Vertical FITPAR | Q3 `tDpiGjeC4ZvvFEGojZAq8Z`, frame `8607:1915` | con la hoja 06 Agentes IA `9049:1952` |
| Racimo · Channel Manager | Racimo `Wg0F3Vgqsq4tsyW60U0aSL`, sección `2166:1937` | retícula del manual |
