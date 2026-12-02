# Workflow RRSS: de la gráfica en Figma a la publicación programada

Flujo aprobado por Diseño el 30/11/2026, al cerrar diciembre de Pxsol Agencias. Vale para toda marca: Pxsol, Agencias, VR, Racimo.

**El orden no se saltea:** calendario → diseño en un frame → correcciones → motion → export → programación.

---

## 1. Calendario

- Cada pieza sale de un dato real. Puede ser una llamada del líder o el vendedor (Nexus › Llamadas, con `vozDelCliente`), un ticket o un pedido.
- Al lado de cada pieza va la cita textual que la justifica.
- Antes de reutilizar una gráfica, **preguntar si ya se publicó**. El cartel «No utilizados» de Figma no es confiable.
- El Registro de Nexus tampoco alcanza, porque no tiene lo que se publicó antes de que la cuenta pasara por Nexus.
- **Nunca repetir una foto ni un mockup ya publicado en redes** (13/11, para TODAS las marcas: Pxsol, VR, Agencias, Racimo). Cada foto y cada mockup (celular, notebook, recorte) sale una sola vez en el feed y en las stories de la marca, contando los meses anteriores.
  - Excepción: la versión FB y la IG de la *misma* pieza.
  - Se tolera, pero mejor evitarlo: que la foto de un AD o de una landing coincida con una de RRSS.
  - Antes de mostrar un mes, auditar en Figma los `imageHash` de todas las piezas visibles contra todas las secciones de RRSS ya publicadas, no sólo el mes anterior. Si una base de campaña trae foto o mockup puesto, se cambia.
  - Al derivar de una base, cambiar foto **y** mockup, no sólo el texto.
  - Si no se sabe si una foto interna de un carrusel ya salió, se le pregunta a Diseño.
  - Al cambiar una foto, mirar el encuadre: nada de personas cortadas sin cabeza.
- En piezas de un país, el copy de la publicación abre con el país y su bandera («🇨🇴 ¡Atención, Colombia!», 10/11).
- **El calendario se entrega como artifact** con poco texto arriba (hero de una línea, pilares y directo el calendario), el **preview de cada pieza adentro** y un visor grande para Marketing (12/11). Los MP4 viajan con la página por `files` (`prev/` 720 px y `prev/hd/` 1080, CRF 20 a 22, sin audio). Antes de publicar, correr el script con un DOM falso y abrir el artifact en Chrome (una `const` usada antes de declararse dejó la página sin meses).
- Si otra área ya tiene días fijos (los reels de Edición), se integran: sus días quedan y las piezas propias se corren (12/11).
- **División:** lo orgánico lo programa Diseño en Nexus; los ads los sube Paid Media, con su LEEME en la carpeta (24/11).

## 2. Diseño en Figma, todo en UN frame del mes

- Va una sección en la página de la marca, nombrada con el mes (por ejemplo `DICIEMBRE 2026 · RRSS <MARCA>`).
- Arriba lleva el **cuadro-calendario** con estas columnas: fecha, formato, pieza, por qué (con la cita), y cómo se programa.
- Debajo va una subsección por fecha, con su nombre: `MIÉ 02/12 · STORY con ENCUESTA · «…»`.
- **Stories con sticker:** se diseñan dos versiones, FB arriba y IG abajo.
  - La de FB lleva botón y nada de sticker.
  - La de IG va sin botón, con una guía punteada que marca dónde irá el sticker.
- Guías (zona segura, sticker): capas `GUÍA — …`. **Nunca se exportan.**
- Las reglas de diseño siguen siendo las de siempre. Algunas que se repiten:
  - Nunca una pantalla de celular vacía: o mockup propio, o celular de dorso con tarjetas.
  - Nada en blanco: ni portapapeles, ni etiquetas, ni hojas.
  - Fotos candid, nada de modelo de stock.
  - Ningún fundido encima de un mockup.
  - Cada placa lleva algo gráfico o emocional.
  - Pasar `NO-MUY-IA.md` antes de mostrar.
- **Fotos de Figma AI:** salen a 1024 px en 4:5 y 864 px en 9:16, así que en stories quedan al ×1,25. Si se ven blandas, cambiarlas por fotos reales (16/11). Antes de usar una foto generada, revisarla entera: la del huésped en la puerta (GRÁFICAS DE PRODUCTOS `2873:1765`) salió **sin cabeza** y no se usa nunca.
- **La URL nunca va escrita en la story** (10/11: «esto va en el link de la storie, no en la storie, nunca»). Se deja libre la zona del sticker con su guía apagable, y la URL va en el COPY .txt y en la nota de programación. Antes de exportar, buscar `.com`, `www.` o `http` en los textos del lote. Las barras de dirección dentro de mockups sí pueden llevar URL.

### Carruseles

- **Carrusel continuo (02/12):** se diseña como UN panorama (ancho = placas × 1440) sobre una cuadrícula de columnas, y después se corta en placas. Elementos que cruzan los bordes (pantalla, recorte, objeto, gráfica) para que el deslizar sea natural; nada de «Deslizá →». Un símbolo que apele a lo emocional y recorra todo el carrusel. Funcional y lindo de ver.

- **Una composición distinta por placa**, sobre una cuadrícula imaginaria (13/11: «le falta diseño, están todas hechas con la misma plantilla»). Variantes aprobadas en VR:
  - foto arriba, texto abajo y el objeto apoyado en el borde de la foto;
  - foto a sangre, bloque sólido arriba a la izquierda con el texto y objeto abajo a la derecha;
  - todo centrado, foto abajo y el objeto montado sobre el borde;
  - dividida: foto a la izquierda en todo el alto, texto a la derecha y objeto cruzando el corte;
  - foto arriba, bloque oscuro abajo y objeto flotando sobre la foto.
- **Siempre gráfica:** foto real, recorte o mockup, además del objeto UI en vector. Si la foto termina a mitad de la pieza, que un objeto o bloque la pise. Textos dentro de objetos ≥ 24 px. Todo el contenido por encima de 1154 px en 4:5.
- **En VR:** arquitectura, luz, ángulos, sombras de personas y de plantas (banco de fotos en GRÁFICAS DE PRODUCTOS › ✅ VACATION RENTAL). Se le habla **al encargado** que administra unidades de varios dueños, nunca a «tu cabaña». Marca ficticia de mockups: «Mirador · Departamentos temporarios», mirador.com.ar.
- **CTA sólo en la última placa** (13/11/2026, carrusel VR del 09/12: «saqué los cta de los demás slides y lo dejé en el último»). Las anteriores llevan sólo la flecha de deslizar. Si una base trae CTA en todas, se saca de las intermedias **antes** de mostrar, así no hay que reemplazar nada ya programado. ⚠️ Choca con una regla anterior («carruseles orgánicos NO llevan CTA, ni en la última», oct 2026): esta es más nueva.
- Partir siempre de la última versión que dejó Diseño.

### Placas de búsqueda laboral e institucionales (LinkedIn)

Receta aprobada con las placas BDR Full Cycle (14/10). Las publica Marketing.
- **Sólo en claro** (06/11: «saquemos las variantes oscuras»). Vale para búsquedas, institucionales y RRHH. Si piden variantes, 3 claras con diseños distintos.
- **Formatos:** los 3 de LinkedIn, 1:1 1200×1200, 4:5 1080×1350 y 1,91:1 1200×627. Una sola placa aunque sean varios países, con los países en la pill.
- **Lo que la hizo gráfica:** una foto del equipo con chomba Pxsol en tarjeta con radio 40 y una pill blanca sólida mordiendo el borde. **Que se vean las caras** (15/10).
- Titular en **Regular, más grande, sin negrita** (06/11), con el puesto en itálica. La bajada le habla al perfil buscado («¿Vendiste software hotelero?…»), después la modalidad en gris y el recorrido del puesto en medallones Lucide con el último en rojo. En 1,91:1 el recorrido no entra legible y se saca.
- **CTA:** «Enviá tu CV a» + el mail de búsquedas de Pxsol, nunca «Postulate» ni link. Búsqueda interna: CTA al mail de quien recibe y la fecha límite, 4:5, cada vertical con el color de su producto.

## 2b. Zonas seguras de video vertical

- **Capa guía «ZONA SEGURA» apagable** en todo video vertical: se revisa con la guía prendida y se apaga al entregar (20/10: «me gusta que ponga grillas de zona segura y después las saque»). Sumar también la retícula de márgenes como guía.
- **Reels + Shorts (2160×3840):** 480 arriba, 900 abajo, 120 a la izquierda, 280 a la derecha.
- **El titular no va arriba de todo** (13/11): arranca en el **~20 % del alto (≥ 760 px en 4K)**. El feed recorta el 9:16 a 4:5 (se pierden ~570 px arriba y abajo en 4K): todo el contenido va dentro de ese recorte y por encima del caption (≤ 2940 px). Revisar con la guía y con el recorte 4:5.
- **TikTok (2160×3840):** 320 arriba, 960 abajo, 240 a la derecha, 120 a la izquierda.

### Carrusel a TikTok (receta del 27/10, carrusel B del webinar CRM)

Nexus no publica carruseles en TikTok: se pasa a un video 9:16 4K «nativo de TikTok».
- **Fuente 4K real:** `export_video` de cada slide con `WIDTH 2160`; nunca estirar los MP4 de 1080.
- **Slides completas, nunca cortadas ni difuminadas** («no me gusta que abajo se corten las placas… ni los difuminados raros»). En Figma se duplica cada slide como versión 9:16 con `resizeWithoutConstraints`, se corren todos los hijos para que el contenido quede en la zona segura y se estira el fondo a todo el frame. Los objetos a sangre aparecen enteros. Nada de fondo desenfocado, máscaras ni reflejos.
- **Al compás:** BPM y tonalidad con librosa; arrancar un compás antes del drop; cada slide entra deslizando y termina en el tiempo fuerte, con un golpe de zoom de 3,5 %.
- **Recurso viral con información:** un checklist arriba que se marca slide a slide (no adorno).
- **Sonido:** efectos sintetizados afinados en la tonalidad del tema, mezcla −14 LUFS, pico < −1 dBFS, AAC 320k, BT.709.
- **Caracteres especiales (✦, ★, →) en textos:** el exportador de Figma tarda en cargar la fuente de respaldo y el glifo falta en los primeros segundos. Reemplazarlos por un vector antes de exportar.

## 3. Esperar correcciones

- **No se anima ni se exporta nada sin el OK sobre la pieza final en Figma.**
- La persona retoca a mano. Antes de seguir, **leer su versión** y no pisar sus ajustes.

## 4. Motion «ultra pro»

- **Regla de oro (02/12): siempre que la red lo permita, se anima.** No hace falta que lo pidan. Por red:

  | Pieza | Instagram | Facebook | LinkedIn |
|---|---|---|---|
  | Carrusel | **MP4 por placa, con motion** | PNG (Nexus acepta un solo video o un carrusel de imágenes) | PNG |
  | Story | **MP4 con motion** | MP4 con motion (si no lleva sticker) | no publica stories |
  | Placa sola | PNG (con motion se vuelve reel) | PNG | PNG |

- El nivel es «re contra pro»: el que demuestra oficio en Figma Motion, siguiendo las reglas de esta sección.
- **Placa SOLA en el feed = PNG, sin motion.** Si va con motion, Instagram la toma como reel.
- Llevan motion las **stories y los carruseles**.
- Difusión de webinars (feed 10 s y carrusel 8 s, con logos en órbita): `figma-motion-difusion-webinar.js` (02/12). Ver `WEBINARS.md` §0.5.
- Motor: `sistema-pxsol/herramientas/figma-motion-pro-agencias.js` (o `figma-motion-pro-vr.js` para VR). Lo que hace:
  - cada línea sube desde su máscara;
  - el pill entra con pop;
  - los resaltes tienen shimmer;
  - las tarjetas se arman por dentro en secuencia;
  - la lista sigue al recorte;
  - la flecha empuja y el CTA se presiona a los 4,6 s;
  - al final, salida inversa para que el loop cierre.
- Fotos, paneles y logo quedan quietos.
- Duraciones: stories 10 s, slides de carrusel 8 s.
- La **portada** del carrusel se ve completa desde el cuadro 0 y sólo tiene vida: flecha, ping y shimmer.
- Antes de exportar todo: un `export_video` de prueba y una hoja de cuadros (0 / 1 / 2,5 / 5 s).

## 5. Export para el gestor de Nexus

- Video: `export_video` de Figma a 1×, 30 fps, calidad alta. Después, bajar a **1080 con lanczos y BT.709 etiquetado**. Es `sistema-pxsol/herramientas/figma-mp4-a-709.sh` con `scale=1080:-2:flags=lanczos` adelante.
- PNG: a 1080 × 1350 (o 1080 × 1920) en **RGB con perfil sRGB**.
- Carpeta del proyecto: `<MARCA> · RRSS <MES> · PARA NEXUS\<dd-mm DÍA · FORMATO · título>\`, con un `COPY.txt` por pieza y un archivo con todos los copies con emojis.
- **El TXT para programar** lleva por pieza: nombre, copy por red y **texto alternativo** (06/11).
- **Artifact de copies** (para quien publica): cada ficha muestra **la carpeta** y **la lista exacta de archivos** de ese posteo, sobre todo en carruseles (27/10: quien publicaba no sabía qué copy iba con qué archivo).
- Si la marca publica en LinkedIn, el **carrusel va como PDF** (VR, 13/11).
- Pasar `sistema-pxsol/herramientas/verificar-lote.sh <carpeta>` y que dé 0 a revisar.

## 6. Programar en Nexus › Marketing › Redes sociales

**Qué se sube a cada red:**

| Pieza | Cómo se programa |
|---|---|
| Placa sola | FB + IG en **una** publicación, PNG |
| Carrusel | IG con los MP4, **subidos de a uno** para que quede el orden; FB aparte con los PNG |
| Story sin sticker | FB + IG juntas (o FB sola si la IG lleva sticker) |
| **Story IG con link, encuesta o cualquier sticker** | **NO se programa**: ver abajo |

**Datos fijos:** horario de feed entre 11 y 13 (12:00) y stories a las 11:30. Copy con emojis, CTA y hashtags de la marca. Tipo de contenido y producto cargados.

### Stories IG con CTA o sticker: se dejan ABIERTAS

1. Se abre una pestaña por story y se carga cuenta (solo IG), fecha y hora.
2. Se cargan los stickers ya completos:
   - Encuesta: pregunta, opciones y color negro.
   - Link: URL con UTM, texto del CTA y diseño Negro.
   - **Siempre en negro y celeste.**
3. **El video se sube AL FINAL.** Con video en la vista previa, Chrome se cuelga.
4. **No se toca «Revisar y programar».**
5. **Se avisa a quien programa:** qué story es, qué stickers lleva y dónde conviene ubicarlos. Nexus los pone uno arriba del otro, al 30 % y al 42 % de alto: hay que bajarlos a una zona libre, que no se toquen entre sí ni con el titular. Quien programa los acomoda en pantalla y programa.

**Por qué:** cada error, edición o borrado de una story abre una tarea urgente de Storrito, y esa tarea le descuenta comisión a quien la programó.

- **Stickers que no funcionan en una cuenta:** en la cuenta de Instagram de Pxsol VR **no se ofrece el quiz** (la story queda FALLIDA y abre una tarea de Storrito, 13/11). Funcionan la encuesta y el link. Pregunta, slider y cuenta regresiva no están probados: no usarlos sin confirmarlo antes con Diseño.
- **Facebook no tiene encuestas:** la story con encuesta va sólo a IG (20/11).
- Los stickers se pueden **achicar** (Achicar / Agrandar en su barrita, de a 10 %) para que no tapen la gráfica. La encuesta tampoco puede tapar la gráfica (17/11).
- El link no baja de left 4 % (el límite se calcula con el tamaño al 100 %). Si el logo está abajo a la derecha y lo roza, apilar los dos centrados arriba: encuesta al 70 % y link al 60 %.
- La barra de un sticker (Achicar, Agrandar, Girar) aparece ~34 px arriba del pill y puede tapar el de otro sticker: mover el primero un momento, tocar el segundo y devolver el primero (18/11).
- **No abrir editores de stories en bucle por JS:** el renderer se colgó (17/11).
- **Una story ya publicada no admite sumarle un sticker:** hay que volver a subirla y borrar la otra (12/11).
- **Leer los stickers de una story programada sin tocar:** Historias › «Editar» › leer en el DOM (`[style*=left][style*=%]`) › «Salir». Nunca «Guardar borrador» ni «Eliminar». De a una (18/11).
- Si llega una tarea de Storrito o de «No salió», seguir §6b.

### Gotchas de Nexus

- **Cambiar una placa del medio de un carrusel ya programado** (02/12): el archivo nuevo se suma al final. Sacar con la X del thumbnail (hover) desde la última hasta la que cambia, subir de nuevo en orden y «Guardar cambios». Verificar el orden por el nombre de los archivos y que la fecha y la hora sigan iguales.
- **Subir archivos desde un navegador automatizado:** sólo acepta archivos que la sesión puede leer: copiarlos antes a la carpeta temporal de la sesión.
- **El copy no entra tipeando:** cargarlo con el setter nativo del textarea + evento `input` (igual fecha, hora y selects).

- **Nunca editar ni borrar** algo ya programado. Si quedó mal, se avisa y se decide con quien lo programó.
- «Revisar y programar» programa directo. Después hay que esperar unos 10 s y **leer la lista antes de reintentar**, para no duplicar.
- `Server Action … was not found`: Nexus desplegó en el medio y la publicación no se guardó. Recargar y revisar.
- «Hay una versión nueva. Actualizar»: no tocarlo con un formulario abierto, porque se pierde.
- El error «.map» al guardar una story guarda igual. Revisar la lista.
- En Chrome, las capturas pueden fallar por otra extensión. En ese caso se trabaja por DOM: cuentas seleccionadas = `bg-[#1C1D26]`.
- **Una story = un archivo por publicación** (20/11). Nunca dos archivos como «diapositivas» en la misma story: la previsualización no se ve.
- **Carrusel:** MP4 sólo en IG; FB lleva el mismo carrusel en PNG, en otra publicación. En una secuencia de stories, el sticker de link va en la **última** (11/11).
- Si una story con sticker de link no sale en Facebook (pasó el 29/10), es lo esperable: FB parece no publicar stories con sticker de enlace. Revisarla después de publicar.
- **Antes de programar un sticker de link, abrir el link y verificar que responda.** El 25/11 la story del kit de Black Friday salió con un link a una landing sin publicar (404).
- **Reemplazar el archivo de una story ya programada** hace que Storrito cancele la vieja y Nexus abra una tarea de «historia que no salió» (10/11, VR). No es un error real: confirmar en Nexus › Marketing › RRSS que la nueva está programada y cerrar la tarea con una explicación corta. Avisar antes del reemplazo y hacerlo con tiempo. Si el reemplazo lo pidió diseño, se deja en la tarea un comentario con el motivo (texto confirmado con Diseño) para que Marketing la cierre: p. ej. «Reemplazo pedido por diseño: … No es un error de programación, se puede cerrar.» (16/11). El feed no pasa por Storrito (16/11, reemplazo del carrusel VR sin tarea). Se vio sólo en las cuentas de Pxsol VR, pero conviene no reemplazar stories programadas en ninguna.
- **Una alerta de Storrito puede ser de una publicación que ya se borró** (29/10): antes de rehacer archivos, fijarse si sigue existiendo.
- **Stories de Pxsol VR:** una vez publicadas, Marketing las elimina para que Storrito no mande alerta (18/11).
- **Carrusel IG fallido** (18/11, «fetch failed» con Instagram): se armó una **publicación nueva** igual, sólo IG. Antes, revisar si el FB salió, para no repetirlo. FB no acepta 6 videos: va con PNG. **Desde el 02/12 alcanza con reprogramar la fallida** (abrirla, cambiar la hora y «Guardar cambios»): el carrusel VR de IG y FB salió así. Ver §6b.
- **Después de cada horario programado, revisar el Registro de Nexus**: la conexión de la cuenta de Pxsol con Meta dio «fetch failed» varias veces (25/11).

## 6b. Alertas «No salió» (publicaciones, stories y mails) · 02/12/2026

Nexus › Marketing › Tareas, proyecto **🚨 Alertas de redes y correos**. El conector MCP de Nexus **no ve** estas tareas ni el módulo de redes: se trabaja desde el navegador.

**1. Leer la tarea antes de tocar nada.** En la descripción, «Lo cargó:» dice quién la subió. Si no le corresponde a quien la está mirando, no se toca: se avisa a quien la cargó.

**2. Publicaciones y stories propias**
- **Si fue un corte** (Storrito, «fetch failed», `ETIMEDOUT`): en Marketing › Redes sociales › vista **Lista**, abrir la fallida (estado «Fallido»), cambiar **sólo la hora** y «Guardar cambios». No se arma una publicación nueva ni se toca el copy ni los archivos.
- **Si no sale por algo que hay que corregir** (sticker no soportado, link roto, formato): primero corregir y recién después reprogramar.
- **Hora: siempre POSTERIOR al momento en que se reprograma, unos 20 min después**, para llegar a chequear que salga. Si son IG y FB de la misma pieza, separarlas 2 min (p. ej. 12:20 y 12:22).
- **Cuando salen** (en la lista figuran «Publicado»): captura de la lista donde se vea «Publicado» y, en **cada** tarea, un comentario con la captura y una sola línea, etiquetando con la mención de Nexus a quien lidera Marketing: «se cortó la conexión con Instagram, se volvió a programar y ya salió ✅». Nada más. Después, Estado › **En revisión**.

**3. Mails** (Marketing no viene incluido en la tarea)
- Comentario con un **diagnóstico corto**: qué falló y qué haría falta (p. ej. «el contacto tiene mal el mail, habría que corregirlo en Contactos»). Liviano, sin sermón.
- Etiquetar a quien lidera Marketing en ese comentario y pasar la tarea a **En revisión**.
- **No se tocan contactos** ni esas configuraciones desde Diseño: sólo se diagnostica y se deriva.

## 7. Cierre

- Releer la lista del mes filtrada por marca: todo en «Programado», sin duplicados.
- Pasar lo que quede por validar con el líder (datos del producto, permisos de testimonio).
- Registrar dónde quedaron los archivos.

## 8. Plantillas automáticas de mejoras (30/11/2026)

Stories y feed que se publican solos con las 3 últimas mejoras por producto. Masters en Figma Q4 `wJbh0ttJpdRvcx6RTsTBr4`, página «🆕 PLANTILLAS MEJORAS · HOTELES Y VR» `12032:8` (v2: Hoteles `12041:140/183/225/270`, VR `12042:140/187/233/282`; variantes de 1 y 2 mejoras en `12079:140`; bancos de íconos `12032:9` y `12033:8`; recortes `12040:166` y `12040:167`). Las genera una página interna con JS en Nexus.
- **El título de la mejora se ve SIEMPRE completo, nunca con «…»** (30/11): hasta 40 caracteres en 2 renglones. Si el aviso trae uno más largo, «título para redes» ≤ 40 sugerido por IA y editable; si no hay uno válido, no se publica. Sólo la descripción puede cortarse, como último recurso.
- **Los textos salen del AVISO de mejora** (título + resumen), **nunca del título del ticket**, que trae nombres de hoteles.
- **Sin fotos que se repitan semana a semana:** rota el banco de íconos (Hoteles por producto, VR por módulo).
- Menos de 3 mejoras: con 2, letra e íconos un escalón más grandes; con 1, destacada con el ícono arriba.
- Mejoras de «plataforma»: colores de Pxsol Hoteles, medallón tinta `#000017` con el isotipo y etiqueta «GENERAL» en rojo.
- Medallones planos en el tono oscuro de la rampa del producto (el mismo color que la etiqueta). Sin viudas ni palabras cortadas.
- **VR: nada de atardeceres cálidos** (blancos, verdes, agua turquesa); **nada de vistas aéreas ni isométricas** de edificios («casa de muñecas»): fachada de frente a la altura del ojo. **En VR, la foto termina justo en la línea de la banda**, sin solaparse ni sombra.
- Stickers en la valija: «muy IA».
- rembg se come el vidrio de una baranda: en ese caso, foto en vez de recorte.
- En Figma, si las instancias de foto tienen el fill overrideado, al cambiar la imagen del componente hay que resetearlo.
- Mockups de las plantillas: `REGLAS-DE-ORO.md` §3.13.
