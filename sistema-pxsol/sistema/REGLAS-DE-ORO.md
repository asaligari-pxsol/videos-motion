# Reglas de oro de Marketing Pxsol (al 02/12/2026)

Junta en un solo lugar todo lo que Diseño y Marketing definieron que **no vuelva a pasar nunca**. Hay que leerlo antes de cualquier pieza, landing, webinar, mail o página.

El detalle de cada tema está en:
- `NO-MUY-IA.md`: lista negra visual;
- `WEB-PXSOL.md` y `LANDINGS.md`: web;
- `WEBINARS.md`: webinars y PPT;
- `EXPORT-ADS-Y-COLOR.md` y `ADS.md`: ads;
- `MAILS.md`: mails;
- `tokens.md`: colores y tipos;
- `FIGMAS.md`: archivos de Figma.

---

## 1 · Forma de trabajar

1. **Anticiparse, no preguntar lo que está disponible.** Puestos y nombres se sacan de Nexus, las fotos de Drive, Figma o Slack, y los logos de `sistema-pxsol/marca/`. Si falla un detalle mínimo, la tarea entera se rechaza. Se entrega terminado: sin placeholders, iniciales ni «pendiente».
2. **Personas activas.** Antes de cualquier mail, kit, firma, panelista o tarjeta, se verifica la lista de usuarios activos de Nexus (`nexus_list_metadata type=owners`). El cargo y la vertical salen del `jobTitle`, nunca de la memoria. Si alguien no aparece, no se le escribe.
3. **Solo lo que se pidió.** Antes de una tanda grande, se lista qué entra. Si hay duda, se pregunta en una línea.
4. **Medir antes de afirmar.** Se revisa al 100 % y después se habla. Un mensaje ambiguo («ahí no») se pregunta antes de actuar.
5. **Respetar los ajustes a mano de Diseño.** Antes de normalizar o alinear todo, se leen las posiciones actuales. Lo que no coincide con lo armado es un ajuste manual: no se toca. «Alinear a la misma altura» = las bases alineadas, como si estuvieran apoyadas en la misma superficie. Si se pide «esa no la cambies» (la hoja 14 de Tendencias AR, 18/11), esa pieza queda **congelada**.
6. **Comentarios, mails y chats: escribir, nunca publicar.** El texto queda en la caja o en borrador, y quien es responsable lo revisa y lo publica.
7. **Comentarios internos fuera de las piezas.** «A confirmar», asteriscos, TBD o notas al pie nunca van en una PPT ni en una pieza: van en el mensaje que acompaña el link.
8. **«Listo» solo con TODO probado.** Si algo no se probó, se dice qué falta.
9. **Estado de una tarea en Nexus.** Si algo queda bloqueado, va «En curso» con un comentario y la etiqueta. «En revisión» es sólo cuando está listo para aprobar. No se le cargan dependencias a alguien que está de feriado (20/11).
10. **Devoluciones de un líder: aplicar sólo lo que pidió.** «Ante la duda dejá todo y aplicá sólo lo que pidió» (27/10, devolución de la líder de Channel). No se extiende por cuenta propia.
11. **La entrega es sólo lo que se publica.** Nada de archivos de vista previa, capturas o «VER EN…» sumados al paquete: «va a confundir» (06/10, PWA de FITPAR).
12. **No dar por cancelado un proyecto por una frase** (19/10). Un pedido escrito rápido puede cambiar de tema sin cerrar el anterior: «no vamos a hacer lo de webinar» era sólo un cambio a la landing. Si hay duda, confirmar.
   - **«Difusión todavía no» frena un export a mitad:** frenar ya, sin discutir (19/10).
   - **Sin link de registro no se programa:** publicar la difusión de un evento depende de la landing de inscripción.
13. **Links ya enviados no se mueven** (17/11): no mover, renombrar, borrar ni re-subir archivos de Drive ni borradores de Nexus cuyos links ya se mandaron. Se cambia el contenido conservando el link: en Drive, «Administrar versiones › Subir nueva versión»; en Nexus, se edita el mismo borrador (mismo id).

## 2 · Web y landings (pxsol.com en Nexus)

1. **Guardar + Vista previa, NUNCA Publicar** (26/11). Guardar deja un borrador. Se revisa en Vista previa y se pasa el link `…?borrador=1`. Se publica recién cuando Marketing lo aprueba y lo pide.
2. **Botones, formularios, carruseles y desplegables funcionan SIEMPRE.**
   - Todo CTA es un `<a href>` a una página de conversión (`/{país}/crearcuenta`, `#prueba-gratis`, demo), nunca un `<button>` suelto.
   - Antes de «listo» se hace clic de verdad en cada botón, pestaña, flecha, acordeón y «+».
   - Si se copia un módulo de una página nativa, va con su script o no se copia. Ver `px-modulos/` en `sistema-pxsol/web/`.
3. **Formularios:** nunca con «Clonar URL» (queda como una foto que no envía). Las páginas con conversión se rediseñan sobre la nativa o con un bloque de formulario conectado, y se avisa a Diseño APENAS se detecta. El formulario siempre dice qué pasó, junto al botón. Nunca campo trampa (honeypot). Se prueba también con el autocompletado.
4. **Responsive siempre:** 390, 1100 y 1440 px, sin scroll horizontal.
5. **Registro del país en TODA la página:** cuerpo, menú, FAQ, JSON-LD, alt y textos de scripts (24/11; reemplaza la regla del 20/11).
   - **es-ar y es-uy: voseo.**
   - **/es (resto de los países), es-pe, es-py, es-cl, es-co y es-mx: tuteo.** /es NO es Argentina.
6. **Colombia: «alojamiento», nunca «hotel»** en el copy visible, y tuteo.
7. **Landings de webinar unificadas.** H1 500 con el acento rojo en `font-style:normal` (nunca itálica ni Light) y H2 600. Detalle en `WEBINARS.md` §5.
8. **«Menos espacio en blanco» = compactar:** secciones más juntas, objetos más grandes y columnas parejas.
9. **Borradores clonados sin JS:** contadores en 0, listas vacías y carruseles muertos se dejan fijos con valores creíbles antes de mostrar.
10. **pxsol.com está en Railway (Nexus), no en HubSpot.** Se verifica con la cabecera `x-railway-edge`.

## 3 · Gráficas (placas, ads, RRSS, ebooks, brochures)

0a. **RRSS: siempre que la red lo permita, la pieza se ANIMA, con un motion re contra pro** (regla de oro, 02/12). No hace falta que lo pidan.
   - **IG carrusel → videos** (un MP4 por placa, con motion de carrusel). **IG story → video con motion.**
   - **Facebook carrusel → imágenes (PNG)**: el gestor de Nexus acepta UN solo video o un carrusel de imágenes, no un carrusel de videos.
   - **LinkedIn → imágenes (PNG)**, por la misma limitación.
   - **Placa sola en el feed → PNG** (con motion Instagram la toma como reel).
   - Las reglas de cada motion (duraciones, entradas, vida, salida, loop) están en `WORKFLOW-RRSS.md` §4 y en los motores de `sistema-pxsol/herramientas/`.
0. **RRSS: seguir [`WORKFLOW-RRSS.md`](WORKFLOW-RRSS.md)** (30/11). Mes en UN frame, esperar correcciones, motion sólo en stories y carruseles (**placa sola = PNG**), export y programación. **Stories IG con link o encuesta: abiertas, con todo cargado, SIN programar, y avisar a quien programa** para que las acomode y programe.
   - **Carruseles: CTA sólo en la última placa** (13/11) y una composición distinta por placa. **Nunca repetir foto ni mockup ya publicado en redes** (13/11, todas las marcas; auditar `imageHash`). **La URL nunca escrita en la story**: va en el sticker (10/11).
1. **Pesos: Light y como máximo Regular** en todas las gráficas. SemiBold y Bold solo en landings. **Excepción: piezas PROMO** (descuento, bonificación, precio, evento): la oferta va en **Bold** con un acento de evento por vertical (Hoteles rojo, VR lima `#D4F25A`). Evento de calendario → referencias del evento y fecha; promo propia → nombre/temática y **sin fecha**. Cada placa, un diseño distinto. Ver [`GRAFICAS-PROMO.md`](GRAFICAS-PROMO.md) v2 (30/11) y [`MOTION-PROMO.md`](MOTION-PROMO.md).
2. **Fondos del manual:** base `#F9F9F9`/`#FFFFFF` y un wash rosa `#FFAEAE` / celeste `#CCE7FF` de **25 % como máximo**.
   - Nada de crema, beige, arena ni grano.
   - Nada de fondos negros en mails ni en institucionales.
   - Rojo `#D20A11` y tinta `#000017`.
   - **Halos celeste + rojo Pxsol** (01/12): el rojo con el relleno al 20 %, nunca más de 25 %, y nunca beige. Detalle y recetas en `tokens.md` §1 «Fondos y profundidad».
   - **«Sutil» = claro** (06/11): tarjeta blanca apenas teñida, borde fino y el color sólo como acento; nunca un bloque oscuro.
3. **Pantallas reales rearmadas en Figma** (vector, Inter, logo SVG oficial), a partir de la captura REAL más nueva. Nunca se inventa una UI ni se tipea «pxsol» o «PX» como logo.
   - **Logo en una remera** de una foto generada (26/11, búsqueda Marketer): la IA genera la remera **lisa** y se pega el logo oficial (`sistema-pxsol/marca/logos/pxsol-logo-white.svg`) sin deformarlo, con la tinta sombreada por los pliegues. **Chico y en el pecho izquierdo** de quien lo lleva (≈ 14 % del ancho del pecho), nunca grande en el centro. Nunca dejar que la IA dibuje el logo.
4. **Mockups = render IA con la pantalla vacía + la pantalla real** con warp de perspectiva. El aspecto se iguala ANTES del warp. Nunca se deforma (18/11: «hagámoslo siempre así»).
   - Dispositivo con IA (`generate_image` de Figma) con la **pantalla vacía**, sobre fondo liso, recortado con rembg (`isnet-general-use` + alpha matting).
   - Pantalla real de los assets (componentes DEVICE, `sistema-pxsol/pantallas/`, PMS VR). Nunca una pantalla generada por IA.
   - Python: 4 esquinas → `cv2.getPerspectiveTransform` + `warpPerspective` con la captura en alta → máscara redondeada → reflejo de vidrio sutil (blanco al 6 a 10 %) y sombra del bisel.
   - Proporción: medir el aspecto de la pantalla del render (las notebooks de IA salen en ~1,6) y llevar la captura a ese aspecto antes del warp, completando con `cv2.copyMakeBorder(…, BORDER_REPLICATE)` o recortando parejo. El 18/11 una pantalla quedó estirada un 10 %.
   - La pantalla tiene que leerse y no se agranda por encima de su resolución nativa. Cada pieza, su propio render. Las escenas complejas con notebook las hace Diseño en Mokker.
5. **VR usa la interfaz de PXSOL VR** (PX con la X jade), nunca la de Hoteles.
6. **Hotel moderno:**
   - Sin llaves físicas, campanas ni objetos «antiguos».
   - Sin arcos, formas geométricas ni bandas de color sólido detrás de los recortes.
   - El contraste se logra con recortes reales o con un celular con la promo.
7. **Más fotografía, menos tarjetas flotantes.**
   - Texto sobre foto = panel partido con canto recto.
   - En un set: mayoría de fotos, varios mockups y pocos recortes.
   - Cada foto se usa una sola vez por set.
   - **Fotos reales antes que IA** en piezas de marca (09/10, Embajadores: «FINO Y CARO»): buscar primero en Drive (eventos Hotelga, FOTOS PXSOLEROS). IA sólo si no hay nada, y avisando. «Real» no alcanza: tiene que ser estética (14/10).
   - Fotos grupales o de mucha gente: en tarjeta, no recortadas (el recorte de muchas personas queda ruidoso).
   - No se elige a ciegas por nombre de archivo: si el conector no baja la foto, la elige Diseño y la deja en la carpeta del proyecto.
   - Lo que Marketing pide en una pieza concreta manda sobre esta regla (15/10: pidió IA sin caras para las placas BDR).
8. **Fotos de personas a la misma escala:** mismo alto de cabeza, ojos a la misma línea, nunca estiradas.
   - En Figma, frame con clip + rectángulo FILL. No se usa CROP con `imageTransform`. Si una foto ya viene en CROP y se cambia el alto del rectángulo, hay que recalcular la escala Y del `imageTransform` o la foto se aplasta (27/11, «quedó aplastada»).
   - Si una foto es chica, no se agranda por encima de su tamaño nativo: se alejan todas las caras a su nivel (19/11).
9. **Ads:**
   - Público frío: decir de un vistazo qué es y para quién («Software para alojamientos»).
   - El CTA nombra el producto («PRUEBA EL MOTOR») y nunca tapa caras.
   - Zona segura: libre el ~15 % de abajo.
   - ChatGPT Ads: imagen sin texto, con el **logo de Pxsol grande** (≈ 26 % del lado, 02/11) y **sin la X roja** (03/11, por problemas de aprobación).
   - Antes de mostrar, pasar la checklist de [`ADS.md`](ADS.md) §2 (bajada grande ≈ 0,034 W, celular protagonista, sin viudas, guías apagadas). Recursos de composición aprobados (tarjetas en cascada, cambiar la disposición entre variantes, sombra de piso pegada, halos lejos de la costura de un velo): `ADS.md` §2 y §3 (22/10).
10. **Stories:** zona libre para stickers y encuesta, que nunca tapen la foto. Al pasar de 4:5 a 9:16, los textos suben +5 px.
11. **Recortes de renders (Mokker):** el bbox se mide con alpha > 0, porque la sombra suave llega lejos y si se corta queda un borde recto.
12. **Cada campaña con su símbolo:** que no parezca hecha con la misma plantilla. Ver `MIRADA-SIMBOLICA.md`.
13. **Mockups con capturas del PMS: perfectos en tamaño, legibles y ultra HD** (regla de oro, 02/12). Van en piezas automáticas que nadie retoca.
   - Bases en Figma Q4, página «🆕 PLANTILLAS MEJORAS», sección «BASES DE MOCKUP»: `mockup/celular`, `mockup/notebook`, `mockup/foco`. Dispositivos vector y frontales; la captura entra sin deformar.
   - Celular = **siempre la versión responsive** del PMS: 390×844 CSS a DPR 3 (1170×2532), usada al 140 % en story. Nunca escritorio achicado.
   - Factor mínimo 1,4× sobre los px CSS: ningún texto de interfaz por debajo de 20 px en el lienzo de 1080.
   - La notebook a pantalla completa no se lee: es contexto y va siempre con un foco de 640 px CSS o menos.
   - Capturas de la cuenta demo, pasadas por el anonimizador, en PNG sRGB (nunca JPG).
14. **No atacar a las OTAs** (dic 2026): son partners (Channel Manager, integraciones). Nada de «comisión perdida», «sin intermediarios», «¿cuánto le pagaste a Booking?». La venta directa se cuenta en positivo, como complemento: sumar reservas directas, canal propio, control de tus huéspedes, equilibrar canales. Vale para copies, briefs y conceptos.
15. **Detalles que delatan descuido:**
   - **Teclados numéricos con 1-2-3 arriba**, como un teléfono (30/11).
   - **Renders de Mokker: el celular va derecho**, no inclinado (02/11).
   - **Logo sin contraste sobre una foto clara:** usar la versión oscura del logo antes que oscurecer la foto con un velo (26/10).
   - **Foto de persona en baja resolución que no se puede reemplazar:** avatar redondo chico (≈ 1:1 con su resolución), borde blanco y un aro de color corrido. Nunca agrandada en tarjeta (27/10).
16. **El WhatsApp se conecta a Pxsol o a Conversaciones, NUNCA «a Meta»** (liderazgo de CRM, 18/11). Ni el texto ni el logo de Meta en ese paso. Tampoco prometer campañas de WhatsApp marketing (no existen) ni mostrar ROI o atribución de Email Marketing.
17. **Pieza para un evento de otro** (feria, panel, charla): va con la **identidad del evento** y Pxsol como co-marca, con el logo de Pxsol blanco (27/10, panel en Colombia Travel Expo). Pisa «fondos del manual» sólo para estas piezas.
   - De dónde sacar la identidad, en orden: los posts de RRSS del kit de prensa (si no coinciden con la web, **ganan las RRSS**), la web del evento (Playwright: `getComputedStyle(...).backgroundImage` e `img.currentSrc`), los logos de la página del país en Figma.
   - Se usan sus texturas, su recurso más reconocible, su color de resalte y su tipografía; si la fuente es paga o no está en Figma, la más parecida (Zuume Rough → Bebas Neue) y se avisa.
18. **Colombia admite piezas más «arriesgadas»** (25/11, Siigo): énfasis con resaltado rojo y texto blanco.

## 4 · Webinars y PPT

1. **PPT: primero en Figma**, en la página del webinar dentro de WEBINARS. Con el OK pasa a **Google Slides nítida y editable**, hoja por hoja. Nunca se pega una hoja de Figma como imagen.
2. **Motion nativo de Slides antes de entregar.** Si es «escalonado», es UNA hoja con animaciones al clic, nunca hojas duplicadas.
3. **Elementos exclusivos por webinar.** No se repiten recortes ni mockups de otro webinar, ni objetos parecidos. El inventario está en `WEBINARS.md` §4.
4. **El set completo sale sin que lo pidan pieza por pieza:**
   - PPT y difusión (invitación, es hoy, reviví);
   - contenido de valor;
   - landing;
   - ads de invitación y de reviví;
   - mail de invitación y mail de reviví;
   - link en la bio.

## 5 · Mails

1. **Siempre claros.** Para diferenciar invitación y reviví se cambia la composición, no el color.
2. **HTML con imágenes en PNG/JPG** subidas a Archivos de Nexus. Se verifican con `curl` (200 y mismo peso).
3. **Mismo padding inferior en todas las celdas** que se apilan. Se revisa en 375 px y en la vista previa de Nexus.
4. **Un solo CTA** en el mail imagen. El CTA nunca lleva el nombre del comercial.
5. **Co-branded: cada pieza con la estética de su marca** (Mercado Pago × PxsolPay, 02/12). Aunque la tarea copie la estructura del flyer del partner y pida un «bloque oscuro», en la pieza Pxsol ese bloque es el wash claro (`#F9F9F9` con radiales rosa/celeste, borde gris suave, tinta `#000017`, viñetas rojas). El partner sí puede usar su bloque oscuro. Logos solo con aire, sin línea separadora (`NO-MUY-IA.md`).
6. **Boletín mensual de Hoteleros de Chile:** 2 gráficas por mes, en tuteo, con el banner de VR abajo.
7. **Receta completa en [`MAILS.md`](MAILS.md).** Antes de diseñar: ¿imagen (un solo objetivo) o HTML?
8. **Logos en mails siempre PNG transparente.** Nunca reusar un PNG con el fondo de otro mail (Uruguay, 20/11: en la sección blanca apareció el recuadro).
9. **Ancho:** tabla `width:100%;max-width:600px` y `@media (max-width:480px)`. La vista «Escritorio» de Nexus es un iframe de 598 px: con 620 se ve mobile (27/11).
10. **Mail que manda un partner:** UN solo HTML con las imágenes ya online en Archivos de Nexus y los links puestos; no va como campaña en Nexus (27/11).
11. **Públicos de más de 6970 contactos se dividen en tandas** antes del envío (lo hace Marketing; se avisa en el mensaje).

## 6 · Datos

1. **Nunca datos reales de clientes ni de huéspedes** en piezas, videos o repos compartidos (kits de video y de edición). Ni nombre del hotel, ni web o dominio, ni huéspedes, mails, teléfonos, documentos, importes de caja o reservas (04/11).
   - Los hoteles de ejemplo se inventan (Racimo: Hotel Los Álamos, en «Valle Escondido»; también Posada Médanos). **Nunca «Hotel Las Moras»: existe** (reunión Racimo, 11/11; ver `RACIMO.md` §2).
   - **Nunca el nombre real del hotel de la cuenta demo** («Hotel Internacional Pxsol») ni sus contadores en una pieza (02/12, placa 3 del carrusel A de Uruguay): nombre ficticio («Hotel Bahía Serena», «Hotel Los Álamos», «Posada Médanos») y números ficticios en badges y totales. Si la pantalla ya es raster, se tapa con una capa «ANONIMIZADO ·» del mismo fondo y la misma tipografía (Inter), y se revisa con zoom.
   - Las capturas de un sistema real se anonimizan **antes** de sacarlas, reemplazando en el DOM, también dentro de los iframes (`sistema-pxsol/herramientas/captura-pms-anonimizada/anon.js`; ver su `LEEME.md`).
   - A los repos van sólo las capturas anonimizadas, nunca su HTML (puede traer datos en atributos o JSON). Los originales quedan en la máquina local y se borran cuando no hacen falta.
   - Antes de subir o publicar, revisar una muestra con zoom.
   - **Logos de clientes:** sólo clientes activos (Radisson ya no lo es desde el 02/11). Ver `logos-terceros.md` §1.
2. **Casos de éxito** (receta en [`CASOS-DE-EXITO.md`](CASOS-DE-EXITO.md)): el texto aprobado por Marketing (bloque «Revisado» de la plantilla del Drive) va **completo y tal cual**; **sin precios ni comparaciones en USD**, solo números que respaldan el éxito; nunca inventar métricas ni citas. Lo no confirmado va «a confirmar con el comercial y el hotel» en el mensaje, no en la pieza final (02/11).
3. **Titulares sin «vender humo»** (02/11, ads de Ghilén). Una frase ingeniosa sobre el proceso («La obra seguía. *La web ya estaba online.*») se lee como promesa vacía. Titular = resultado o beneficio con un dato real («Un proveedor, *70 % de ahorro*», «+500 visitas en 15 días»); bajada = el dato que lo respalda. Al reescribir, mantener caracteres y líneas del original para no romper el diseño.
4. **Un dato nuevo que contradice una pieza aprobada** no se adapta en silencio: se avisa y se confirma con quien aprobó la pieza.
5. **GA4 y Clarity se leen desde el navegador**, sin API (12/11). Clarity se maneja por URL: `heatmapDeviceType` 0 = celular, 2 = PC; `heatmapType` 0 = clics, 1 = scroll. El resumen se arma en dos partes: «lo que funciona» y «lo que podría funcionar mejor».
