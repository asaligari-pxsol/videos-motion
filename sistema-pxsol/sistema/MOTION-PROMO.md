# Motion de placas promo y stories: receta aprobada (24/11/2026)

Devolución sobre las placas de Black Friday Chile: «me encantó el motion, muy bueno». Y sobre
las dos stories del kit: «me encantaron». Motor: `sistema-pxsol/herramientas/figma-motion-promo-etiqueta.js`
(clasifica capas por nombre). Se suma a lo de `tokens.md` §4.

## La idea: los objetos de la promo SON el movimiento

| Objeto | Movimiento | Qué cuenta |
|---|---|---|
| Recortes (mostrador, persona, valija) | Suben desde abajo, en ese orden | La escena se arma |
| Etiqueta del kit | Baja colgada de su hilo con rebote suave; sus textos se escriben al apoyar | La oferta llega |
| «GRATIS» | Se estampa: escala 1,4 → 1 con back | El sello del beneficio |
| Notificaciones | Caen de a una como un push | La reserva que entra |
| CTA | Último en entrar; se presiona a los 4,6 s | La acción |
| Titular en renglones (stories) | Cada renglón trae su pieza: «Tarifas.» → notebook, «Anuncios.» → celular, «Posteos.» → posteo | Palabra = objeto |

## Tiempos (10 s)

- **Entrada en orden de lectura, todo leído antes de 2,3 s.** Curvas:
  - expo-out (0.16,1,0.3,1) para las entradas;
  - back (0.34,1.45,0.64,1) en pops, caídas y sello;
  - back suave (0.34,1.25,0.64,1) en la etiqueta.
- **Vida, un efecto por vez:**
  - En las placas: tirón del hilo (3,0), CTA (4,6), latido de la urgencia (5,6) y latido de «GRATIS» (6,6).
  - En las stories: la pieza del medio se levanta (6,4) o las etiquetas hacen ping en cadena (6,2 · 6,75 · 7,3).
- **Salida en orden inverso** desde D − 1,05, con 0,035 s entre elementos. Así el loop cierra sin
  salto (SSIM entre el primer y el último cuadro ≥ 0,996).
- **No se mueven:** wash, fondo, logo ni guías.

## Detalles técnicos

- **Texto por máscara:** se envuelve en un frame «MÁSCARA ·» con clip y sube desde abajo. El motor
  saltea los frames que ya tienen máscaras, para no correrlo dos veces.
- **Titular renglón por renglón sin romper estilos:**
  1. Se clona el texto una vez por renglón.
  2. A cada clon se le borran los otros renglones con `deleteCharacters`, así se conservan los puntos rojos.
  3. Los clones se apilan con el alto de línea.
  4. Recién ahí se borra el original.
- **Entrega:**
  - El MP4 de Figma se pasa a BT.709 etiquetado, al tamaño de destino y con `-t 10` (ver
    `EXPORT-ADS-Y-COLOR.md`).
  - Se revisa una hoja de cuadros (0,6 · 1,2 · 2,5 · 9,6 s) y el SSIM del loop.

## Stories para compartir un recurso (kit, ebook)

- **Se diseñan como story, no se recorta la pauta.**
  - El botón dice «Kit gratis en el link».
  - Al lado va una capa **GUÍA** apagada con el lugar del sticker, sin tapar ninguna imagen.
  - Nunca va la URL en la gráfica.
- **Si la campaña tiene una promo que no aplica a esa pieza:**
  - Se cambia el texto de la etiqueta («1er MES» → «KIT»).
  - Se revisa por nombre de capa que no quede nada de la promo.


## Promo VR v6 (27/11/2026): franjas que corren + motor por objeto

- **Franjas ticker** (`sistema-pxsol/herramientas/figma-motion-cinta-ticker.js`): el texto de la `CINTA · urgencia`
  avanza exactamente un período de la frase en 10 s, con easing lineal, y el loop no tiene salto. La
  franja de arriba va hacia la izquierda y la de abajo hacia la derecha. El pedido fue:
  «que se mueva lateralmente, continuamente».
- **Motor v6** (`sistema-pxsol/herramientas/figma-motion-promo-vr-v6.js`), que trabaja por objeto:
  - los edificios y el portero suben;
  - el TICKET se imprime desde una ranura y el $0 se estampa;
  - el VOUCHER llega desde el borde;
  - la LIBRETA cae y su 31 se estampa;
  - los días del CALENDARIO caen de a uno y el 31 se estampa último;
  - el 31 gigante se estampa;
  - el SELLO se estampa;
  - el mockup sube y, si es vectorial, su pantalla trabaja (aparecen las reservas o las filas).
- **Vida:** una sola urgencia late a los 5,6 s, con esta prioridad: sello > 31 > libreta >
  calendario > pastilla. Un solo GRATIS (o $0) late a los 6,6 s.
- **Duración:** fijar SIEMPRE `setTimelineDuration(10)`, porque si no el MP4 sale de 2 s.
- **Controlado:** el loop (diferencia media entre el primer y el último cuadro ≈ 0,13) y la hoja de
  cuadros.

- **Stories 9:16 derivadas de la feed, con el motion incluido:**
  - Se clona la feed y se usa `resizeWithoutConstraints(1080,1920)`. **Nunca `resize`**: las
    restricciones estiran el logo y mueven los textos.
  - El bloque de contenido baja **entero**, +215 px. Si se mueve por zonas, se abren huecos entre
    GRATIS y la bajada.
  - Los mockups, edificios y portero se escalan ×1,12 y quedan anclados abajo (+570). Después se
    suben los celulares para que la pantalla no caiga bajo la barra de respuesta.
  - La franja de abajo va a y = 1856.
  - El motion se hereda, porque es relativo. Igual hay que volver a fijar `setTimelineDuration(10)`.

## Promo VR v7 «Lanzamiento» (30/11/2026): cambiar textos sin romper el motion

Aprobada por Marketing y Paid Media («le re gustaron»). Sección `3922:16026` de GRÁFICAS DE PRODUCTOS.

- **Cambiar la copy sobre un motion ya armado** (sin volver a correr el motor):
  - `characters` se cambia sobre el mismo nodo: las pistas quedan.
  - **Máscaras de texto («MÁSCARA ·»):** si el texto creció, hay que redimensionar el frame a
    `texto + 2·pad` (pad = 14) **y** subir el recorrido de entrada/salida: el valor oculto de
    `TRANSLATION_Y` pasa a `alto de la máscara + 4`. Si no, el texto se asoma en el cuadro 0.
  - Un texto que reemplaza a otro **hereda su tiempo**. Se corrige el orden de lectura moviendo
    los keyframes (ej.: «BONIFICADO» entra a 0,42 s, justo después de que se estampa «100%» a 0,35).
  - Un elemento que se oculta (calendario, 31 gigante) deja de latir: se revisa que la vida
    (5,6 / 6,6 s) siga teniendo UN protagonista.
- **Marquesinas:** el texto nuevo se arma como `(frase + '   ●   ') × n` y se vuelve a correr
  `sistema-pxsol/herramientas/figma-motion-cinta-ticker.js`, que mide el período exacto (850 px para «PROMO
  LANZAMIENTO · PRIMER MES 100% BONIFICADO») y deja el loop sin salto. Acepta franjas
  `CINTA · urgencia` y `CINTA · promo`.
- **Objetos que caen (libreta):** el recorrido no puede cruzar el titular. Se limita la caída al
  hueco real entre el bloque de la oferta y el objeto (en CO 1, 40 px) con fundido de opacidad,
  en vez de caer desde −1191.
- **Ticket que se imprime:** si se achica el ticket, se ajusta la imagen **y** su «forma (máscara)»
  del brillo al mismo alto; la ranura sigue funcionando.
- **QC obligatorio:** tira de 10 cuadros por pieza (0 · 15 · 30 · 48 · 69 · 150 · 200 · 275 · 285 ·
  299) apiladas en una hoja por formato (`ffmpeg select + tile + vstack`). Se mira: cuadro 0 y 299
  vacíos (loop), todo leído a 2,3 s, nada pasa por encima de la oferta al entrar o salir.

## Motion de orgánicos: UX/UI, nunca la foto (26/10/2026)

El criterio, sobre los orgánicos de VR: «no me gusta que "latan" las fotos de fondo… me gusta que animes
los botones, los textos, los elementos del diseño, bien UX UI».
- **Las fotos no se tocan:** nada de dolly, zoom, latido ni desplazamiento, menos si son fondo.
  Sólo si Diseño lo pide o hay una razón conceptual muy fuerte.
- **Halos y velos tampoco respiran:** un fondo que pulsa se lee como «latido».
- **Se animan los elementos de diseño como se comportan en una interfaz:** calendarios y grillas
  que se «pintan» celda por celda (el producto trabajando), reservas o barras que crecen desde su
  borde, chips escalonados, el botón que se presiona (baja y rebota apenas), textos por línea en
  orden de lectura, la flecha de deslizar que empuja, listas que se tildan.
- **Placa completa desde el cuadro 0: SÓLO el slide 1 de los carruseles** (27/10: «para que en el
  feed no quede el cuadro vacío de lejos»); ahí sólo se mueve UI. Posts sueltos, stories y
  LinkedIn SÍ se arman con entrada escalonada y después vida; si no, el motion queda «demasiado
  simple» (27/10). Portadas de destacadas: PNG, sin motion.
- Por qué: el movimiento en la foto no cuenta nada; el de interfaz muestra el producto
  funcionando, que es el beneficio. Antes de animar, preguntarse qué elemento de UI puede contar la
  acción (vale también para ads).

## Motion v2 «super senior» en Figma (10/11/2026)

El pedido: «elevá el motion… figma motion pero super senior». Aplicado a 27 frames de RRSS noviembre
de Agencias (`3609:2`) y el 12/11 a 21 piezas de VR noviembre (sección `3671:14868`) con
`sistema-pxsol/herramientas/figma-motion-senior-vr.js`. Todo con `manualKeyframeTracks`; la easing va en el
keyframe de LLEGADA; ancla en t = 0.
- **Curvas:** entrada expo-out (0.16,1,0.3,1), salida ease-in (0.7,0,0.84,0), barridos in-out
  (0.65,0,0.35,1), pop y caída con back (0.34,1.45,0.64,1).
- **Textos:** se envuelven en un frame «MÁSCARA · …» con clip y suben desde abajo (alto + 40 → 0)
  en 0,85 s; salen hacia arriba.
- **Resalte:** el fill pasa a un hijo absoluto «BLOQUE resalte» que se barre de izquierda a
  derecha (−W → 0, 0,6 s); el texto sube 0,28 s después; sale barriéndose a la derecha.
- **Tarjetas:** suben 72 px con fade. Cascadas (mail, ventanas, mensajes) entran desde la
  derecha, 170 px.
- **Medallones, logos, chips y pin:** pop 0,45 → 1 con back, después del contenido.
- **Recortes:** caen desde −110 px con back; la sombra de piso crece de 0,35 a 1 al apoyar.
- **CTA:** al final; se presiona a 4,6 s y vuelve con back.
- **Timing:** orden de lectura, el último arranca ≤ 1,65 s (todo leído antes de 2,5 s). Salida
  inversa desde D − 1,05 con 0,035 s entre elementos: el loop cierra sin salto.
- **Vida, un efecto por vez:** shimmer del resalte a 3,0 s (y 6,6 s en las de 10 s o más),
  flecha que empuja a 4,2 y 5,9.
- **Sin keyframes:** HALO, GUÍA, FOTO, VELO, PANTALLA, MOCKUP, iPhone, RUTA, PANEL y los recortes
  a caballo entre placas.
- **Duraciones:** carrusel 8 s, story y placa 10 s, motion 12 s.
- **VR (12/11):** las pantallas reales suben y adentro sus filas (`tr/`, `card/`, `f/`) se arman
  en secuencia, 0,07 s entre una y otra.
- **Errores corregidos:** `baseValue` tiene que ser el valor VISIBLE (el estático y el PNG
  muestran el `baseValue`); no correr el motor dos veces sobre el mismo frame (lee la opacidad 0
  que dejó la primera: **clonar de los originales**); en REIMPACTO hay que abrir el «bloque texto».
- Verificar con `export_video` y hoja de cuadros: el cuadro 0 vacío salvo los fijos, entrada
  terminada antes de 1 s en placas simples.

## Entrega a Drive (reemplazar sin dejar versiones viejas)

1. Export 4K desde Figma (`export_video`, SCALE 2, 30 fps, high; de a 3) → `_raw/`.
2. BT.709 etiquetado, 300 cuadros, **sin audio** (`-an`), CRF 14 → carpeta por país.
3. **Límite de subida ≤ 10 MB por archivo** (Chrome) y ~7 MB (conector de Drive). Lo que pase de
   9,8 MB se recodifica en dos pasadas a 7 Mbps (queda en 7-9,5 MB, sin diferencia visible en
   gráfica plana; Meta recomprime igual). Se verifica después: `bt709`, 300 cuadros.
4. **Subida por Chrome:** en la pestaña de la carpeta se parchea `HTMLInputElement.prototype.click`
   para que el input de archivo de Drive no abra el diálogo nativo y quede en el DOM con un
   `aria-label`; se hace clic real en **Nuevo → Subir archivo**, se busca ese input y se le pasa el
   archivo con `file_upload`. Un archivo por vez; el parche se vuelve a aplicar después de navegar.
5. **Las viejas a la papelera** desde la interfaz de Drive (seleccionar la primera, Mayús+clic en
   la última, verificar con captura que sólo estén las viejas, papelera, confirmar). El conector no
   puede hacerlo con archivos subidos a mano (`canTrash: false`).
6. Verificación final con el conector: búsqueda en la carpeta con `trashed = false` → sólo deben
   quedar las nuevas.

**Si el link ya se mandó, no se reemplaza: se sube una versión nueva del mismo archivo**
(`REGLAS-DE-ORO.md` §1.13; kit CRM, 17/11).
- **«Subir nueva versión» por Chrome (mantiene el link):** inyectar `<input type=file id=pxinj>`
  + `file_upload`; parchear `HTMLInputElement.prototype.click` para que, cuando Drive llame a su
  input, le copie los files (DataTransfer) y dispare `change`; después, clic real en «Subir nueva
  versión». Verificar con `get_file_metadata` (mismo id, tamaño nuevo).
- **Archivos de más de 10 MB:** el conector y `file_upload` topan en 10 MB. Se parte con
  `split -b 9000000`, se suben los trozos a un `<input type=file>` creado en la página de Drive,
  se unen con `new File([...])`, se verifica SHA-256 y se suelta con un DragEvent sobre
  `document.elementFromPoint`. Quedan a nombre de la cuenta abierta en Chrome (26/11).

## ⭐ Recurso aprobado: luz y sombra sobre la foto (03/12/2026)

Devolución: «me encantó este tipo de motion de luz y sombra… guardemos ese recurso para los motions que lo ameriten». Piezas de referencia: `piezas/jingle-bells-2027/`.

**Qué es.** La foto arranca apagada y sus luces se encienden de verdad, una por una, con un parpadeo de lámpara. La foto **no se mueve**: es la única excepción aprobada a «la foto no se toca». Sólo se prende su luz.

**Cuándo lo amerita.** Cuando la luz cuenta el mensaje:
- La casa llena: ventanas que se prenden y dibujan un número.
- La bienvenida: una guirnalda en la puerta, un cartel, un farol.
- La temporada que arranca, la noche del evento.

Se reserva para piezas emocionales (fiestas, aniversarios, temporada). En piezas de producto se anima la interfaz.

**Cómo se arma.** Herramientas en `sistema-pxsol/herramientas/`:
1. **Foto apagada y encendida.**
   - Fachadas: `luz-ventanas-grilla.py`. Rehace la fachada con todas las ventanas sobre una grilla regular, porque las fotos de IA no la tienen. Devuelve versión apagada, encendida, `tramos.json` y una hoja de control.
   - Luces chicas (guirnaldas, focos, velas): `luz-foto-apagar.py`. Las borra con inpaint y baja el halo; la original queda como versión encendida.
2. **Subir las dos versiones** a Figma, en un frame de assets que no se exporta.
3. **En el frame:** la foto con la versión apagada y, encima, `figma-motion-luz.js`. El script arma un tramo por ventana o pedazo de guirnalda, con la foto encendida en `CROP` y `imageTransform`. Nunca `FILL`: recorta y corre la imagen.
4. **Tiempos (story de 10 s, 30 fps):**
   - Grupo protagonista desde 1,15 s.
   - El resto al azar desde 3,9 s, o en cadena a 0,055 s si es un recorrido.
   - Parpadeo: 0 → 0,7 → 0,25 → 1 (expo 0.16,1,0.3,1).
   - Vida suave a mitad de la pieza.
   - Apagado en orden inverso desde 8,2 s, así el loop arranca y termina a oscuras.
   - El `baseValue` es 1, para que el PNG muestre todo encendido.
5. **Textos** por máscara, línea por línea. Salen en orden inverso.

**Controles antes de entregar:**
- Grilla pareja (mirar la hoja de control).
- La columna o la luz cortada en el borde del encuadre también se enciende.
- Cada tramo tapa el halo (unos 70 px a 1792 px de ancho).
- **Contraste del texto:** al pasar una foto a 9:16 entra más superficie iluminada. Medir la luminancia media detrás del texto contra la pieza aprobada y, si sube, sumar una sombra radial negra (55 % → 38 % → 0) detrás del bloque de texto.
- MP4 a BT.709 etiquetado y PNG RGB sRGB (`EXPORT-ADS-Y-COLOR.md`).
