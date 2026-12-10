# Webinars de Pxsol: proceso, set de piezas, PPT y motion (al 02/12/2026)

## 0 · Tarea nueva de webinar: paso a paso

Cuando entra una tarea de webinar en Nexus, el trabajo arranca en Figma sin esperar pedidos pieza por pieza, y Diseño revisa y da dirección. Se sigue en orden. Donde el detalle ya está escrito, se enlaza.

### 0.1 · Leer la tarea

- Abrirla en Nexus › Marketing › Tareas. El MCP de Nexus no expone las tareas de Marketing: se leen desde el navegador.
- Leer la **descripción y TODOS los comentarios**, del primero al último. Ahí quedan la dirección, los archivos y el guion corregido (Uruguay, 18/11: el docx nuevo llegó en un comentario y la PPT ya estaba armada con el viejo).
- Abrir cada adjunto y link:
  - doc de propuesta de Marketing y doc «Ideas y preguntas» del moderador (el guion);
  - la **carpeta de Drive del webinar** (fotos de invitados, logos, PPT, consejos en video);
  - si falta una foto, buscar en el Drive de Marketing por nombre (`title contains`) antes de decir «no hay».
- Armar la ficha del webinar con estos datos y anotarla en §9 apenas exista la página:

  | Dato | De dónde sale |
  |---|---|
  | País y registro | Tarea. AR y UY con voseo; CL y CO con tuteo; en CO «alojamiento» (§8) |
  | Fecha y hora del **estreno** (no la de grabación) | La define el moderador: si no está, se pregunta (§1.1). Huso y banderas en §1.4 |
  | En vivo o grabado | Tarea o guion. Si es grabado: §4c |
  | Panelistas, cargo e institución | Guion + Nexus (abajo) |
  | Moderador | Tarea |
  | Partner y su logo | `sistema-pxsol/marca/logos-terceros/` o carpeta del webinar; nunca inventado ni recoloreado |
  | Landing y link de YouTube | Tarea. YouTube llega después de la edición |

- **Personas verificadas en Nexus:** cada pxsolero con `nexus_list_metadata type=owners` (cargo = `jobTitle`), nunca de memoria. El cargo de un invitado externo es el que él pide (Uruguay: «Secretario de CIHTU», 18/11); si hay duda, se pregunta.
- Lo que falta (fecha, guion, logo) se pregunta **una sola vez**, todo junto, y se avanza con placeholder.

### 0.2 · Dónde se trabaja

- Figma **WEBINARS-2026** `GzUiR3nL2rn2WshnNyoc19`, **una página nueva por webinar**, con el nombre `WEBINAR <TEMA o PAÍS> <AÑO>` (como `WEBINAR URUGUAY 2027`). Se suma a §9 y a `FIGMAS.md` apenas existe.
- Secciones de la página, de izquierda a derecha y con estos nombres:
  - `ASSETS · <WEBINAR>`: recortes, mockups, fotos de panelistas, logos y pantallas para Mokker;
  - `PPT · <WEBINAR>`;
  - `DIFUSIÓN · <WEBINAR>`;
  - `CONTENIDO DE VALOR · <WEBINAR>`;
  - `LANDING · <WEBINAR>`;
  - `MAIL INVITACIÓN · <WEBINAR>` y `MAIL REVIVÍ · <WEBINAR>`;
  - `ADS · <WEBINAR>` y `ADS REVIVÍ · <WEBINAR>`;
  - extras: `BANNER MAIL`, `PORTADA BLOG`, `FIRMA MAIL`;
  - `REEMPLAZADA`: versiones viejas, que nunca se borran.
- Si se clona otra página como base, **se ocultan de entrada** todos sus recortes (§6). Lo que sí se clona: la grilla de ads `1972:4142`, la fila de banderas `1880:67` y los mails de Uruguay (`2420:206` invitación, `2338:896` reviví, `2536:1595` banner).
- En Figma se borra, mueve y clona **sólo por ID exacto**: Diseño edita en paralelo.
- Archivos en la carpeta del proyecto `WEBINAR <TEMA> <AÑO>\` (`RRSS PROGRAMACION`, `ADS PARA PAID MEDIA`, `LANDING`, `MOKKER`, `MAILS`). Las rutas van en el mensaje de entrega.

### 0.3 · Estética de la difusión

**El racimo propio.** Cada webinar tiene un racimo simbólico que es sólo suyo: 2 o 3 recortes, un mockup y logos lindos. Se repite en TODA su difusión, ads, mails, banner y landing (§2 «Difusión y elemento propio», §6).
- Referencia: **Uruguay 2027** = micrófono cromado + celular de Mokker «Posada Médanos» + toallas con romero + logos oficiales (Google, Maps, ChatGPT, Instagram, Booking, WhatsApp) en chips blancos sobre órbitas: dónde busca y reserva el huésped.
- Cómo se elige (`MIRADA-SIMBOLICA.md`, «Método» y «Elegir el objeto»): beneficio en una frase → personaje → qué lleva o usa → **3 ideas con su cadena simbólica** para elegir antes de generar. Objetos de la **nueva hotelería** (celular, IA, experiencias), nunca de recepción clásica ni lúdicos.
- **Nunca se repite** un recorte, mockup u objeto parecido de otro webinar: antes de proponer, mirar el inventario de §6.
- El contenido de valor es libre: no está atado al racimo.

**De dónde salen los recortes**, en este orden:
1. La sección ASSETS del propio webinar (y §6, para saber qué NO usar).
2. **Mokker:** los renders de celular o notebook los hace Diseño. Se deja la pantalla real lista: vector en Figma + PNG @3x en la carpeta `MOKKER` del webinar (Uruguay `2398:207`). Celular derecho, nunca inclinado.
3. **Photoroom:** recortes ya hechos en Q3 › FERIA FIT 2026 e IMAGEN WEB (`FIGMAS.md`).
4. **Figma `generate_image`** sobre fondo liso + rembg (`isnet-general-use` + alpha matting). Gotchas en §6.
5. **Nexus › Marketing › Archivos:** assets ya subidos de otras landings y mails (`/api/marketing-asset/<nombre>`).
- Logos: `sistema-pxsol/marca/logos/` y `sistema-pxsol/marca/logos-terceros/`; si no están, el oficial del partner (web o Instagram oficial, como CIHTU).

**Fotos:**
- Panelistas: carpeta del webinar → Drive de Marketing por nombre → Figma «fotos pxsoleros». Siempre en B/N y con el mismo encuadre.
- Ambiente: reales antes que IA (Drive Hotelga y carpeta FOTOS PXSOLEROS).
- **Personas a la misma escala:** mismo alto de cabeza, ojos a la misma línea, frame con clip + rectángulo FILL, nunca estiradas ni agrandadas por encima de su tamaño nativo (`REGLAS-DE-ORO.md` §3.8).

**Lo que gustó:**
- pocas piezas pero grandes, agrupadas; lo de atrás a sangre y desenfocado, lo de adelante nítido (§2, grilla CRM);
- logos oficiales en chips blancos sobre órbitas alrededor del visual (Uruguay: «ME ENCANTÓ»);
- micrófono cromado, calculadora con los números bien, celular con Google Maps, calendario ENE 2027, tote y cerradura FORZE (§6);
- titular Regular con el remate en itálica roja (en VR, jade sin itálica);
- fila de fecha con las banderas del país (en Colombia, la colombiana sí o sí);
- panelistas con foto B/N en círculo y el logo de su empresa;
- «que se vea que es en vivo por YouTube»: pantalla de transmisión con cámaras (§5).

**Lo que no:**
- objetos antiguos o de recepción: llave, timbre, campana, monedero, cartel CHECK-OUT;
- objetos vacíos: etiqueta kraft en blanco, carteles con renglón, calculadora sin números;
- lo lúdico o infantil: yo-yo, antifaz, valija vintage con stickers;
- el recorte siempre «chantado a la derecha», como plantilla;
- cuadrículas, renglones, numeración decorativa, guiones y glass;
- arcos o bandas de color detrás de los recortes, fondos crema o beige;
- nada rotado; los elementos «random» van en impares (3 o 5);
- una línea entre los dos logos del co-branding: sólo aire.
- Antes de mostrar: `NO-MUY-IA.md` («Control antes de decir listo») y `REGLAS-DE-ORO.md` §3 y §4.

### 0.4 · El set completo, en orden

Sale entero sin que lo pidan pieza por pieza (§2). Mientras no llega el guion, se avanza con la difusión con la fecha en placeholder (§1).

| # | Pieza | Tamaño | Motion | Link | Detalle |
|---|---|---|---|---|---|
| 1 | Difusión **invitación**: feed + story | 1080×1350 · 1080×1920 | Sí (0.5) | landing | §2 |
| 2b | Difusión **es mañana**: feed + story (día anterior al estreno) | ídem | Sí | **landing de inscripción** (sticker de link en la story) | «Piezas Es mañana», abajo |
| 2 | Difusión **es hoy**: feed + story | ídem | Sí | YouTube (link directo) | §2 |
| 3 | Difusión **reviví**: feed + story | ídem | Sí | YouTube | §2 |
| 4 | Portada YouTube + miniatura | 2560×1440 + 1280×720 | No | | §1.4 (fecha en dos líneas) |
| 5 | Evento LinkedIn | 1776×444, exportar @2x | No | landing | Tamaño real: texto a la izquierda legible, objetos grandes a la derecha (a 3552×888 quedó «súper gigante») |
| 6 | Ícono o visual MyLinks | 1061×1071 | No | | Sin texto, visual grande |
| 7 | Miniatura del link en la bio | 1080×1080 | No | landing → YouTube | Racimo sin texto, «Registrate gratis» (§2) |
| 8 | **Banner de mail sin fecha ni hora** | 640×320, exportar @2x | No | landing → YouTube | Abajo |
| 9 | PPT | 16:9 | Nativo de Slides | | Figma → Google Slides editable (§3, §4) |
| 10 | Contenido de valor: 1 carrusel + 2 o 3 stories | 1080×1350 · 1080×1920 | Sí | | §2, datos del guion |
| 11 | Landing | otro frame de la página | Web | formulario | §5 y `LANDINGS.md` |
| 12 | Ads de invitación | 2 variantes × 6 tamaños | `figma-motion-ads-webinar.js` | landing | §2 y `ADS.md` |
| 13 | Ads reviví | ídem, sin fecha | ídem | YouTube | §2 |
| 14 | Mail de invitación y mail reviví | 640 de ancho, @2x | No | landing · YouTube | Figma primero → OK → HTML en Nexus › Correos como borrador (`MAILS.md` §2 y §6) |
| 15 | Banner firma de mail y portada de blog (si los piden) | 2612×823 · 2044×1071 | No | | §2 |

**Banner de mail sin fecha ni hora** (02/12): para meter en otros mails o newsletters, así que no vence.
- Referencia: Uruguay, frame `2536:1595` (página `2147:138`).
- Se arma **clonando los elementos del mail de invitación**, no se redibuja. Basado en la gráfica de difusión.
- Lleva: logos Pxsol + partner (sólo aire entre los dos), pill «NUEVO WEBINAR · PAÍS», titular Regular + remate en itálica roja, bajada corta, CTA rojo «Quiero verlo →» y a la derecha el visual de la difusión.
- Sin fecha, sin hora, sin banderas.

### 0.5 · Motion por pieza

Regla de oro y tabla por red: `WORKFLOW-RRSS.md` §4. Se anima sin que lo pidan, siempre ANTES de entregar.
- **Stories y carruseles de IG: motion «re contra pro».** Carrusel de FB y todo LinkedIn: PNG.
- **Feed y carrusel de difusión:** motor `figma-motion-difusion-webinar.js` (02/12, primer uso en Uruguay: es hoy, reviví y carrusel A). Feed 10 s, carrusel 8 s. Hace:
  - titular y bajada que suben en máscara, pill con pop, filas de a una;
  - órbitas que se dibujan con `PATH_TRIM_END`;
  - logos que viajan 40° por la órbita hasta su lugar;
  - una señal roja que recorre la órbita **por detrás** de los objetos, con una onda y un latido en cada logo;
  - CTA con press (4,6 s y 8,6 s) y salida inversa para que el loop cierre;
  - portada de carrusel completa desde el cuadro 0, sólo con vida.
  - Ojo: **una pill nunca cuenta como visual**, aunque su capa se llame «…CELULAR».
- Stories de contenido de valor: `sistema-pxsol/herramientas/figma-motion-pro-agencias.js` (receta en `WORKFLOW-RRSS.md` §4). Ads: `sistema-pxsol/herramientas/figma-motion-ads-webinar.js` (§2).
- PPT: motion nativo de Slides, cargado desde la UI de Slides en Chrome (§4).
- Export: `export_video` a WIDTH 1080, 30 fps, calidad alta → `sistema-pxsol/herramientas/figma-mp4-a-709.sh`. Antes de exportar todo, un video de prueba y una hoja de cuadros (0 / 1 / 2,5 / 5 s).

### 0.6 · Programación en Nexus

Base: `WORKFLOW-RRSS.md` §6 (stories IG con sticker se dejan **abiertas sin programar**; nunca en Nexus sin OK de Diseño). Lo propio de webinars:
- **Link en la bio** creado **antes** de la primera publicación (§2). Después del estreno, se cambia a YouTube: queda agendado con aviso.
- **Horarios:** invitación en el horario de feed de siempre (12:00); **«es hoy»** feed a las **08:30** del día y story a media mañana; **«reviví»** el **primer día hábil siguiente** al estreno (ojo feriados).
- **Copys:** IG dice «link de la bio»; FB y LinkedIn llevan la URL completa. IG + FB en una publicación con el MP4; LinkedIn aparte con PNG.
- **Antes de programar, verificar que la fecha y la hora no hayan pasado** (02/12) y que el link responda.
- **Subir archivos desde un navegador automatizado:** copiarlos antes a la carpeta temporal de la sesión; los que están fuera del área de trabajo el upload los rechaza.
- **Fecha, hora o copy que no entran tipeando:** setearlos por JS con el setter nativo y disparar `input`:
  `Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true }))` (en el copy, `HTMLTextAreaElement`).
- **Cambiar el archivo de una publicación de feed ya programada** (sólo con OK de Diseño): abrirla, sacar el video con la X del thumbnail, subir el nuevo y «Guardar cambios».
  - **Prueba en curso (02/12):** se hizo en el feed de «es hoy» y «reviví» de Uruguay para ver si Storrito abre tarea con ediciones de feed. Resultado pendiente: anotarlo acá cuando se sepa.
- Después de cada horario, revisar el Registro de Nexus (`WORKFLOW-RRSS.md` §6, «fetch failed»).

### 0.7 · Checklist antes de entregar

- [ ] Leí la tarea entera, con todos los comentarios y la carpeta de Drive.
- [ ] Fecha y hora del **estreno** confirmadas; banderas correctas del país; registro (voseo o tuteo) correcto.
- [ ] Panelistas y cargos verificados en Nexus o con lo que pidió el invitado; fotos B/N a la misma escala.
- [ ] Racimo propio: ningún recorte, mockup u objeto parecido de otro webinar (§6).
- [ ] Set completo de 0.4 en su página, con secciones nombradas; nada en blanco ni «pendiente» dentro de las piezas.
- [ ] `NO-MUY-IA.md` pasado: sin guiones, «», cuadrículas, renglones, rotaciones, glass; buscar `[—–−]| - ` y `«|»`.
- [ ] Guías y zonas seguras apagadas; la URL nunca escrita en una story.
- [ ] Motion puesto y verificado con `export_video` de prueba en stories, carruseles, feed de difusión, ads y PPT.
- [ ] Logos oficiales, sin línea entre ellos; logo de Pxsol nunca dibujado.
- [ ] Si es grabado: sin hoja de preguntas ni «en vivo» (§4c).
- [ ] Mensaje de entrega con los links a cada nodo de Figma, las rutas de los archivos y lo que falta confirmar (afuera de las piezas).
- [ ] Nada exportado, publicado ni programado sin el OK.
- [ ] Lo aprendido, sumado a este archivo con fecha; la fila del webinar en §9.

---

Esto salió de los webinars CRM Q4, Uruguay 2027, VR Alquiler temporario, Tendencias 2027 Argentina y Colombia 2027. Cada webinar tiene **su propia página** en el Figma WEBINARS-2026 (`GzUiR3nL2rn2WshnNyoc19`). El moderador (que coordina fechas e invitados con los speakers) se confirma en la tarea, y todo se emite por YouTube.

Mails del webinar (invitación y reviví): `MAILS.md` §6.

---

## 1 · El orden de trabajo

1. **Guion primero.** Marketing arma los bloques y el moderador el doc «Ideas y preguntas». La PPT lleva **solo las hojas que acompañan la charla**.
   - Bloques: apertura, tema 1, cómo prepararse, caso de éxito, Pxsol y preguntas y cierre.
   - Cada hoja lleva la pastilla con el nombre de su bloque.
   - Agenda sin minutos.
   - Mientras no llega el guion se avanza con la difusión, con la fecha en placeholder.
   - **La hoja «Un consejo de cada uno» NO se arma antes de grabar** (01/12). Los consejos se piden al final de la charla; después de grabar se arma la hoja con los consejos **reales** (desde la transcripción o la grabación, en el mismo diseño de tarjetas) y se pasa a Edición. La agenda puede seguir diciendo «Consejos y preguntas».
   - **Sin una demo donde la moderadora de Pxsol se pone a vender** (01/12: «muy brusco»).
   - **Dos fechas distintas:** el día de **grabación** y el **estreno** en YouTube, que es después de la edición (Uruguay: grabó el 19/11 y el estreno es el vie 04/12). Las piezas llevan la del estreno. La define el moderador: confirmarla antes de poner una fecha (20/11).
2. **PPT en Figma** (página del webinar, sin motion, para revisar). Con el OK, **Google Slides nítida y editable** en la carpeta de Drive del webinar (§3).
3. **Igualar Figma y Slides.** Las hojas viejas pasan a una sección «REEMPLAZADA», nunca se borran. Todo cambio posterior se aplica en Figma **y** en Slides.
   - Gotcha: en un objeto JS la clave «10» se ordena antes que «01». Ordenar las hojas por nombre.
4. **Difusión** con la fecha y la hora apenas se confirman. Si el país y Argentina comparten huso, va una sola hora con las dos banderas. La fecha también se carga en la landing.
   - Webinars de hoteles para varios países: 🇦🇷🇨🇱 15 hs | 🇨🇴 13 hs (con el horario de verano, Chile queda en UTC−3 como Argentina: así fue en octubre y diciembre). Las banderas se clonan del grupo «horarios con banderas» del webinar CRM (`1880:67`). En una línea en feeds y LinkedIn; en dos (fecha arriba, horarios abajo) en story, YouTube y miniatura.
   - Al cambiar el largo del texto, recentrar la fila de fecha.
5. **Contenido de valor** con los datos del guion. Marketing lo cierra después de grabar.
6. **Motion ANTES de entregar** (§4). Es parte de la «versión final».
7. **Con el OK de Diseño: exportar y programar.** Nunca en Nexus sin OK.
8. **Mails a invitados:** los manda el moderador respondiendo el hilo de Marketing, con el texto que deja Diseño. Llevan:
   - el doc de preguntas y la PPT;
   - StreamYard;
   - el recordatorio de luz, mic y cámara;
   - cómo entrar.
9. Los TEMP de Drive y Figma se mandan a la papelera **solo con el OK de Diseño**.

## 2 · El set completo (sale sin que lo pidan pieza por pieza)

| Pieza | Destino del link |
|---|---|
| PPT (Figma → Slides) | — |
| Difusión: invitación, **es mañana**, es hoy y reviví (feed + story), portada YouTube 2560×1440 + miniatura 1280×720, evento LinkedIn 1776×444 @2x y MyLinks 1061×1071 | landing / YouTube |
| Contenido de valor: 1 carrusel o post + 2 o 3 stories | — |
| Landing (otro frame del Figma, y con el OK, borrador en Nexus) | formulario |
| **Ads de invitación**: mínimo 2 variantes × 6 tamaños, con motion de ads (grilla de WEBINARS `1972:4142`) | landing |
| **Ads «Reviví»**: sin fecha, pill «Ya está en YouTube», CTA «Ver el webinar» | YouTube |
| **Mail de invitación**: claro, con otra composición que el de reviví | landing |
| **Mail «Reviví»**: contenido de valor de lo que se habló, «Ver el webinar» + «Agendar demo» | YouTube |
| **Link en la bio** (`nexus.getpxsol.com/web/links/biopage_pxsol`): «Registrate gratis» con una miniatura linda | landing → YouTube después del live |
| **Banner de mail sin fecha ni hora** (para meter en otros mails o newsletters; 02/12): 640×320, exportar @2x. Logos Pxsol + partner, pill «NUEVO WEBINAR · PAÍS», titular Regular + remate en itálica roja, bajada corta, CTA rojo «Quiero verlo →» y a la derecha el visual de la difusión. Se arma clonando los elementos del mail de invitación. Referencia: Uruguay, Figma WEBINARS página `2147:138`, frame `2536:1595` | landing antes del estreno · YouTube después |

Tamaños de ads:
- GOOGLE 1200×1500 (frame 1440×1800), 1200×1200 (1440×1440) y 1200×628 (1440×754);
- META 1440×1800 y 1440×2560;
- PMAX 960×1200.

Ads, lo aprendido con Uruguay (20/11):
- Columnas = variantes, filas = tamaños. Usan los recortes de la difusión y el CTA con shimmer.
- **Una variante puede ser de contenido de valor con otra gráfica** (un dato fuerte como titular, «que la gente quiera verlo»), sin atarse a los recortes de la difusión.
- Logo del invitado en todos: lockup centrado Pxsol + invitado y, debajo, el nombre completo de la institución.
- Motion: `sistema-pxsol/herramientas/figma-motion-ads-webinar.js` (12 s en loop; limpia los tracks heredados de los clones).
- Feed y carrusel de difusión: `figma-motion-difusion-webinar.js` (02/12; feed 10 s, carrusel 8 s; órbitas que se dibujan, logos que viajan por la órbita, señal roja con ondas). Detalle en §0.5.
- Entrega a Paid Media: dos carpetas, «1 · ANTES DEL dd · REGISTRO» y «2 · DESPUÉS DEL WEBINAR · REVIVÍ», cada una con una carpeta por formato, PNG a medida exacta + MP4 y un LEEME con los links (y el aviso de apagar las mejoras automáticas de Meta). Nada de «?» en nombres de archivo de Windows.

**Difusión y elemento propio:** la difusión lleva **siempre los mismos 2 o 3 recortes** de ESE webinar (+ un mockup o logos lindos). El contenido de valor es libre. Regla (CRM, 16/10): en ads y difusión el elemento del webinar no se reemplaza por otros objetos.

**Grilla de placas con mockup + globos + tarjetas + objetos** (todas las placas del webinar CRM acomodadas a mano por Diseño, 16/10; referencia viva: WEBINARS-2026, secciones `1880:2` difusión y `1887:186` ads). Proporciones sobre el ancho (W) y alto (H).
- **Capas, de atrás hacia adelante:** fondo → valija (desenfocada) → anillos → tarjeta de embarque → celular → almohada → globos → reseña. **La tarjeta de embarque va DETRÁS del celular** («quedan mucho mejor la profundidad»). Valija y almohada con LAYER_BLUR (en oscuras, valija a opacidad 0,85).
- **Verticales y cuadrados:** texto centrado arriba (titular a 0,80 W, bajada a 0,69 W, CTA centrado). Celular grande apenas a la izquierda del centro, ancho 0,40 a 0,58 W (hasta 0,73 W en story), pedestal casi tocando el borde inferior. Bloque izquierdo pegado al borde: globos en escalera corta (en ads sólo 2: Instagram + WhatsApp) y debajo la tarjeta de embarque (0,42 a 0,44 W). Reseña a la derecha a la altura del borde superior del celular (más grande en ads: 0,36 a 0,42 W). Valija a sangre por la derecha, almohada abajo a la derecha sobre el pedestal.
- **Apaisadas (YouTube, blog, 1200×628, firma):** texto a la izquierda (x 0,06 W), celular arriba casi a sangre en el centro-derecha, globos montados sobre su canto izquierdo, reseña arriba a la derecha, tarjeta de embarque abajo entre texto y celular (si no entra, se saca).
- **Principios:** pocos elementos pero grandes, agrupados en bloques · sangrar bordes antes que objetos chicos flotando · lo de atrás a sangre y desenfocado, lo de adelante nítido · no todas las variantes llevan todos los objetos (V3 y V4 sin valija ni almohada) · nada rotado · CTA de variantes oscuras rojo con texto blanco.

**Formatos que se pueden sumar** si los piden (como en CRM): portada de blog 2044×1071 y banner de firma de mail 2612×823. Sin motion: portadas de YouTube y de blog y el banner de firma.

**Link en la bio:** se crea **antes de la primera publicación** de difusión, con el CTA «Registrate gratis» a la landing y una miniatura con los recortes del webinar, sin texto. Sin esto el «link en la bio» de los posts no lleva a ningún lado.

**Después del estreno:** cambiar el link de la bio a YouTube. Se agenda con avisos.

**Cómo se cambia el link de la bio** (MyLinks, en `nexus.getpxsol.com/web/links/biopage_pxsol`):
1. En la sección **Links**, desplegar con «›» la fila del webinar.
2. Reemplazar sólo **Destino** (tiene que empezar con `https://`). El texto y la imagen quedan igual.
3. **«Guardar bloque».** Mientras no se guarda, una barra amarilla avisa que el cambio todavía no está en la página pública.
4. Verificar en la página pública (`nexus.getpxsol.com/links`) que aparezca la URL nueva.

**Un solo webinar a la vez en la bio (04/12):** cuando arranca la difusión del próximo webinar, se saca de MyLinks el link del anterior, para que no confunda, y se agrega a mano un link nuevo a la landing de inscripción, antes de la primera publicación. En la fecha de publicación se cambia el Destino a YouTube con los mismos pasos. **Se hace la noche anterior o el mismo día, antes del post «Es hoy» de las 08:30**: el post manda al link de la bio.

**Programación tipo:**
- «Es mañana» el día anterior al estreno (feed y story), con link a la landing de inscripción; la story con sticker de link queda abierta sin programar.
- «Es hoy» feed a las 08:30 del mismo día y la story a media mañana.
- «Reviví» en los días hábiles siguientes.
- LinkedIn aparte, con PNG y la URL completa («acá 👉 URL») en lugar de «link en la bio».

**El formulario de la landing lo conecta Marketing.** La landing queda en borrador con `ENDPOINT` vacío, y no hace falta avisarlo en cada entrega.

## 3 · PPT: Figma → Google Slides (regla de oro)

- **Nítida y editable, hoja por hoja.** Títulos, textos, tarjetas y formas van nativos (Work Sans, colores de tokens). Nunca se pega la hoja de Figma como imagen.
- Fotos y recortes en PNG a 2x, nunca agrandados por encima de su tamaño nativo.
- **Sin comentarios internos en las hojas** («a confirmar», asteriscos, TBD). Van en el mensaje del link.
- Si el invitado dijo algo distinto a la plantilla (4 consejos y no 3), se avisa y se respeta lo que dijo.
- **Control:** miniatura de cada hoja a 2000 px (`read_slide_page_thumbnail`) y revisión con zoom.
- Pipeline y scripts: skill `ppt-figma-a-google-slides`.
  - `python-pptx`: el interlineado de Slides 100 % = 1,2 × el tamaño. El `spc` se respeta.
  - **`<a:effectLst/>` vacío en las formas sin sombra**: si no, Slides les agrega la sombra del tema.
  - Subida por partes y «Importar diapositivas». Se reordena con `updateSlidesPosition`.
- Transcribir un video del invitado: `faster-whisper` (small, int8, CPU), con el audio como numpy desde un WAV de 16 kHz.
- Primero se lee la **propuesta del webinar y las preguntas**; recién ahí se diseñan las hojas (17/11).
- **Cantidad de hojas:** no está fijada de antemano. Para un panel de 40 min, ~15 hojas: una por pregunta clave o momento (invitado, una plataforma, venta directa, «ahora en pantalla», después de la demo) (17/11).
- **Fotos de invitados y pxsoleros:** antes de decir «no hay», buscar en el Drive de Marketing por nombre (`title contains`). Si Diseño pasa una mejor, recortarla al mismo encuadre y en B/N como las demás (17/11).
- **Logos de aliados:** si el invitado tiene otra versión (YOY celeste, alianza con PAR), elige Diseño; van todos los logos de la alianza. Sobre un fondo donde no se lee: tarjeta oscura detrás, **nunca recolorear el logo** (17/11).
- **Al terminar, dejar el link de la PPT en la carpeta de Drive del webinar** y cargarlo en la tarea (17/11).

**Diseño de las hojas (Figma):**
- **Cada hoja con su apoyo visual:** recorte, mockup, foto o gráfica (16/11). En los casos, la foto del hotel y el mockup de su web.
- **En la PPT nunca se repite una imagen**, tampoco el mismo mockup en dos hojas.
- **Que no parezca hecha con plantilla, con el recorte siempre a la derecha** (18/11 y 26/11). Se usan 0, 1, 2 o 3 recortes según tenga sentido y se varía la relación objeto/texto: colgado desde el borde de arriba, a sangre, saliendo por un borde, chico apoyado sobre la grilla de tarjetas, integrado a la tipografía.
- Datos sin tarjetas: numerales Light grandes (128 px) con la etiqueta y la descripción debajo y mucho aire.
- **Tarjetas angostas:** etiqueta chica arriba, título Light 19, texto 13 y frases de ~55 caracteres. Verificar la miniatura, porque el texto desborda (19/11).
- Sin cuadrículas («muy IA») y sin renglones ni líneas divisorias.
- Tarjetas de personas: foto en círculo con el logo de su empresa. Si la persona es de Pxsol, va el logo de Pxsol.
- Si un panelista no confirma, se **oculta** (capa «OCULTO hasta que X confirme») en Figma y en Slides, y se recentra lo que queda. No se borra.

**Slides, gotchas:**
- **Backup antes de dar permiso de edición** a terceros o antes de cambios grandes: copia «BACKUP dd/mm · … (no editar)» en la misma carpeta. El Figma no es un backup fiel (no tiene las ediciones hechas en Slides ni el motion).
- Los elementos que se suman por API quedan **fuera del grupo animado** y aparecen fijos: hay que animarlos aparte (§4). Desagrupar un grupo animado pierde su animación.
- Imagen transparente desde Figma: el export de un nodo sale con fondo blanco. Usar el `rawImage` de `download_assets`, cuya URL temporal sirve para `createImage`.
- Insertar una imagen sin URL pública: subirla a Drive y en Slides Insertar › Imagen › Drive y Fotos, buscando por nombre. Después se ubica exacta con `updatePageElementTransform` (escala = ancho EMU / ancho base) (17/11).
- Las notas del orador van «NN · título». Si se borran hojas, se renumeran.

## 3b · PPT presentada desde Figma (webinar CRM, 20/10)

Antes de la regla de Slides (17/11), el deck de CRM se presentó desde Figma y quedó aprobado («HERMOSO»). Lo que sigue sirve para la etapa de diseño en Figma y para cualquier deck que se presente desde ahí.
- **Fuente = el doc del líder de la vertical** (qué es / por qué importa / qué mostrar / a tener en cuenta). Cada tema lleva tres hojas: **separador oscuro** con el objeto del ad de ese tema → «qué es» → «En el sistema» con los pasos de la demo.
- Lo que el doc marca «sin precios» se saca también de las tablas. Si el doc titula distinto que la difusión, el titular de la difusión queda arriba y el del doc va de bajada; se avisa.
- Plantilla: la del Desayuno Bogotá (WEBINARS `1556:2`). Fondos, blobs, pills, tarjetas, pie y logo **se clonan**, no se redibujan.
- **Bodies sueltos a 41 px** (dentro de tarjetas, 30 px `#2B2B33`). Al subir un body, todo lo de abajo baja y se audita que nada pise el pie ni el logo.
- «Pantalla» en una hoja: **ventana grande a la derecha** (radio 18, sombra en capas) y a la izquierda la bajada y **una sola** tarjeta.
- **Pantallas reales a capas**, no PNG pegados: primero buscar en `public/cap/` del proyecto de videos; después `generate_figma_design` (un captureId por estado) con `FIGMA_CAP='{"<shot>":"<id>"}' node scripts/cap.mjs <escenario>` y las pantallas servidas en :8766. El envío es asíncrono: el «timeout 45s» del log es normal.
  - Estados apilados en una ventana, cada uno con fundido y +26 px en X, un rótulo blanco flotante que cambia y los pasos de la izquierda con un marco rojo «ACTIVO» sincronizado.
  - **6,5 s de lectura por estado** y transiciones de unos 0,7 s (21/10). Figma Motion no puede avanzar un estado por clic dentro de la misma hoja.
- **Revisar SIEMPRE el logo de una captura:** el HTML dibuja «PX» con letras sueltas y el logo del PMS puede salir vacío. Se reemplaza por el isotipo oficial («nunca se inventa el logo de Pxsol»).
- Si la pantalla no existe, tarjetas **provisorias** con el estilo del PMS y una etiqueta amarilla apagable «Provisoria · confirmar pantallas con X». Se avisa y se piden las reales.
- **Motion de entrada en Figma** (una sola pasada, sin loop, 4 s por hoja y 8,5 a 9 s en hojas de pantallas), clasificando las capas por nombre: logo y pie 0,05 · pill 0,12 · titular 0,24 con foco (blur 14 → 0) y +28 px · bajada 0,55 con foco 8 · tarjetas, pasos e ítems desde 0,95 de a 0,12 en orden de lectura. Íconos y «NUEVO» con pop de resorte, flechas desde la izquierda, checks que se dibujan (`PATH_TRIM_END` 0 → 1), objetos con foco 16 y escala 0,9 con la sombra de piso que crece. Fondos y halos quietos. Los rótulos que se apagan quedan en `opacity` 0 y el último visible, así la captura estática sale bien.
  - Para animar las subcapas de una instancia (las estrellas de una reseña) hay que desvincularla.
  - Se verifica con `export_video` (WIDTH 960, 5 a 10 fps) y una hoja de contacto con ffmpeg.

## 4 · Motion en Google Slides

- **Nunca un GIF para una entrada:** la miniatura y el PDF muestran el primer cuadro vacío.
- **Papelitos o confeti sobre una placa fija** (All Hands Q3, 15/10, «salió hermoso»): GIF transparente sólo con el efecto (1920×1080, se reproduce una vez, último cuadro vacío) para poner **encima** del PNG limpio en Slides. La placa queda nítida y el efecto no ensucia la miniatura.
- **Base de cada hoja:**
  - transición «Disolver» rápida, con «Aplicar a todas»;
  - dos grupos por hoja (`groupObjects`): título (y < 300 px) y contenido;
  - el título entra con «Fundido de entrada» y el contenido con «Entrada por abajo», los dos «Después de la anterior».
- **Arranca solo, corre una vez y la hoja nunca queda vacía** si el presentador vuelve atrás.
- **«Que se vayan sumando»:** UNA hoja, con el título «Después de la anterior» y cada tarjeta en su grupo con «Entrada por abajo» al clic. Nunca hojas duplicadas, porque las tarjetas desaparecen y vuelven.
- **UI de Slides:**
  - Clic derecho sobre la tarjeta › Animar selecciona el grupo.
  - Esperar 0,8–1,5 s entre clics.
  - Verificar cada animación con zoom.
- Si cambia el título de una hoja, se actualiza también la nota del orador.
- **La API de Slides no anima** (02/12): el contenido y los grupos van por API y las animaciones se cargan en la UI desde Chrome (Ver › Movimiento › seleccionar grupo › «Añadir animación» › efecto › disparador).
  - Antes de seleccionar, clic en el lienzo vacío. Después, clic en una **zona vacía** de la tarjeta: si se hace clic sobre el texto, se selecciona el hijo y no el grupo.
  - El desplegable del disparador suele necesitar **dos clics** para abrirse.
  - Cada escritura por API lleva `requiredRevisionId` de una lectura fresca.
- **Las animaciones se cargan desde Chrome como parte de la entrega, nunca quedan como tarea manual para otra persona** (01/12). Después de **cada** cambio por API (hojas nuevas, elementos sumados, reagrupados, tarjetas fuera del grupo animado) se abre el Slides en Chrome y se animan igual que las hojas hermanas. Después, revisión en modo presentación.
  - Un elemento suelto que acompaña a un grupo va «Con la anterior». Ctrl+Alt+G no agrupa un grupo con un elemento suelto.
  - Con el panel de Movimiento abierto, se recorren las hojas con flechas en la tira lateral: navegar por URL cierra el panel. Con zoom bajo, la lista corta la segunda animación.
  - Tras elegir el tipo en el primer ítem, a veces el disparador no toma: se corrige expandiendo el ítem al final.

## 4b · Hoja de caso de éxito del invitado (aprobada 02/12, Tendencias 2027 AR · invitado de BeRevvy)

- El invitado suele mandar **muchísima info por mail**: se resume a lo que entra en una hoja y se cuenta gráfico.
- Composición aprobada:
  - título Light con el remate en itálica roja («7 cabañas que *vendieron más.*») y bajada con el lugar y quién acompaña;
  - logo del invitado arriba a la derecha;
  - **antes / después** en dos tarjetas (gris translúcida / blanca con sombra) con 3 líneas cortas cada una y una flecha roja en el medio;
  - abajo, una pastilla «RESULTADO · período comparado» y **3 numerales** Work Sans 600 de 54 pt (el último en rojo).
- Motion, todo «Después de la anterior»: título fundido · antes fundido · flecha «Entrada por la izquierda» · después fundido · numerales fundido · último numeral «Ampliación».
- Si un dato no cierra entre dos partes del mail (ej. revenue +80 % vs +87 %), **se marca y se le pregunta al invitado**: no se elige uno.
- Si se pide así, la hoja se arma **directo en Slides** y después se copia a la página del webinar en Figma como respaldo (frame nuevo, la versión vieja queda).
- Al terminar, la hoja pasa a Edición y al invitado.

## 4c · Webinar grabado (no en vivo)

- **Sin hoja de «Preguntas del público»** y la agenda no menciona preguntas (Tendencias 2027 AR: «Consejos para 2027 · Un consejo de cada uno para la temporada»).
- En Figma la hoja se oculta y se renombra con el motivo; en Slides se borra (queda en el historial de versiones).
- En los mails al invitado: «para que lo cuentes en la grabación», nunca «en vivo».
- Antes de sumar Q&A a un webinar, confirmar si es en vivo o grabado.

## 5 · Landing de webinar: CSS unificado (referencia: `/es-uy/webinar-temporada-2027`)

| Elemento | Escritorio | Celular |
|---|---|---|
| H1 | 500, 54/58, letter-spacing −2 %, acento rojo `#C00001` **en `font-style:normal`** (nunca itálica ni Light) | 38/44 |
| Lead | 20/30 `#4A4F57` | — |
| Pastilla | `#0B0B12` 13 px 500, mayúsculas | — |
| Fecha | banderas 17 px 500, aclaración 13 | — |
| H2 | 600, 46/52 | 32/38 |
| Tarjetas | blancas, radio 20, h3 19/400 con la clave en `b` 600 | — |

- Botón del formulario rojo y CTA secundario `#0B0B12`.
- Fondo `#F7F8F8` con halo celeste y rosa, y pie gris sin banda oscura.
- El Figma de la landing puede llevar la estética de la difusión, pero **el HTML que va a Nexus usa siempre este CSS**. Antes de entregar, comparar el H1 y el H2 contra Uruguay.
- Fotos de los panelistas a la **misma escala**: mismo alto de cabeza, ojos a la misma línea, nunca estiradas.
- VR usa el mismo sistema con el resalte en jade `#16776B` (mismo peso, sin itálica).
- **Orden (19/11):** con la difusión terminada, la landing se diseña en **otro frame** de la página del webinar; con el OK pasa a HTML y a borrador de Nexus. Prefijo de país en la URL (`/es-uy/…`, `/es-ar/…`, `/es-co/…`).
- **«Que se vea que es en vivo por YouTube»** (VR, 19/11): en lugar de la tarjeta de panelistas va una **pantalla de transmisión** (pastilla «● EN VIVO», «Webinar por YouTube», una cámara por panelista con la foto B/N y el nombre, barra de progreso y fecha). La misma pantalla, con «GRABACIÓN», va en el mail «Reviví». Cada cámara es un frame con clip y un rectángulo FILL con la proporción real de la foto (nunca CROP estirado). No hay logo oficial de YouTube en el repo: va en texto, nunca dibujado.
- Los links legales de la página (`/es/terminos-y-condiciones`, `/es/politica-de-privacidad`) daban 404 y **bloquean publicar** en Nexus (27/11): revisarlos antes.
- La URL pública de una landing de campaña puede redirigir a `lp.pxsol.com/…` (Uruguay: `/es-uy/webinar-temporada-2027` → `lp.pxsol.com/webinar-uruguay-2027`). Los mails y la bio llevan la URL final.

## 6 · Elementos exclusivos por webinar

Cada webinar se reconoce por **sus 2 o 3 recortes**, que se repiten en toda SU difusión.
- **Nunca se repiten recortes ni mockups de otro webinar**, ni objetos parecidos: un lector de tarjetas es «el posnet de Uruguay» con otra forma.
- Si se clona una página como base, se ocultan de entrada todos sus objetos.
- El contenido de valor no está atado a los recortes.

Inventario de lo ya usado (26/11, completado 02/12):
- **CRM Q4 2026** (`1874:2`): valija moderna terracota con stickers + almohada de viaje (el elemento del webinar), tarjeta de embarque, reseña 5 estrellas, globos de notificación en escalera, pedestal negro, copas brindando, sobre lacrado con instax, reloj de arena casi vacío, mano con chat; en carruseles, pasaporte sellado, cámara instantánea, polaroids, auriculares y bolso de playa.
- **Uruguay 2027:** llave en mármol, campana, posnet, sombrero, micrófono, notebook RMS y notebook motor. Desde el 16/11 («más serio, viaje u hotelería»): toallas con romero (con o sin la tarjeta «Bienvenidos»), bandeja de desayuno, valija blanca, mochila con pasaporte sellado, llave con sobre «12», polaroid de la costa, billetera y el celular de Mokker «Posada Médanos». El mate y el termo, fuera.
- **Tendencias AR 2027:**
  - calendario ENE 2027, bolso de fin de semana, celular con mapa y chips (Maps, Booking, WhatsApp), calculadora vintage, bata y pantuflas, tarjeta-llave colgada;
  - micrófono cromado de radio, micrófono de podcast y notebooks con Pxsol IA y con el motor «Reservá ahora».
  - Descartados: la cuenta en bandeja, el cartel CHECK-OUT y el monedero.
- **VR Alquiler temporario:** tote de rafia, cerradura FORZE, buzones, timbre, puerta 4B, flotador, mesa de luz con lámpara, libreta con lapicera y el mockup «liquidación» de VR.
- **Ads Motor Colombia:** valija con sombrero, anteojos y la pareja de noche.
- **Colombia 2027** (aprobados 26/11, Figma `2483:201` recortes y `2484:194` pantallas): datáfono con comprobante, archivador acordeón, tarjeta sobre lector contactless, taza de café, pasaporte con tarjeta de embarque, mockup de 2 celulares (Cobros + Facturación); en la PPT, reloj de arena, pinche con comprobantes, planta de café con frutos y teléfono rojo de disco. Sin usar: la dueña con café (persona en recorte) y la brújula de bronce. Descartada: la cámara instantánea.
- Webinar Motor Q4 (WEBINARS `1864:2`): revisar sus recortes antes de proponer.

Objetos que gustaron:
- micrófono cromado;
- calculadora con los números bien;
- celular con Google Maps;
- calendario ENE 2027;
- tote y cerradura FORZE.

Rechazados («muy IA», «vacío» o «antiguo»):
- etiqueta kraft vacía;
- mapa de papel;
- timbre y llave;
- la cuenta en bandeja;
- el cartel CHECK-OUT;
- carteles con renglón;
- monedero («la gente ya no usa eso»);
- antifaz («ropa interior»), yo-yo («¿por qué un yoyo?») y timbre de recepción con llave (CRM, 16/10): el símbolo tiene que ser de la **nueva hotelería** (IA, celulares, experiencias humanas), nunca lúdico ni clásico de recepción;
- valija vintage con stickers tipo dibujito («muy de niño chiquito, poco realista»);
- perilla de aluminio («no sugiere nada»);
- pedestales de travertino como mockup (VR, 18/11: se pidió «un lindo mockup» de producto).

**Teclados numéricos: siempre 1-2-3 arriba**, como un teléfono (30/11, calculadora de Tendencias AR).

**Gotchas de recortes:**
- rembg vuelve transparentes las superficies claras parecidas al fondo (el calendario perdió «ENERO» y la tarjeta crema). Solución: convex hull de la silueta desde la fila donde el ancho supera el 60 % + la máscara original para los detalles + la sombra de contacto del original.
- Antes de usar un recorte con sombra, chequear que el alfa de los bordes sea 0. Si no, la sombra queda cortada: rehacerlo con margen (140 px) y una sombra suave nueva.
- Los chips de logos (componentes con el círculo más chico que el frame) se escalan con `rescale(objetivo/ancho del círculo)`; `resize` no sirve.
- Ningún recorte se agranda por encima de su tamaño nativo.

## 7 · VR

- La pantalla de producto es **la interfaz de PXSOL VR**: Figma GRÁFICAS DE PRODUCTOS `N0lnfbSSEd7lvRt7JUtZ8T`, sección `2774:1187`. Se reconoce porque arriba a la izquierda dice PX con la X jade.
- Speakers en B/N y Airbnb con la jerarquía más grande.
- Safe zone de stories: x 190–1250, arranque en y 300 y libre debajo de 2080. Feed: 110 px por lado. Los objetos (la manija de una cerradura) también entran en la zona segura.
- VR le habla al **propietario o administrador**. Concepto del webinar 2027: alquiler vacacional, propiedad horizontal, encargados y dueños. Nada playero: «pile del edificio».
- Estética clara: fondo `#F9F9F9`, un halo radial verde luz, **pastilla verde profundo con texto blanco `#F9F9F9`** (18/11, más contraste que el verde luz). El acento del titular va en `#16776B` Regular, sin itálica.
- Dos objetos que terminan **a la misma altura**, apoyados en la misma superficie, con una sombra compartida (ajuste de Diseño, 18/11).
- **Contacto de Pxsol VR:** `pxsolvr.com` y `pxsolvr.com/es-ar/demo`. No hay número argentino de VR. El número comercial de Chile nunca se usa para VR Argentina (18/11).
- Logo de Despegar sobre claro: el PNG violeta que está dentro de `Despegar.com_logo-raster-en-svg.svg` (el `DESPEGAR.svg` es blanco).
- Títulos claros, sin modismos, y poco cuerpo («no entendía "deja plata sobre la mesa"»).

## 8 · Colombia

- Público: alojamientos de naturaleza y de escala chica (ecolodge, hacienda cafetera, Caribe, hostales, glampings y cabañas).
- **«Alojamiento», nunca «hotel»**, y tuteo.
- Funcionan las personas reales en situación y las piezas más «arriesgadas» (resaltado rojo con texto blanco). No funciona lo «muy colorinche».
- Con público frío, la pieza dice de entrada qué es y para quién («Software para alojamientos»).
- «Tinto» en Colombia es café negro, pero se lee como vino: en el copy, «café». Nada de vino.
- Recortes **siempre sin fondo ni escenario**: la persona sola, nada de ecolodge detrás.
- En la fila de fecha, **la bandera de Colombia sí o sí** (al clonar de otro webinar quedó la argentina, 26/11).
- Foto buena de la panelista de Pxsol: la mejorada con remera Pxsol (Figma Q4 `11552:1080`).

## 9 · Webinars hechos (dónde vive cada uno)

| Webinar | Figma WEBINARS | Slides / Nexus | Qué quedó |
|---|---|---|---|
| **CRM Q4 2026** (30/10, con la líder de CRM) | página `1874:2`; PPT `2055:3657`; ads por tema `1972:4142` | LP `lp.pxsol.com/webinar-crm` | Grilla de ads de referencia (4 temas × 6 formatos). Deck presentado desde Figma (§3b). |
| **Uruguay 2027** (estreno 04/12, con CIHTU) | página `2147:138`; ads `2387:951`, ads reviví `2416:206` | Slides en la carpeta de Drive del webinar; landing `/es-uy/webinar-temporada-2027` | Caso modelo del set completo. Consejos del invitado en UNA hoja al clic. |
| **VR Alquiler temporario 2027** (YOY Revenue × PAR) | página `2209:206`; difusión `2251:206`; landing `2320:207` | Slides y su backup en la carpeta de Drive del webinar | Estética VR clara (§7). |
| **Tendencias 2027 Argentina** (Pxsol + RevMates + BeRevvy + voz de cliente) | página `2237:883`; difusión `2282:350`; landing `2355:615` | Slides en la carpeta de Drive del webinar; landing como borrador en Nexus | Hoja de caso del invitado (§4b). Webinar grabado (§4c). |
| **Colombia 2027** (Pxsol + Siigo + Autocore) | página `2470:2417`; PPT `2470:2418`; difusión `2470:3340` | Carpeta de Drive del webinar | Tuteo y «alojamiento» (§8). |

Los mails de cada uno están en `MAILS.md` §10.

**Página `/es-ar/webinars`:** el rediseño de jul/2026 (hecho en HubSpot) se adaptó a Nexus el 26/10 en la carpeta `WEBINARS PAGINA` del proyecto (HTML sin HubL, 14 assets `webinars-*`, videos pasados de HEVC 4K a H.264 960 px con póster) y una versión «elevada» en `REDISEÑO elevado`. La fuente original (`webinars-2026.html`) no está commiteada. La carpeta pasa a Marketing, que la sube a Nexus; si va por Netlify, publica Diseño.

## Piezas «Es mañana» (10/12/2026)

Son parte fija del set de difusión de **todos** los webinars: feed 1080×1350 + story 1080×1920, el día anterior al estreno, con link a la **landing de inscripción**. Las «Es hoy» y las «Reviví» van con el link directo a YouTube.

- **Diseño variado, no un clon de «Es hoy» con otro texto.** Se mantienen fondo, halos, logo, pill («ES MAÑANA») y titular («Mañana: …»), y cambia el centro de la pieza:
  - el **día como numeral héroe** (Work Sans Light, rojo `#C00001`), divisor gris y a la derecha día de la semana / mes y año / bandera + hora;
  - una **fila de avatares encimados** con borde blanco + una línea «Moderador (Pxsol) con Empresa, Empresa y Empresa»;
  - abajo, un **objeto de calendario del webinar + uno de los recortes de la difusión**, con los globitos de canales, centrados como grupo.
- En la story se dejan ~260 px libres abajo para el sticker de link.
- Si no hay tiempo para variar: clonar las «Es hoy» y cambiar pill, titular («Hoy:» → «Mañana:», con `insertCharacters`/`deleteCharacters` para no perder la cursiva roja) y la fila de fecha.

