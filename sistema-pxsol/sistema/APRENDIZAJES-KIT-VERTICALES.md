# Aprendizajes del kit por vertical (Q4 2026)

Registro vivo de lo aprobado por Diseño en el kit de cada vertical. Complementa `tokens.md` y `MIRADA-SIMBOLICA.md`.
Qué se entregó en cada kit y dónde vive: `KITS-Q4.md`. Reglas de brochures: `BROCHURES.md`. Pxsol IA: `PXSOL-IA.md`.

## Forma de trabajar (vale para todos los kits)
- **Los ajustes a mano de Diseño se aceptan, se aprenden y se anotan.** Mandan y no se pisan.
- **Todo pasa revisión antes de exportarse.** Se trabaja en Figma (también el motion) y no se exportan MP4 ni PDF hasta que se pidan.
- **Antes de pedir material, buscarlo:** en el repo (Navegador PMS, `sistema-pxsol/pantallas/`), en el Figma o en un Jam. Pedir capturas que ya están disponibles es un error.
- **No sumar al alcance lo que el líder sólo mencionó** (el webinar de Channel lo hacen otros equipos). Ante la duda, preguntar antes de diseñar.
- **Datos que contradicen:** se anotan y se pregunta al líder; no se concilian a ojo. Lo dudoso no se publica.
- **Fechas sin confirmar:** nunca «XX». Va la X de Pxsol en blanco + «Llega muy pronto» y la etiqueta PENDIENTE.
- **Links ya enviados no se mueven** (17/11): en Drive se sube una versión nueva del mismo archivo; en Nexus se edita el mismo borrador.

## 16/10/2026 · Channel Manager

**Mensaje**
- **El beneficio tiene que quedar explícito.** Una pregunta-problema sola («¿cuál vende menos?») no alcanza: se completa con para qué sirve saberlo («*Ahí hay reservas por ganar.*»).
- Viralizador (primer kit): gancho entero legible en los primeros 3 s · una sola idea por video (nada de «Novedad 1/2/3») · no prometer resultados sin dato («más reservas») · el beneficio, una sola vez.

**Diseño**
- **Logos siempre**, nunca nombres de canales escritos. Si faltan, se bajan de la fuente oficial y se suman a `sistema-pxsol/marca/logos-terceros/` con su procedencia.
- **Órbitas punteadas sutiles** en vez de medias lunas de color (la media luna se borró: «nada que ver con Pxsol»).
- Landing = **brochure digital actualizable**: fondo continuo, cada sección en una pantalla, tarjetas con motion chico, número fuerte en tarjeta «cara».
- Capturas de un hotel cliente: se cambia el nombre por uno ficticio («Hotel Bariloche»), no se pide cuenta demo.

**Datos de producto validados por el liderazgo de Channel (20 y 27/10)** · valen para cualquier pieza de Channel
- **Fuera:** Hostelworld (nicho hostels) y Free Links (es de Studio/Google, entra por el Motor).
- **«Acuerdos con agencias» con tarifa y comisión es del MOTOR**, no de Channel. En Channel sólo existe **Pxsol B2B** (banco de camas) como una conexión más, igual que Booking. **GDS Xenia es otra conexión, con contrato aparte** (vende de todo, a agencias y corporativos).
- **Proveedores nunca se nombran** («al hotel no le importa qué proveedor hay atrás»): nada de «vía RoomCloud».
- **El mapeo es manual con sugerencias de IA** en todos los canales autogestionables: «Mapeo asistido con IA · La IA sugiere el mapeo. Vos revisás y aceptás». Nunca «sin mapeo manual».
- «Usado completo» le sonaba raro: **«Aprovechado al máximo»**.
- Canales que pocos aprovechan: HyperGuest, Hotelbeds, Vrbo, Amichi, Almundo, PriceTravel.
- Mails de adopción **en positivo**: nada de «canales en tu plan que todavía no conectaste» (el hotel siente que paga de más). Se dice «canales que venden en tu destino, más distribución = más ventas».
- Worldspan y Pegasus no tienen logo oficial vigente (Worldspan es Travelport desde 2007; Pegasus hoy es Cendyn). Al 27/10 se decidió esperar la confirmación de Channel: van como chips de texto.

**Motion y video**
- Funciona muy bien el motion **modo interfaz**: un cursor que hace hover o clic y las cosas pasan como consecuencia (la etiqueta cambia de problema a beneficio, los checks llegan de a uno).
- Claude Design: pedir «video animado con línea de tiempo, no storyboard». Pantallas que todavía no existen: sobre el chrome real, como componentes «PROVISORIA ·» con etiqueta apagable, y se declara al entregar.
- **Audio derivado de la música elegida:** BPM y tonalidad (librosa), corte en un downbeat con la subida donde entra el producto, efectos afinados en su escala. El audio se pone al exportar.
- Referencias de YouTube: bajar el storyboard (`yt_dlp`, formatos `sb*`) para ver el estilo antes de recomendar.

## 19/10/2026 · Motor de Reservas + PxsolPay

- **Brochures viejos:** de ellos se toma la **información**, no la estética. Siempre legibilidad y contraste.
- **Tipografía:**
  - H1 en Work Sans **Light**, grande y en 2 líneas largas.
  - Énfasis en itálica o remarcado (#FCE2E3), variando el recurso.
  - Cuerpo en `#2B2B33`.
- **Proveedores juntos** (tablas, tarjetas): **sólo isotipos** (`sistema-pxsol/marca/logos-terceros/listos/isotipos/`).
- **Países:** círculo con los colores de la bandera junto al nombre.
- **Listas:** ícono Lucide de 28 px, trazo 1,5, rojo, sin medallón y con significado. Nunca «›» ni números.
- **Portadas:** el mockup es protagonista y hay un objeto por novedad.
- **Recortes generados:** sólo los aprobados (tarjetero de cuero con Visa black). Nada de llaves ni objetos sumados sin pedido. Receta en `BROCHURES.md` §6.
- **NUNCA escribir «Pxsol» como texto en una pantalla armada** (19/10, tablet de RMS: «¿qué es estooo?»). En los headers va el **logo real clonado** (blanco sobre oscuro, `1318:220` sobre claro) y al lado el nombre del producto.
- **Pantallas que no existen:** se arman en Figma en el estilo del PMS, con hoteles ficticios (Las Acacias, Casa Bruma) y la moneda del país, planas en un marco «PENDIENTE MOKKER». Diseño las pasa por Mokker.
- **Pantallas para la notebook de Mokker: 1512×982** («las pantallas le quedan grandes a la notebook»). Desde el Navegador PMS: canvas a 1920×1247 y Playwright a DPR 1,575 → 3024×1964. Celular: 393×852. **El iPad Pro de Mokker es VERTICAL (1032×1376).**
- **Pago del huésped = hacer un pago** (checkout con botón «Pagar»), no un QR de cobro.
- **Tarjetas de crédito generadas** con datos ficticios coherentes con las pantallas del kit. Una tarjeta lisa «no convence».
- **Motion nativo de Figma, loop de 12 s:**
  - el texto entra con fade + 8 px, escalonado como en el playbook
  - los elementos **salen de la pantalla** del mockup (desde su centro, escala 0,55 → 1, con rebote suave) y vuelven a entrar al final
  - mockups y halos, quietos
  - `SCALE_XY` lleva valores VECTOR
- **Landing «brochure digital»:** hero con dos tarjetas para elegir el producto, selector flotante y comparador vivo por país. La referencia está en la carpeta del proyecto «MOTOR Y PAY - LANDING Q4», subcarpeta `landing/`.

### Landing y videos (19/10, tarde)
- **Landing:** las pantallas que se relacionan van **juntas**, una sale de la otra (rebote suave, una sola vez).
  - Las capturas con marco o sombra horneados se recortan a la pantalla limpia.
  - Las pantallas de producto van grandes y centradas respecto del texto.
- **Guiones de video:** pasan por el viralizador.
  - Gancho con el dolor concreto.
  - Escenas descritas en oraciones completas.
  - Placa final **con una acción escrita** («Hablá con tu asesor comercial» / «Activalo en …»).
- **Videos de Claude Design:** uno por producto y tema, en páginas distintas.
  - Cada uno con su propio lenguaje para que no parezcan la misma plantilla: Channel = texto que se escribe y órbitas · Motor = cámara que viaja y foco, del grafito al claro · Pay = plano continuo que sigue el dinero, con estados de color.
  - Se avisa qué pantallas faltan en el Navegador PMS y se mandan referencias.

## 19/10/2026 · Motion nativo y entrega a pauta y Nexus (webinar CRM, 43 piezas)
- **Antes de animar, preguntar por dónde se publica.** Por Nexus, Instagram toma la portada del cuadro 0 del feed y del slide 1 del carrusel. Esas piezas van con **loop sin actos** (playbook §2.4): todo visible en t = 0 y sólo latidos y brillos de a uno. Las stories y los slides internos sí llevan entrada.
- **Motion en serie con un solo script.** Las capas se clasifican por nombre y se anima en orden de lectura (por y). Quedan quietos los fondos, mockups, órbitas, objetos de atrás y todo lo que cruza slides.
  - Notificaciones y consultas **caen**; tarjetas y objetos escalan 0,92 → 1.
  - El foco necesita un `LAYER_BLUR` de radio 0 agregado a la capa, y se anima ese índice.
  - La opacidad de destino es la propia de la capa, no 1.
  - El último secundario nunca coincide con el CTA.
- **Color: Figma exporta en BT.601 de rango TV y sin etiquetar** (medido contra el PNG). Antes de entregar, convertir a BT.709 y etiquetar: `scale=in_color_matrix=bt601:in_range=tv:out_color_matrix=bt709:out_range=tv` + `colorprim/transfer/colormatrix=bt709` + `-movflags +faststart`.
- **Medidas de entrega.**
  - Ads de Meta: nativo 1440 y crf 14.
  - Nexus: 1080×1350 y 1080×1920 exactos, sin rotación, crf 16.
  - **ChatGPT Ads 1200×1200** (desde 26/10/2026): formato extra en todo set, siempre estático y **sin texto**: logo Pxsol grande (≈ 26 % del lado) **sin la X roja** (blanco 100 o negro 100; 03/11, por problemas de aprobación) y 2 o 3 formas grandes de la variante. Título 16 a 24 y descripción 32 a 48 caracteres en la tarjeta. Receta completa en `ADS.md` §6. (La primera receta del 26/10, «un solo titular enorme», se descartó ese mismo día: a ~76 px no se lee.)
  - **Google Ads (corregido 27/10):** los espacios de IMAGEN (1200×1200, 1200×628, 960×1200, 1200×1500) van en PNG. **PMax y Demand Gen SÍ llevan video** (MP4 de 10 a 60 s en 16:9, 1:1 o 9:16, por canal de YouTube). El story 9:16 sirve como video vertical de PMax. Ver `EXPORT-ADS-Y-COLOR.md` §3. (Superada la línea vieja «Google Ads no acepta MP4».)
- **El 1200×628 «pixelado» es el reproductor:** en pantalla grande agranda el apaisado casi al doble, mientras que los verticales se achican. El archivo está bien. Para YouTube se exporta al doble (2880×1508).
- `get_screenshot` da el estado base, no el de la timeline: sirve como PNG estático. Para 628 exacto se renderiza a 1200 de ancho (sale 629) y se recorta 1 px.
- Sin motion: portadas de YouTube y blog, banner de firma.

## 19/10/2026 · RMS + Huésped+ + POS

- **Landing de 3 productos** (carpeta del proyecto «RMS HUESPED POS - LANDING Q4», subcarpeta `landing/`):
  - orden por prioridad del líder
  - un bloque oscuro Enterprise por producto
  - puentes entre productos

  Devolución: «bastante simple, los motions no son tan pro». La próxima tiene que subir la ambición del motion dentro de tokens.md.
- **Lanzamiento por producto:** placa 4:5 con motion de 12 s, frame GIF de 1040×720 para el mail (loop de 7 s, export a 520 px) y mail de 600 px con remitente de persona.
  - Composiciones variadas entre productos.
  - Un recorte simbólico por pieza: taza, campana de room service, valija.
- **Pantallas inexistentes** (la Mozos App): se arman en el estilo del PMS con los datos de ejemplo del kit y se pasan por Mokker.
- **Recorte de fondos:** rembg nunca sobre capturas de UI ni notebooks con fondo blanco (vuelve translúcida la pantalla). Para fondos lisos, flood-fill desde los bordes (scipy `ndimage.label`) con alfa = 255 − min(RGB) sólo en esa región, y desvanecer 60 px en los bordes. Guardar el original antes de pisarlo.
- **Datos coherentes en todo el kit:** la misma historia en placa, mail, brochure y video (todos ficticios: Mesa 4 · $ 40.800 · Hab. 402 · huésped y mozo con nombres inventados · Reserva #48213; USD 42 → 55 en RMS; código ATH4345 · Hab. 2E en Huésped+). Un dato que no coincide con el resto (la tarjeta de tarifa de la landing) no se usa en el video.
- **Remitente** con nombre de persona y sin «marketing» («[Nombre] de Pxsol»). CTA de upsell Enterprise: «Hablar con mi asesor»; de producto nuevo: «Quiero verlo en mi hotel».
- **Mockups chicos o con sombra rota se notan enseguida:** revisar cada imagen en la captura a tamaño real.
- **Landing:** refrescar ScrollTrigger y Lenis cuando cargan las imágenes lazy. Una regla más específica pisa la del media query: repetirla adentro del `@media`.
- `generate_image` deja el frame en la página COVER: borrarlo después.

## 20/10/2026 · Videos de adopción (RMS, Huésped+)
- **Orden:** primero el producto que más importa al líder. **Todas las pantallas en versión CELULAR**, también en el 16:9, respetando las zonas seguras de Reels y Shorts (en 4K: arriba 440, abajo 840, izquierda 120, derecha 240).
- **Viralizador:** ~3 palabras por segundo de lectura; ninguna frase visible menos de lo que lleva leerla. Gancho corto (9 palabras, 4 s) y el dato entra DESPUÉS del titular. Globos de chat cada 1,5 a 2 s, acumulados.
- No repetir el mismo beneficio con otras palabras en escenas distintas.
- En adopción, decirle al cliente que **ya lo tiene** («Ya lo tenés en Huésped+») y que el CTA nombre **dónde se hace** (ruta del menú). Si la ruta no está confirmada, va como PENDIENTE en capa aparte y se pregunta.
- El cierre, quieto y entero: ≥4,5 s si la frase pasa de 10 palabras. Pantalla de bienvenida de una app: 2 s completos.
- Lo que hizo a RMS «el de mejor narrativa»: el precio como hilo (42 → chat → grilla → canales), luz de la mañana con planos y foco, número héroe con odómetro de hora.

## 30/10/2026 · Video de Ads
- **Nada temático de estación** (pileta): que sirva todo el año.
- El mismo encuadre en todas las escenas, con el celular cortado, lo vuelve «chato, sin storytelling». Funcionó una historia (la de una huésped) contada con búsquedas y etiquetas de día y hora, con el anuncio que sale de la pantalla y pantalla partida huésped ↔ hotel.

## 03/11/2026 · Casos de éxito (orgánicos), campaña con un socio (Despegar 0 %) y video inmersivo
(traído a mano de la rama `aprendizajes-03-11`, commit 78a454d, que no se había mergeado; lo que ya estaba en otros archivos se dejó afuera)

**Orgánicos de casos de éxito (Ghilén)**
- **«CASO DE ÉXITO» bien notorio** + un **dato, testimonio o mockup**. Si no, «parece una placa más».
- Nunca negro ni grafito plano: siempre **degradé con halos ≤ 25 %**. El logo del cliente tiene que verse claro.
- **El post de feed se ve completo desde el cuadro 1.** El motion es fino, pero notorio; en stories puede entrar de a partes.
- No pueden parecer hechas con la plantilla de los ads: cada pieza orgánica tiene su propia composición.

**Campaña con un socio (Despegar · Channel Enterprise)**
- **Los titulares y las palabras salen del doc de quien pide** (Marketing). No se reescriben.
- **Una variante, un objeto**: V1 = pase de embarque, V2 = ventanilla gigante (el 0 es la ventanilla), V3 = la forma del isotipo del socio usada como ventana (sistema del socio + sistema de Pxsol). Si dos variantes se parecen, se rehace una.
- El número es el héroe, pero tiene que ser **parte del diseño** (el 0 = la ventanilla, con una foto adentro), no un número plano. El «%» va en tinta, no en rojo.
- El socio tiene que aprobar todo: se arma la vitrina completa (ads en columnas por variante, orgánicos, stories, reel, mails y landing), con los «A CONFIRMAR» a la vista.
- **Zona segura:** el texto no se amontona arriba; los elementos importantes terminan antes del 82 % del alto en 4:5 y en story.
- Logos en el mismo modo y ChatGPT Ads sin la X roja: `logos-terceros.md` §1b y `ADS.md` §6.

**Landing de campaña** (referencia completa en `LANDINGS.md` §7)
- Hero con el número-símbolo **centrado en su columna**. Notificaciones en **pila tipo iPhone**: entra una cada 1,5 s adelante, las anteriores asoman detrás (escala 0,94 / 0,88, opacidad 0,75 / 0,45) y nunca tocan el H1.
- **Poco aire entre secciones**: `padding: clamp(44px, 6.5vh, 80px) 0`. Los títulos en un bloque compacto (interlineado ≈ 1), sin huecos blancos.
- Stack: Lenis 1.1.13 + GSAP 3.12.5 (ScrollTrigger, CustomEase) en archivos locales, sin pin. El progreso del scroll es **monótono**: lo que ya pasó no se deshace al subir.

**Reel con música y SFX** (elegir la música: `VIDEOS.md` §4)
- Los SFX se sintetizan **afinados en la tonalidad del tema** (marimba, kalimba, campanita de app, whooshes de aire) y van entre 10 y 16 dB debajo de la música. En la revisión se pidieron +4 dB más presentes.
- Loudnorm a −16 LUFS en dos pasadas, AAC y BT.709 etiquetado. Se entregan 4K + 1080 para Nexus.

**Video de producto inmersivo:** receta completa en **`VIDEO-INMERSIVO.md`**.

## 12 al 18/11/2026 · Videos del kit CRM
- **Layout** («ojo con los espacios en blanco y la distribución»): nada de tarjetas dispersas al azar (pila ordenada o lista) · nunca un panel vacío después de una animación · si un elemento se va, el titular se reacomoda · en 9:16, más separación en la pila para no dejar media pantalla vacía.
- **9:16 para Reels:** el texto no puede quedar arriba, debajo del nombre de la cuenta. Todo el escenario baja (`translateY(167) scale(0.82)` en 1920 de alto) y el fondo se agranda para cubrir.
- **«Más gráficos»:** cámara que mueve **sólo la capa de objetos**; los textos quedan fijos.
- Una firma de motion por video (la pila que crece y se responde · los datos que viajan del chat a la cotización · la agenda que se ordena en segmentos).
- «No les sumes música todavía»: se entregan sin audio hasta que se pida.

## 25 al 30/11/2026 · Kit PMS
- **Dos videos por función:** externo (beneficio, para quien no lo tiene) y de adopción (para quien lo tiene). Formato del líder según su plan (Web Check-in es sólo Enterprise: el mensaje de adopción va sólo a esa base).
- Sin billetes ni dinero suelto en escena (sobre con billetes → calculadora con datos). Videos **mudos** salvo pedido. 16:9 inmersivo (`VIDEO-INMERSIVO.md`).
- Recortes **con datos reales** (calculadora con números, ficha con campos, pasaporte genérico sin país).
- **Brochure digital = sin formularios ni CTA de alta:** «es un brochure actualizable y escalable que muestra las pantallas con motion». Cada paso: cámara + foco que atenúa el resto + cursor con clic + dato con ícono Lucide.
- Para pasar un HTML con cámara (transform scale) a Figma: importar la estructura con `html_to_figma` y rehacer los encuadres a mano; la cámara no se importa bien.
