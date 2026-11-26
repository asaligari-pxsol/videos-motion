---
name: ppt-figma-a-google-slides
description: REGLA DE ORO y workflow para toda PPT de Pxsol (webinar, presentación, deck para líderes o clientes) en Google Slides. Se arma EDITABLE y NÍTIDA hoja por hoja (texto y formas nativas, recortes PNG a 2x, nunca la hoja de Figma pegada como imagen); sólo lo animado va en GIF, cargado a mano, que corre UNA vez y deja la placa fija para charlar. Antes de diseñar, se aprueban la propuesta del webinar y las preguntas. Usar SIEMPRE que pidan una PPT, una presentación, un deck, «pasarla a Google Slides» o «con motion».
---

# PPT en Google Slides: editable, nítida y con la placa fija

**Corrección del 17/11/2026, que reemplaza la receta del 16/11** (fondo JPG + GIFs con todo el
contenido). Esa versión se veía pixelada y nadie podía editarla. Ya habíamos tenido correcciones por lo mismo
(una presentación anterior): **que no vuelva a pasar.**

## Reglas de oro

1. **Nítido, siempre.** Si algo se ve blando, serruchado o pixelado en pantalla completa, no se entrega.
2. **Editable.** Títulos, textos, números, tarjetas, pastillas y barras son **elementos nativos de Slides**
   (texto en Work Sans; formas con su sombra). El invitado tiene que poder sumar datos o cambiar una palabra.
3. **Nunca se pega la hoja de Figma como imagen**, ni un GIF con texto adentro. Los GIF tienen 256 colores y
   Slides recomprime: se pixelan.
4. **Fotos, recortes, celulares y logos:** PNG sueltos a 2x, sin fondo. **Fondo:** JPG a 3840 px sólo con el
   degradé y los halos, sin texto.
5. **Sólo lo que es animación va en GIF, cargado a mano** en su lugar. Corre **una sola vez** y **la placa
   queda fija** para que quien presenta pueda charlar. Sin loops. Ver la sección 5.
6. **Primero el contenido.** Antes de diseñar, Marketing aprueba la **propuesta del webinar y las preguntas** (un doc
   en la carpeta del webinar). La PPT tiene sólo las hojas que acompañan esa conversación.
7. **Control antes de entregar:** miniatura de cada hoja a 2000 px (`read_slide_page_thumbnail`, WIDTH2000_PX) y
   zoom a texto, bordes, fotos y degradés. Probar cada GIF en modo presentación.

Figma sirve para **diseñar** y para **producir los recortes**. Nunca se exporta la hoja entera.

## 1. Diseñar en Figma

- Sección «PPT · <nombre> — N hojas 1920x1080»; cada hoja es un frame de 1920×1080 llamado `NN — TÍTULO`.
- **Nombres de capa** (los usa el export):
  - `FONDO`, `BLOB`, `HALO` → van al fondo JPG.
  - `CARD —`, `Pill /`, `PASO —`, `PANEL —`, `BARRA —`, `CONTENT —` → formas nativas en Slides; sus textos,
    texto nativo; sus fotos e íconos (`foto /`, `LOGO —`, `ÍCONO —`, `FLECHA`), PNG sueltos.
  - `OBJETO —`, `CELULAR —`, `NOTEBOOK —`, `NAVEGADOR —`, `FOTO —`, `POLAROID —`, `SOMBRA —`, `BANDERA —`,
    `logos` → PNG a 2x con su sombra.
  - Texto suelto → texto nativo.
- Cada hoja con apoyo visual; nunca se repite una imagen; mockups legibles; datos con fuente; números de
  clientes marcados «A CONFIRMAR».

## 2. Exportar desde Figma

1. `use_figma` con `scripts/figma_export_editable.js` (poner el `SECTION_ID`). Crea la página temporal
   «EXPORT SLIDES (temporal, borrar)», escala los clones x2 y devuelve por hoja: `texts`, `shapes`, `images`
   (ids de los WRAP con su x/y) y el id del fondo `bg`. Si la respuesta es larga, correr por tandas con `WANT`.
2. Fondos: los fondos suelen repetirse (3 distintos en Uruguay). `get_screenshot` del `BG` con
   `maxDimension: 3840`, `contentsOnly: true` → `img/bgNN.png`, y pasarlo a JPG calidad 95 sin submuestreo.
3. Recortes: `get_screenshot` de cada WRAP y de cada `inner` (`maxDimension: 4096`) → `img/<id>.png`. Las URL
   vencen enseguida: bajar con `curl` en la misma tanda. Lo repetido (logo del pie, checks, flechas) una sola vez.
4. Al terminar, borrar la página temporal de Figma (con OK de Marketing).

## 3. Armar el .pptx editable

- Escribir `spec.py` en la carpeta del proyecto con el formato de `scripts/spec_ejemplo_uruguay.py`: por hoja,
  `bg`, `t` (textos), `cards`, `bars`, `panel`, `pills`, `imgs` (id, x, y; el tamaño sale del PNG / 2) y `dark`.
  Bajar también `WorkSans.ttf` (google/fonts, `ofl/worksans`) a la carpeta: mide el ancho de las pastillas.
- Correr desde la carpeta del proyecto:
  `python <skill>/scripts/build_editable.py 01,02,03 partes/parte01.pptx`
- Calibrado y probado (17/11):
  - 1920 px = 12.192.000 EMU (6350 EMU por px); tamaño de letra en pt = px × 0,5.
  - **En Slides el interlineado 100 % = 1,2 × el tamaño de letra.** Por eso `line_spacing = alto_de_línea_Figma /
    (tamaño × 1,2)`. El interlineado exacto en pt NO se respeta (Slides lo pasa a porcentaje y queda abierto).
  - Márgenes internos de las cajas en 0; color con opacidad mezclado contra el fondo (Slides no respeta la
    transparencia del texto).
  - Las fuentes llegan bien: «Work Sans Light» → Work Sans 300; «Work Sans» → 400; cursiva aparte.
  - El texto de las pastillas se sube 5 px para que quede centrado.
- Partir en partes de menos de 6,9 MB (unas 3 a 5 hojas cada una).

## 4. Pasar a Google Slides (mismo link)

1. Subir cada parte con Drive `create_file` (`contentMimeType` pptx, `base64Content` = `sha256:<hash>:<ruta>`).
   Nombre: `TEMP final parte NN · <proyecto>`.
2. Revisar una muestra de cada parte (`read_presentation` con fuentes; miniaturas a 2000 px con zoom).
3. En Chrome, en la presentación principal: seleccionar la última hoja (clic en las miniaturas + `End`) →
   Archivo → Importar diapositivas → limpiar la búsqueda con la X → buscar `TEMP final parte NN` → doble clic →
   «Seleccionar todo» (buscarlo con `find`: cambia de lugar) → «Importar diapositivas». Repetir en orden.
4. Verificar con `read_presentation` (las notas de cada hoja dicen `NN · título`) y borrar las hojas viejas con
   `deleteObject`: quedan en el historial de versiones.
5. Mandar las partes TEMP a la papelera **con el OK de Marketing**. Nunca compartir la presentación.

## 5. Motion

- Sólo lo que de verdad se mueve (una pantalla de producto que avanza, un recorte que entra) va como GIF.
- El GIF nunca lleva texto. Se exporta a 2x, **opaco sobre el mismo recorte de fondo** que tiene detrás (así no
  hay bordes serruchados por la transparencia de 1 bit), corre **una vez** (`loop=1`) y su último cuadro es
  idéntico a la versión fija.
- Se carga a mano en su lugar, encima del PNG fijo o reemplazándolo, y se prueba en modo presentación.
- Si un GIF no queda nítido, se deja el PNG fijo y se avisa: **nítido le gana a animado.**
- Los scripts de la receta vieja (`scripts/legacy-NO-USAR/`) sirven sólo para fabricar el GIF de UN objeto,
  nunca la hoja.

## 6. Cuando cambia algo

Se cambia en Figma y en Slides (misma presentación, mismo link). Si es sólo texto, se edita directo en Slides; si
cambia un recorte, se exporta ese PNG y se reemplaza la imagen.

Ejemplo completo: webinar Uruguay 2027 (`Downloads\WEBINAR URUGUAY 2027\SLIDES EDITABLE`).
