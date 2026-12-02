# Export de ads y color — que se vean perfectos donde se suban

Aprendido el 27/10/2026 exportando VR REIMPACTO (90 MP4 + 210 PNG en tres países). Sirve para
**cualquier pieza que sale de Figma** hacia Meta, Google, Nexus o YouTube.

Las herramientas están en `sistema-pxsol/herramientas/`: `figma-mp4-a-709.sh`, `png-rgb-srgb.py`,
`verificar-lote.sh` y `figma-copiar-motion.js`.

---

## 1 · El color «lavado» en Meta: por qué pasa y cómo se evita

| Qué sale de Figma | El problema | Qué se hace siempre |
|---|---|---|
| **MP4** codificado en **BT.601, rango TV y sin etiqueta** | Meta, los navegadores y QuickTime lo leen como BT.709: el color se corre y los verdes y los rojos se lavan | Convertir a **BT.709** y **etiquetarlo** (primarios, transferencia y matriz) con `sistema-pxsol/herramientas/figma-mp4-a-709.sh` |
| **PNG** en **RGBA sin perfil de color** | Cada plataforma lo interpreta a su manera; la transparencia puede quedar sobre negro | Pasar a **RGB sobre blanco** y **con el perfil sRGB incrustado**: `sistema-pxsol/herramientas/png-rgb-srgb.py` |

La conversión del MP4: H.264 High, CRF 14, preset slow, 30 fps, `+faststart` y audio mudo (algunas
plataformas rechazan un MP4 sin pista de audio).

**Cómo se comprueba:** se compara un cuadro del MP4 convertido con el PNG de la misma placa.
Tienen que coincidir (PSNR ≈ 40 dB). Si después de esto Meta igual lo muestra lavado, lo está
comprimiendo Meta: el archivo ya es lo mejor que se le puede mandar.

---

## 2 · Carpetas y nombres: listos para subir sin preguntar

```
<carpeta del proyecto>/<CAMPAÑA>/ADS/<PAÍS>/<GRUPO>/<FORMATO · tamaño>/<nombre exacto del frame>.mp4|.png
```

- Por ejemplo: `ARGENTINA/BENEFICIOS/META STORY · 1080×1920/VRR2 BEN-SENA · meta story 1080×1920.mp4`.
- **El nombre del archivo es el nombre del frame de Figma**, que ya trae el tamaño. Nunca «/» en un
  nombre (Windows no lo acepta): «1 de 6».
- En la carpeta de un formato van juntos su MP4 y su PNG.
- Lo que sólo sirve para revisar (la vista de la tarjeta de ChatGPT, por ejemplo) va en una
  subcarpeta aparte: «vista de la tarjeta (sólo para revisar)».
- Las carpetas de entrega llevan la versión en el nombre (v1, v2): si no, quien publica no sabe cuál es cuál.

---

## 3 · Qué formato lleva video y cuál no

| Plataforma | Video (MP4) | Sólo imagen (PNG) |
|---|---|---|
| **Meta** | Feed 4:5 (1080×1350) · Story 9:16 (1080×1920) | — |
| **Google Performance Max / Demand Gen** | **16:9, 1:1 o 9:16**, de 10 a 60 s. Se sube por un canal de YouTube (Google está habilitando también la subida directa) | Los espacios de imagen: 1200×1200, 1200×628, 960×1200 |
| **ChatGPT Ads** | — | 1200×1200 sin texto, logo sin X roja (ver [`ADS.md`](ADS.md) §6) |

- El story 9:16 sirve tal cual como video vertical de PMax, y el 1:1 como video cuadrado.
- **El 1200×628 es 1,91:1, no 16:9.** Como video se vería con bandas. Para video horizontal hace
  falta una placa de 1920×1080.
- **No afirmar reglas de plataforma de memoria.** Las plataformas cambian: ante la duda se busca la
  ayuda oficial y se cita.

---

## 4 · Control de calidad antes de entregar (sobre TODO el lote)

### 4.0 · Antes de exportar: revisión manual contra la última versión (06/11)

Pasó varias veces que se ajustó algo en Figma o en el Drive y lo que llegó exportado era la versión
anterior (boletín Hoteleros de Chile: al ocultar los botones de un frame duplicado desapareció el
teléfono que se había puesto adentro).
1. Leer el nodo **en ese momento** (no una copia vieja ni un export anterior) y listar qué cambió
   desde la última versión propia: textos, elementos nuevos, ocultos.
2. Si se va a ocultar o borrar algo, revisar qué contiene y avisar qué se pierde.
3. Mostrar captura del frame final y esperar el OK antes de exportar o reemplazar entregables.
4. Antes de subir al Drive, mirar qué hay en la carpeta (dueño y fecha): si otra persona dejó algo,
   no se pisa; se pregunta.
5. Al entregar, decir de qué nodo y de qué hora sale el export.

### 4.1 · El MP4 exportado es IGUAL al motion de Figma (10/11: «nunca más tiene que pasar este descuido»)

- El video = la línea de tiempo de Figma, de 0 a D. Sólo se recorta el cuadro de más y se pasa a
  BT.709. **Nada de rotar ni reordenar el loop** (se habían rotado los MP4 para que el cuadro 0
  sirviera de portada y la entrada aparecía a mitad del video).
- La portada se resuelve en Figma (la placa 1 de un carrusel completa desde el cuadro 0) o subiendo
  la PNG como portada en Nexus. Nunca tocando el video.
- Si hace falta cambiar algo del video respecto de Figma, **se avisa antes**.
- El control lo hace quien exporta, no quien revisa: hoja de cuadros (0 · 0,4 · 1 · 4 s y final) de una placa por pieza,
  comparada con el timeline de Figma.
- Nunca borrar la carpeta de entrega con `rmtree` desde la raíz: si el shell está parado adentro,
  falla a medias y se lleva el LEEME. Se limpian los hijos.

### 4.2 · Lo que revisa el script

`sistema-pxsol/herramientas/verificar-lote.sh <carpeta>` revisa:

- **MP4:** etiquetas `bt709,bt709,bt709`, 30 fps, duración y **loop sin salto**, con SSIM entre el
  primer y el último cuadro ≥ 0,99.
- **PNG:** modo RGB, perfil sRGB y tamaño exacto contra el «W×H» del nombre.
- **Nombres rotos:** cuenta los archivos con «Â» o «Ã».

Además, a ojo:

- Una **hoja de contacto** con todas las piezas: nada cortado, ningún placeholder, ninguna guía
  de zona segura prendida.
- **Tiras de cuadros** de las piezas con motion nuevo, para ver que entra, vive y sale.

---

## 5 · Motion por script en Figma: del master a los demás formatos

Cuando el master (por ejemplo, el 4:5) ya tiene el motion aprobado y otro formato no tiene
ninguno, **se copia, no se rehace**. Snippet en `sistema-pxsol/herramientas/figma-copiar-motion.js`.

- **Leer:** `node.manualKeyframeTracks` devuelve un objeto por propiedad (`OPACITY`,
  `TRANSLATION_Y`, `SCALE_XY`…) con `baseValue` y `keyframes`.
- **Escribir:**
  `node.applyManualKeyframeTrack({type:'PROPERTY', name:'OPACITY'}, {baseValue, keyframes:[{easing, value, timelinePosition}]})`.
  Para los efectos: `{type:'INDEXED_ITEM', collection, index}`.
- **Borrar:** `node.removeManualKeyframeTrack({type:'PROPERTY', name})`.
- **Duración:** `frame.setTimelineDuration(frame.id, 12)`. Los frames nuevos nacen con 2 s; una
  pieza de 2 s con una sola pista es un resto y hay que limpiarla.
- **Antes del primer keyframe, Figma usa el `baseValue`**, no el valor del primer key: anclar
  cada pista con un key en t = 0 igual al primero, o el elemento aparece entero en el cuadro 0 y
  después «entra» (26/10).
- **La escala pivota en el centro.** Para que una barra crezca desde su borde:
  `SCALE_XY {x:0→1, y:1}` + `TRANSLATION_X −w/2 → 0` (26/10).
- Las pistas funcionan en **hijos anidados y dentro de auto layout** (filas `tr/…` de una
  pantalla real): la pantalla puede pintarse por filas (26/10). **No** se pueden animar subcapas
  de instancias ni hacer trim en elipses cerradas (20/11).
- **Tipeo con cursor** (27/10): el palito va siempre adelante de la última letra. Cada tapa se
  corre sólo hasta el ancho real de su renglón (medido con un clon del texto), con duración
  proporcional; el cursor copia esa TRANSLATION_X en LINEAR y salta de renglón con HOLD (X e Y).
  Escala = VECTOR {x,y}; opacidad y traslación = FLOAT; la easing de un key rige el tramo que
  llega a ese key.
- **Sombras cortadas:** un contenedor con «Clip content» corta la sombra de sus hijos. Todo
  contenedor cuyos hijos llevan sombra va con `clipsContent = false`; sólo clipean miniaturas y
  máscaras a propósito (27/10).

Cómo se copia:

1. Se indexan las capas por ruta (nombre + número de hermano).
2. Se copian las pistas.
3. Las traslaciones se escalan por la altura del formato y la opacidad por la opacidad propia de la capa.
4. Se reporta lo que no encontró su par. Si una capa está en otro grupo (el CTA dentro de
   «bloque texto», un ZOOM en la raíz), se busca con la ruta alternativa.
5. Se verifica con `export_video` y una tira de cuadros.

**Antes de animar, revisar las pistas heredadas.** El logo clonado de la presentación VR traía un
fade (aparecía a los 4 cuadros y el loop saltaba): se sacó con `removeManualKeyframeTrack` en las
16 placas de la promo VR (26/11).

**Motion compuesto fuera de Figma (VR Colombia, 10/11).** Cuando conviene animar en Python:
- La foto va de fondo quieto: un clon de la slide sin los elementos animados.
- Cada elemento animado va a un frame temporal 2×W con dos mitades, sobre blanco y sobre negro. Se
  baja con `download_assets` a 2x y el alfa se calcula como α = 1 − (W − N)/255, color = N/α.
  **Los frames sin relleno salen opacos sobre gris 194**: no sirven como capas.
- Las capas se componen con entrada «rise» (ease-out de 40 a 170 px) o «pop» (0,82 → 1 con leve
  rebote) y se codifican con ffmpeg (CRF 16 + `h264_metadata` BT.709). Después se borran los
  `_TMP` de Figma.

---

## 6 · Exportar rápido y sin errores

- **`export_video`:** de a 3 por vez (es el límite). El link dura alrededor de una hora: se baja y
  se convierte enseguida, en segundo plano.
- **PNG en tanda:**
  1. Se clonan todas las placas de una sección en un frame temporal en grilla (7800 px de ancho,
     con 18 px de margen alrededor de lo que tiene sombra).
  2. Se saca **un solo** `get_screenshot` a tamaño natural.
  3. Se recorta local con las coordenadas que devuelve el script.
  4. **Se borra el frame temporal.**

  Coincide con el export de a una (diferencia media de 0,1/255).
- Para PNG sueltos conviene `get_screenshot` (con `contentsOnly` y `maxDimension` = el lado mayor)
  antes que `download_assets`, que trae todos los SVG y las imágenes del nodo.
  - `download_assets` además **corta en 4096 px de alto**. Para un frame más alto (un mail
    completo), `get_screenshot` con `maxDimension` igual al alto del frame (27/11).
  - **PNG fijo de una pieza con tapas de motion** (tipeo): `get_screenshot` renderiza el diseño
    base y las tapas tapan el texto. Ocultarlas por ID, sacar la captura y volver a mostrarlas
    enseguida (27/10).
- **El MP4 de 10 s de Figma sale de 10,033 s:** recortar a 300 cuadros con
  `-frames:v 300 -c copy` (25/11).
- PDF A4 liviano (ebooks, casos): receta en `CASOS-DE-EXITO.md` §7 (1,6x, JPEG 4:4:4 q86).
- **Windows y los «·» y «×» de las rutas:** Python con `subprocess(text=True)` los rompe («Â·»).
  Hay que correrlo con `PYTHONUTF8=1`.
- **PDF fijo de una PPT con motion:** cada slide sale en su estado final. Receta:
  1. Cada slide se clona en un frame temporal y se le hace `rescale(2)`.
  2. Se saca `get_screenshot` con `maxDimension` 3840 y `contentsOnly`, y **se borran los clones**.
  3. Se arma el PDF con PyMuPDF: página de 1920×1080 pt, JPEG 4:4:4 (`subsampling=0`), bajando la
     calidad desde 92 hasta que entre el peso. Se guarda con `garbage=4`.
  4. Se verifica con un recorte ampliado de texto chico.

  Diez slides a q88 pesan unos 4,3 MB. Si pasa de 5 MB (22 slides en 4K dan unos 14,8 MB), se
  avisa y se ofrece una versión más liviana.
  - Receta aprobada el 16/10 (brochure Embajadores, «quedó perfecto»). Antes de armar, comparar
    cada 4K con los PNG aprobados por Diseño (diferencia de píxeles + hoja lado a lado): así aparece un
    elemento suelto fuera del frame, que el export de frame no incluye y hay que componer.
  - Si a 2x no entra (Ghilén, A4 de 11 hojas, 02/11: q82 = 5,7 MB), bajar a **1,6x con q86**
    (4,6 MB, nítido en el zoom).
  - **Nunca el PDF vectorial de Figma** para estos casos: con halos pesa 6 a 24 MB por hoja.
- **Slide con motion para un deck (Google Slides o PowerPoint) = GIF que se reproduce UNA vez**
  (15/10, All Hands: «hacelo en GIF… ya habíamos tenido esta conversación»). Nunca MP4
  embebido: al terminar queda en negro y en Slides ni se inserta sin Drive. El GIF sin loop se
  detiene en su último cuadro, que es la placa terminada, y se inserta como imagen:
  `ffmpeg … -vf "fps=20,scale=1920:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=sierra2_4a" -loop -1`.
  Verificar que el último cuadro sea la placa limpia. El MP4, sólo si lo piden.

---

## 7 · Lo aprendido entregando Black Friday Chile (24/11)

- **Se exporta sólo lo que se pidió.** Se frenó una tanda de 46 archivos del kit: «era sólo lo
  de Chile… no exportes más». Antes de exportar en tanda, confirmar qué piezas entran.
- **El «:» no vale en nombres de archivo de Windows.** Crea un archivo vacío, cortado en los dos
  puntos. En el nombre del archivo la proporción va con x: `4x5`, `9x16`, `1,91x1`. El frame de
  Figma puede seguir diciendo «4:5».
- **Subir a Drive con el conector:**
  - La ruta de `sha256:<hash>:<ruta>` tiene que ir con `/` y sin caracteres raros: los «·» la invalidan.
  - Se copia el archivo a un nombre ASCII temporal, y el nombre lindo va en `title`.
  - Si una subida se corta por ECONNRESET, buscar en la carpeta antes de reintentar, para no duplicar.
- **¿La pieza tiene la promo? Se revisa por nombre de capa, no sólo por texto.** K2 en 9:16 tenía
  la etiqueta «1er mes gratis» y no apareció al recortar los textos. Además, en JS el `\b` no
  funciona con palabras con tilde (`Descargá`): hay que partir el texto por no-letras.
- **Portada del feed:** si el motion arranca con el cuadro 0 casi vacío, la portada es la PNG y se
  sube aparte. El video no se rota.
- **El banner 1200×628 como video** sirve para Meta y LinkedIn en horizontal. Para los espacios de
  imagen de Google sigue yendo la PNG.
- **Playwright local:**
  - Si falta el navegador propio de Playwright, usar `chromium.launch(channel='chrome')`.
  - Antes de la captura de página completa, hay que scrollear: si no, las imágenes con
    `loading=lazy` salen en blanco.
