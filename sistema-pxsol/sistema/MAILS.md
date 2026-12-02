# Mails de Pxsol: HTML para Nexus, mails de webinar y co-branded (al 02/12/2026)

Sale de los mails de Mercado Pago Chile (14/10), Acuerdos Motor Enterprise (20/10), los webinars Uruguay, VR y Tendencias AR (19 y 20/11) y B2B.reservas (27/11). Las reglas cortas también están en `REGLAS-DE-ORO.md` §5.

---

## 1 · Antes de diseñar

- **¿Va como imagen o como HTML?** Se pregunta o se deduce antes de empezar (06/11).
  - **Mail imagen:** la imagen entera es un solo link, así que lleva **un solo objetivo** y a lo sumo un botón. Los demás datos van como texto (teléfono, web). Pasó con el boletín de Hoteleros de Chile: dos botones con destinos distintos no tienen sentido.
  - **HTML:** cada bloque puede tener su link y su botón.
  - Si se entregan los dos formatos, la imagen se arma con un solo CTA desde el principio.
- **Siempre claros.** Nada de fondo negro ni oscuro en mails (20/11: «me encantó el mail pero no uses fondo negro»). Fondos Pxsol claros, como en `REGLAS-DE-ORO.md` §3.2.
- **Registro del país:** Chile y Colombia en tuteo, sin voseo. Argentina y Uruguay en voseo.
- **El CTA nunca lleva el nombre del comercial** («Agendar demo», no «Agendá con [nombre del comercial]»).

## 2 · Flujo: Figma → Nexus

1. **Diseño en Figma**, a 600 o 640 px de ancho (exportar @2x). En Figma queda **solo el diseño, sin links**.
2. **Con el OK de Diseño**, cada imagen se sube a **Nexus › Marketing › Archivos**.
   - El link es la URL pública de Archivos más el nombre del archivo, así que se puede anticipar.
   - Si el nombre ya existe, Nexus le agrega «-2».
   - **Nunca consultar la URL antes de que termine de subir**: el CDN guarda el 404. En el HTML cada imagen lleva `?v=1` (o `?v=<algo nuevo>` si hubo un 404 previo).
   - En Archivos las miniaturas pueden verse rotas aunque la URL ande.
   - Las imágenes grandes van primero a Archivos por Chrome: en base64 no entran en la llamada.
3. **El HTML** se arma con esas URLs absolutas (a mano o con un prompt para Claude Design, que pida **versión desktop y mobile**).
   - De Claude Design se exporta el HTML de envío (`*-email.html`), no el `.dc.html`.
4. **Borrador en Nexus:**
   - `nexus_create_email_campaign` (draft). Llamarlo otra vez con **el mismo `name`** actualiza el mismo borrador (mismo id, mismo link). Es más rápido que cargar el .html a mano.
   - **Exige segmento:** el MCP no deja crear un borrador sin uno. Usar uno provisorio y avisar que Marketing define público y envío (06/11 y 20/11).
   - El campo `assets` **no acepta referencias de archivo** (guarda el texto). Los GIF de más de 1 MB se suben por Marketing › Archivos desde el navegador (Nexus pide elegir la cuenta de Google, así que se hace a mano) (26/11).
   - **Reemplazar una imagen ya subida:** cambiarle el nombre (`-v2`, `-v3`), actualizar el HTML y verificar con `curl` el 200 **y el tamaño en bytes**. Si Diseño retoca el mail en Figma: re-exportar con nombre nuevo y re-crear el borrador con el mismo `name` (06/11 y 20/11).
   - **Remitente con nombre de persona y producto** («[Nombre] de Pxsol», «[Nombre] de Pxsol CRM»): confirmarlo con el líder (kits Q4, 26/11).
   - A mano: Marketing › Correo › Crear nuevo › Normal › **Cargar archivo .html** › Guardar borrador. La URL pasa de `/correos/nueva` a `/correos/<id>`: ese es el link que va como entregable en la tarea.
   - Remitente: la casilla de Marketing de Pxsol; las respuestas, a la casilla del equipo (en VR, «Pxsol Vacation Rentals»).
5. **Prueba:** «Previsualizar como contacto» **eligiendo un contacto que exista**. Sin contacto, `{{saludo}}` sale vacío y el mail arranca con «:». Las pruebas van a Marketing, a Diseño y a quien pidió el mail.
6. **El segmento lo pone Marketing y el envío también.** Diseño carga, prueba y manda a revisión. Quien arma el mail nunca lo envía.
   - **Tope del proveedor: 6970 envíos por tanda.** Si el público es más grande (por ejemplo, la base de hoteles de Argentina), hay que dividirlo antes de enviar. Se avisa en el mensaje.

## 3 · Técnica de email (Gmail y Outlook)

- **Imágenes solo en PNG o JPG.** SVG, WebP y AVIF salen rotos. El SVG se pasa con Chrome headless a 4x; el WebP con PIL.
- Imágenes a 2x o 3x con `width` y `height` en el tag. Un mockup bajado a 640 px pesa unos 250 KB (el original de Mokker pesaba 2,7 MB).
- **Secciones blancas → JPG sobre blanco** (el PNG transparente de una notebook pesaba 636 KB). **No cuantizar los PNG**: ensucia la sombra y borra detalles (tampoco un chibi o una foto a pocos colores: se mancha).
- **GIF del mail:** que **arranque a los 3,5 s** del loop, así Outlook (que muestra sólo el primer cuadro) muestra la escena completa (kits Q4, 26/11).
- **Logos siempre PNG transparente.** Nunca reusar un PNG con el fondo de otro mail incorporado: en una sección blanca aparece el recuadro (Uruguay, 20/11).
- Cada gradiente lleva `bgcolor` + `background-color` sólido de respaldo. Nada de VML ni imágenes de fondo.
- **Nada superpuesto con CSS** (`position` o márgenes negativos no andan en Gmail ni Outlook). Si una tarjeta tiene que pisar una pantalla, se hornea en la misma imagen (Acuerdos, 20/10).
- Tarjeta con `border-radius` y borde dentro de una tabla con `border-collapse:collapse`: el borde sale recto. Poner `border-collapse:separate; border-spacing:0` en esa tabla.
- `+&nbsp;impuestos` con un espacio normal antes del «+». Con `white-space:nowrap`, en mobile se desborda.
- **Ancho y mobile (27/11):**
  - Tabla principal con `width:100%;max-width:600px`.
  - `@media (max-width:480px)`. La vista «Escritorio» de Nexus es un iframe de 598 px: con 620 px el mail se ve como mobile en escritorio («en escritorio se ve como mobile, no como en Figma»).
  - Las grillas de 2 tarjetas cortas (números) no se apilan ni en mobile: se achican el número y el padding.
  - En grillas que se apilan, **todas las celdas llevan el mismo padding inferior** y se compensa en el padding de la sección (20/11: «abrirse y planificar siguen muy juntos»).
- Tamaños parejos entre secciones: títulos 30, textos 16/24, etiquetas 13.
- **Nada alineado a la izquierda si no lo ancla algo.** El bloque de demo va centrado: foto, título, texto y botón (VR, 19/11).
- **Revisar mobile en un iframe de 375 px.** Chrome headless con `--window-size=375` miente, porque tiene un ancho mínimo. Revisar también en la vista previa de Nexus.

## 4 · Control antes de entregar

- **Lo que entrega Claude Design se revisa siempre:** reescribe textos por su cuenta, inventa links (Facebook) y deja placeholders.
  - diff de texto contra el original;
  - `curl` a cada imagen: 200 y el mismo peso que el archivo local;
  - grep de todos los `href`;
  - render a 600 y a 375.
- Si se re-exporta desde Claude Design, se pierden los arreglos a mano: anotarlos y volver a pedirlos.
- Buscar placeholders de links (`#LINK-YOUTUBE`, `…-pendiente`) y listarlos en el mensaje que acompaña el borrador.

## 5 · Lo que funcionó en lo visual

- Se busca **«diseño senior / bien fino»**: editorial, mucho aire, el **numeral tipográfico como héroe** (Light, rojo `#C00001`) y botón grafito en pill.
- **«Un poquito de gradiente celeste»** para elevarlo: en el hero (blanco → `#D6EEFB`), una franja de acento de 3 px arriba y una tarjeta suave (MP Chile, 14/10).
- El visual que mejor funciona: **una pantalla de producto que muestre la acción** (pagar una reserva, crear un convenio), diseñada en Figma y pasada por Mokker.
- Rechazados: recortes de Flow tipo «tarjeta + llave» («muy anticuado»), piedra («parece una jabonera»), check de vidrio («genérico»), un QR solo («sin onda»).
- Datos en tarjetas blancas; íconos solo los necesarios (los pasos van con numerales tipográficos en HTML).

## 6 · Mails de webinar

Son parte fija del set de cada webinar (`WEBINARS.md` §2).

| | Mail de invitación | Mail «Reviví» |
|---|---|---|
| Link | landing de registro (los 2 botones) | YouTube (lo pasa Edición cuando termina de editar) |
| Contenido | pill «Webinar gratuito · país», titular, fecha con banderas, «Online y gratuito, en vivo por YouTube.», quiénes, claves, cierre | titular «Reviví el webinar», **contenido de valor concreto** de lo que se habló (ideas, datos, consejos), quiénes, cierre |
| Botones | «Quiero registrarme →» en hero y cierre | principal «Ver el webinar» arriba + secundario «Agendar demo» en el cierre, con la foto del comercial y «¿Querés verlo en tu hotel?» |

- **Mismos recortes que la difusión de ESE webinar**, pero el de invitación y el de reviví llevan **otra composición**: cambiar solo el color no alcanza (20/11, «intentemos cambiar el diseño de otra manera»).
  - Invitación (Uruguay v2, Figma WEBINARS `2420:206`): recortes arriba sobre una franja celeste y una **tarjeta blanca flotante** con pill, titular, chip de fecha con banderas y CTA; claves planas sin tarjetas; orden quiénes → claves → cierre.
  - Reviví: banda blanca con logos + pantalla de transmisión con «GRABACIÓN» + ideas en tarjetas blancas con recortes chicos a la derecha («para que no quede tan plano»).
- Hero = imagen enlazada; el resto en HTML.
- Las ideas del Reviví salen de la grabación: hasta tenerla se arma con el guion y se ajusta después.
- Si un panelista no tiene foto todavía, su columna va en HTML (círculo con iniciales), no como imagen.

## 7 · Mails que manda un partner (co-branded)

- **Cada pieza con la estética de su marca.** El mail que manda el partner a su base va con SU estética y abajo un banner de Pxsol (B2B.reservas: «Pxsol plataforma para alojamientos / Hoteles, Cabañas, Departamentos / www.pxsol.com» + teléfono de ventas AR, con un celular).
- **Se entrega UN solo HTML con las imágenes ya online** (subidas a Archivos de Nexus) y los links puestos, para que solo tengan que cargarlo (27/11: «que sólo tengan que cargar el HTML»). Esas imágenes no se borran de Archivos.
- **No va en Nexus como campaña** («el 3 no es para nosotros»).
- Si lo piden como imagen: PNG del mail completo, **sin el botón** y con el contacto de Pxsol al pie.
  - `download_assets` corta en 4096 px de alto. Para un mail largo, `get_screenshot` con `maxDimension` igual al alto del frame.
- Es una **alianza o integración**, nunca «fusión».
- Logos de las dos marcas solo con aire, sin línea separadora (`NO-MUY-IA.md`).

## 8 · Copy sensible de producto: Acuerdos (correcciones del liderazgo de Motor, 20/10)

- **Nunca «link público»**: genera alerta de que la tarifa queda expuesta. Decir «el link o código QR que compartas».
- **A1 (tarifa pública del motor) y B1 (tarifas opacas) no se mezclan.** A1 se nombra una vez, en los tipos de acuerdo. «¿Para quién sirve?» habla solo de las opacas: empresas, agencias y clientes puntuales.
- El beneficio se explica por lo que permite («planes tarifarios particulares o descuentos exclusivos sobre tarifas públicas, visibles sólo para los clientes habilitados»), no por la mecánica de comisiones.
- Agencias: «pueden registrarse de forma autónoma a través del link o código QR que compartas, sin necesidad de que apruebes cada solicitud».
- **Cuando un líder corrige una palabra por el riesgo que genera**, se busca en TODA la pieza y se cambian todas las menciones con el mismo criterio, avisando cuáles no pidió explícitamente. Si su texto dictado tiene un error de tipeo, se corrige y se dice. La corrección va también al prompt base local, para que no se pierda al rehacer.

## 9 · Mails hechos (dónde viven en Figma)

| Mail | Figma | Qué quedó como receta |
|---|---|---|
| Mercado Pago Chile (14/10) | Q3, página 🔵⚪🔴CHILE, mockup `9016:498` | Editorial con gradiente celeste, numeral «2,39%» Light 88 px rojo, botón grafito. Tuteo. El beneficio es solo para **nuevos usuarios de MP en Pagos Online**, volumen mensual hasta USD 25.000. No usar el formulario de Argentina (pide CUIT). |
| Acuerdos · Motor Enterprise (20/10) | Q4, página «✉️ MAIL ACUERDOS · MOTOR» `11126:2` (Mokker `11141:12`, tarjeta del convenio `11152:2`) | El diseño azul del líder no es de marca: se rehace con la nuestra. La tarjeta del convenio se hornea con la notebook. El HTML y el prompt de Claude Design quedan en la carpeta del proyecto. |
| Webinar Uruguay: Reviví e Invitación (19 y 20/11) | WEBINARS `2338:896` y `2420:206` | Logos transparentes; los 2 botones de la invitación a `lp.pxsol.com/webinar-uruguay-2027`. |
| Webinar VR: Reviví (19/11) | WEBINARS `2332:209` | Demo centrada, pantalla de transmisión con cámaras B/N. |
| Webinar Tendencias AR: Reviví e Invitación (19 y 20/11) | WEBINARS `2356:639` y `2438:715` | Público de 11.000+: dividir en tandas. Copias `.antes-dd-mm.html` antes de cada cambio. |
| B2B.reservas · integración (27/11) | Q4, página «🤝 B2B.RESERVAS · MAILS INTEGRACIÓN» `11981:2` (mails `11982:3`, `11983:14`, `11984:26`; banner `11984:137`; PNG `12007:2`) | Mails 1 y 2 como borradores en Nexus; el 3, HTML para la base del partner. Mail del partner con su estética (navy `#1C164B`, rosa `#EF4A79`, Work Sans SemiBold en lugar de Termina) y banner Pxsol. Ojo: tiene una línea entre logos, que después se prohibió (02/12). |
