# Landings y páginas de Pxsol hoteles: estructura fija

**Vale para toda landing o página nueva de Pxsol hoteles.** Racimo, PXVR y Agencias tienen su
propia marca: ver `RACIMO.md`, `VACATION-RENTALS.md` y `AGENCIAS.md`.

Juntado el 05/11/2026 como receta fija para las landings de Pxsol. Reúne lo que pidió Marketing el
04 y el 05/11 y las recetas aprobadas desde octubre.

---

> **Pesos, colores, fondos y tarjetas: `WEB-PXSOL.md`**, medido el 05/11/2026 en las
> páginas publicadas de pxsol.com. Leerlo antes de diseñar cualquier landing.

> **Menú: sólo en las de PRODUCTO** (05/11/2026). Una landing o página de producto lleva el
> menú v2 arriba. Una landing de **campaña** (remarketing, alianza, temporada, caso con form) va
> **sin menú**, con los logos arriba (Pxsol, o Pxsol | aliado), para que nadie se vaya del form.

## 1 · El esqueleto: arrancar SIEMPRE desde acá

`sistema-pxsol/web/esqueleto-landing.html` arma la estructura completa. Abrilo en el navegador para verla.

| Parte | Archivo | Regla |
|---|---|---|
| **Menú** | `sistema-pxsol/web/menu-v2.html` | Menú v2 **real** de pxsol.com, copiado tal cual. **No se reconstruye a mano.** Flota encima del hero y se pinta claro u oscuro según el fondo. |
| **Hero** | `sistema-pxsol/web/hero-formato-web.css` | Uno de los **4 formatos** de pxsol.com (capturas en `sistema-pxsol/referencias/heroes-web-referencia/`). |
| **Secciones** | en el esqueleto | Cabeza centrada y poco aire (ver §3). |
| **Footer** | `sistema-pxsol/web/footer-pxsol.html` | Footer global **real** de pxsol.com, copiado tal cual. Trae su propio CSS. |

Si la web cambia el menú o el footer, se vuelven a copiar del módulo global de la página
(`<div data-pxsol-global="header">` / `"footer"`), con los links pasados a absolutos.

🚫 **Si la página se publica en pxsol.com por Nexus, el menú y el footer NO van adentro**
(24/11/2026). El sitio los agrega solo: copiados, salen dos menús y dos pies. El menú y el footer
del esqueleto son **sólo para vistas previas locales**. Antes de pasar algo a Nexus, revisar
menú, links, formularios, países y el control en www (ver también `WEB-PXSOL.md`).

**Menú v2 en vistas previas** (04/11): detecta solo si el fondo es claro u oscuro, pero lee el
**`background-color`**: si la tarjeta del hero sólo tiene un degradé como imagen, elige mal (darle
un `background-color` de respaldo). Va con
`[data-pxsol-global="header"]{position:relative;z-index:60}`: si `main` tiene z-index, lo tapa
(pasó en Despegar 0 %). La bandera la elige la URL (`/es-ar/`); en las vistas previas aparece el
globito.

⚠️ **Antes:** la receta de landings de campaña pedía un «footer corto». **Para Pxsol hoteles eso
quedó reemplazado: va el footer global real** (05/11).

## 2 · Hero con el formato de la web (04/11)

Los cuatro formatos aceptados:

1. **Claro:** texto a la izquierda y producto a la derecha (Huésped+).
2. **Oscuro centrado** sobre video (home).
3. **Oscuro azul noche:** texto a la izquierda y tarjetas de datos a la derecha (Ads).
4. **Claro sin tarjeta, en dos columnas** (CRM).

Medidas:

- **Tarjeta:** 12 px de margen y radio de 16 px. Padding de 132 px arriba y 60 px a los costados. En celular, 112 px arriba y 12 px a los costados.
- **H1:** Work Sans **500**, 52/53 px, −1,04 px. En celular, 38/44 px. Medido en 12 de 18 páginas de pxsol.com (ver `WEB-PXSOL.md` §1).
- **Bajada:** 20/30 px, peso 400.
- **Epígrafe:** píldora de 40 px con medallón.
- **Botones:** píldora de **56 px**, radio de 100 px y fondo **#0B0B12**, con texto blanco de 16 px en peso 500 («Probar ahora →»). El secundario va en blanco con borde.
- **Fondo del hero oscuro** (Ads, 04/11): dos radiales (cian al 26 % y azul al 55 %) sobre un degradé de #00001F a #000017.
- **El menú v2 detecta solo si el fondo es claro u oscuro**, así que la tarjeta del hero necesita un `background-color`, no sólo un degradé (04/11).
- Si el CSS global del sitio pisa los pesos (por ejemplo, el H1 en 600), todo el CSS nuevo va con un prefijo propio (`#ax`, en Hotel Ads, 04/11).

### ~~Excepción «brochure digital» con H1 en Light~~ → ANULADA (05/11)

Marketing pidió **unificar todas las landings con el sistema de la web**. Ya no hay H1 en Light ni títulos en itálica en ninguna página web de Pxsol: rige `WEB-PXSOL.md` (H1 en 500, H2 en 600 y acento de color).

## 3 · Aire entre secciones

```css
--secpad:   clamp(40px, 5.5vh, 74px);   /* la web usa 74 px; en pantallas bajas, menos */
--head-gap: clamp(24px, 3vh, 40px);     /* de la cabeza al contenido */
.ax-sec + .ax-sec { padding-top: 0 }    /* dos secciones claras seguidas: el aire cuenta UNA vez */
```

- La web pone 74 px por lado y, entre dos secciones claras, suma 148 px. Se pidió **menos espacio en blanco**, así que acá el aire **no se duplica**: entre dos secciones queda un solo `--secpad`.
- **Fondo:** el gris de la página **#F7F8F8**, liso. Las secciones claras no llevan fondo propio. Para dar ritmo se usan los **bloques oscuros** de la web (radio de 26 px y 20 px de margen), no halos ni lavandas inventados.

## 4 · Composición

- **Cabezas centradas** (H2 + bajada; la web casi no usa epígrafes en las secciones). Nunca «todo alineado a la izquierda» (el criterio: «muy IA»). Las secciones de dos columnas (texto + gráfico) sí pueden ir a la izquierda.
- **Poco texto por tarjeta:** título, una frase y un detalle (chip o ejemplo). Sin listas de checks si ya hay bajada.
- **Sin números 01/02/03 en tarjetas ni títulos.** Los números de los **pasos de un proceso** sí quedan (20/11).
- **Beneficios en tarjetas con algo gráfico** y un motion chico que ayude a leer, no como texto suelto. Los números fuertes (500+) van en una tarjeta que se vea «cara». Contar siempre **el beneficio de usar bien el producto y que es escalable** (16/10).
- **Cada sección entra completa en una pantalla** (16/10).
- Mismas alturas en las tarjetas de una fila. Títulos sin viudas (`text-wrap: balance`).
- Si se prueban variantes, van **apiladas**, con una píldora «Opción A/B/C».
- **H2 de sección en 600, 46/52 px, con la palabra clave en el color del producto y SIN itálica** (`WEB-PXSOL.md`). Sin guiones.
- **Logos, nunca nombres de marcas**; países con banderita. Si falta el archivo del logo, se avisa (16/10).
- **El logo de la plataforma que el hotelero conoce** (YouTube, Facebook, Instagram), no el de la empresa dueña (Google, Meta) (Hotel Ads, 04/11).
- **El logo de Pxsol nunca se escribe como texto** («pxsol», «PX» en un círculo rojo). En pantallas y mockups se busca y se reemplaza por el SVG oficial (20/11).
- **Copy de Marketing textual:** si cambia una frase, se copia tal cual (salvo tildes). Si acorta una bajada, **se avisa qué dato se cae** (04/11: la nota de pago perdió el 15 % de gestión).
- **Anuncios reales «en su entorno, como estrategia y no como manual»** (04/11): el anuncio dentro de su app (teléfono en HTML) con su momento («Se inspira», «Te elige», «Vuelve»); capturas recortadas al interior de la tarjeta; en celular, carrusel horizontal.
- **«Demasiadas letras» en un gráfico:** título corto por tarjeta y un ejemplo en una línea; se saca el párrafo y el gráfico se queda (05/11).
- **Texto que «flota» → se apoya en el objeto** (Despegar, 04/11): título partido alrededor del objeto (una parte detrás, otra adelante), etiquetas montadas en su borde.
- **Cierre en dos columnas:** texto + CTA y el objeto al lado; nunca centrado y apelmazado (03/11).
- **Landing con tarjetas que salen de la pantalla (FLIP):** sólo si la tarjeta queda MÁS grande que el zoom de la cámara; si no, duplica contenido y se saca. En celular, sin tarjetas (30/11).

## 5 · Calidad y motion

- **Nítido siempre** (30/10: «no debe pasar JAMÁS NUNCA en ninguna landing»). La UI simulada (chat, anuncio, notificación, buscador) va en HTML/CSS o vector con texto vivo y logos SVG. Raster sólo para fotos, a 2x o más. Nunca agrandar una imagen por encima de su tamaño nativo.
- **Una pantalla entera achicada a ~600 px queda con textos de 6 px y se ve pixelada**, aunque el archivo sea bueno (Redes, 17/11). Se rehace en HTML con `container-type:inline-size` y medidas en `cqw`, íconos SVG reales y fotos recortadas sin el texto que traen pegado.
- Revisar con Chrome a DPR 1,25 (notebook típica) y 3, recortando con zoom cada pieza de UI y texto chico. Si algo se ve blando, no se entrega.
- Motion sutil, como consecuencia del scroll. **Sin pin.** Nada flotando en bucle.
- **Siempre diseñar primero en Figma** y después pasar a código y a las versiones por país (25/11, landing Siigo). `html_to_figma` no entiende CSS `columns`: usar grid.
- **Antes de usar una fuente web, chequear con fontTools que tenga áéíóúñ¿¡** (la Outfit de racimo-web venía recortada a 114 caracteres, 04/11).
- Una página legal (TyC) va sobria, en formato documento: poco gráfico, foco en el texto (25/11).
- **Sin glitch al abrir** (05/11, página Ads alt 1: «apenas se abre la página tiene como un pequeño glitch a la derecha»). El camino rojo del hero aparecía entero 0,9 s porque el JS ponía `strokeDasharray` al cargar y `strokeDashoffset` recién al arrancar el timeline. Mismo riesgo en Ghilén: la clase `.js` que oculta lo animado la ponía `app.js` al final.
  - **Todo estado inicial de animación** (oculto, sin trazo, desplazado) va en CSS o en un `<script>` inline del `<head>` (`document.documentElement.classList.add('js')`). Si no hay GSAP o hay reduced-motion, el JS lo saca.
  - **Cada valor que oculta algo se pone junto con su par** (dasharray con dashoffset).
  - **Antes de entregar, medir la carga:** capturas cada ~90 ms durante 2 s desde `wait_until='commit'`, comparar cuadro a cuadro lo que aparece y se va. Y que `scrollWidth` no supere el ancho de la ventana.
- **CSS que se filtra:** una regla genérica (`.a2-rep img`) recortó el logo de Studio; `.ota` ya existía y deformó un circulito. Usar `>` o clases propias (`de-ota`) (04/11).
- **Menús con hover y clic:** el clic no puede cerrar lo que el hover acaba de abrir; `ev.detail === 0` detecta el teclado (05/11).
- **Fondos con degradé en px:** recalcularlos con un `ResizeObserver` (acordeones y avisos cambian el alto: al abrir la FAQ se perdía el contraste). Si se saca la sección que anclaba un stop, moverlo (05/11).
- **Formulario con filtro primero:** si el lead no califica (ya tiene perfil en Despegar), se oculta el resto y aparece un aviso con botón a WhatsApp, en vez de dejarlo completar todo (05/11).
- **«Sacar fricción»** (Paid Media, 05/11): juntar sólo la info obligatoria; se sacan las secciones cuya info ya está en otro lado (beneficios extra, FAQ), verificando antes dónde queda cubierta cada respuesta. Se respeta lo que gustó del diseño y **el form no se toca sin preguntar**.

## 6 · Formularios: siempre dicen qué pasó (13/11)

Al tocar «Enviar» tiene que pasar algo visible **siempre, junto al botón**:
- **falta un dato:** cuál y por qué, con el campo en rojo y el motivo debajo, más un resumen al lado del botón;
- **enviando:** el botón con la ruedita y un texto («puede tardar unos segundos» si demora);
- **enviado:** la confirmación;
- **no enviado:** el motivo concreto (sin conexión, el servidor no respondió) y qué hacer.

Es UX básica: un borde rojo fino y un texto chico lejos del botón se leyó como «no hace absolutamente nada».

- **Nunca un campo trampa (honeypot) de texto.** El autocompletado de Chrome lo llena y el envío se corta en silencio (racimo-web, 13/11).
- **Probar antes de mostrar:** campos vacíos, a medio completar, con el autocompletado del navegador, servidor lento y sin conexión. Playwright no usa autocompletado: no alcanza.
- Implementación de referencia: `consulta.js` de la web de Racimo (ver `WEB-RACIMO.md`).
- En pxsol.com el formulario de prueba gratis es el nativo de la web: no se reinventa.

## 7 · Landing de campaña: la receta aprobada

**Temporada (16/10, «les encantó») y caso Ghilén (05/11).**

**Para qué es:** las landings de campaña son **remarketing**. El ad tiene dónde caer, y la landing
**cumple lo que promete el ad** y a la vez pide los datos con el CTA del pedido (05/11).

- **Sin menú**, con los logos arriba (ver el recuadro del menú, al principio).
- **Corta:** hero con formulario + «Nuestros clientes» (cifra, badges de reseñas, logos en movimiento) + footer. Nada de FAQ ni «más productos».
- **Formulario arriba del pliegue**, en desktop a 2 columnas y sin título de tarjeta. CTA en primera persona («QUIERO MI CUENTA»).
- **El hero repite el ad:** el mismo título, la misma píldora y el mismo símbolo visual. El CTA del ad («Leé el caso completo») es un ancla al contenido prometido.
- **Copy atemporal:** sin meses («ADELANTATE A LA TEMPORADA»), para no anclar la landing a una fecha.
- **Contexto con símbolos, no con fotos literales.** Ver `MIRADA-SIMBOLICA.md`.
- **Celular pensado aparte** (por ejemplo, la mano con máscara de degradé para que no se vea el corte).
- **Motion con scroll y sin pin** («el pin se siente trabado»): Lenis + GSAP locales, avisos que caen con el scroll, logos con inercia («mucho flow»).
- **Una línea de tiempo no se parece a la de otra landing** (Ghilén, 05/11: «muy parecida a la de Ads, buscá otra manera»): ahí se usó un calendario que se pinta, con un chip «antes → después» por semana.
- **Más acotada:** si el caso es largo, se fusionan secciones (punto de partida y solución en un bloque).
- ⚠️ De la receta de temporada **ya no valen**: el «footer corto» (va el footer global, §1) ni el H1 en Light con itálica (va `WEB-PXSOL.md`).
- Antes de armar, decidir si es **de producto** (con menú) **o de campaña** (sin menú).

**Referencia: landing Despegar 0 % «la página es el vuelo»** (04/11: «IDEAZA»; a Paid Media «le
encantó» sin menú), en la carpeta del proyecto «DESPEGAR 0% · LANDING». Recursos: cielo continuo calculado
por sección (mañana → atardecer → lavanda → violeta de noche) y recalculado con ResizeObserver;
altímetro fijo que se esconde en el pie y en celular; ventanillas con bisel y persiana que sube;
notificaciones en pila tipo iPhone que no tapan el H1; form con la pregunta filtro primero
(«¿Tu hotel ya tiene perfil en Despegar?» → si «Sí», mensaje + WhatsApp). Después del recorte de
fricción pedido por Paid Media (05/11) se sacaron las tarjetas de beneficios y la FAQ, porque su info ya estaba
en el hero, los pases y la letra chica (ver §5).

## 8 · Checklist antes de pasar el link a revisión

- [ ] Vista previa: menú v2 y footer reales, del esqueleto. **En Nexus: sin menú ni footer** (los pone el sitio).
- [ ] Hero en uno de los 4 formatos, con H1 en 500 (§2) y **una sola H1**.
- [ ] `--secpad` del esqueleto, sin aire duplicado entre secciones.
- [ ] Cabezas centradas y tarjetas con poco texto.
- [ ] **Responsive en 390, 1100 y 1440 px** (20/11), sin scroll horizontal ni elementos más anchos que la pantalla. Textos sin cortar ni pisarse, mockups legibles, recortes que no tapan texto. La captura de página entera en celular va a 1x: con más de 16.384 px de alto Chrome repite la imagen.
- [ ] Capturas revisadas con zoom (§5).
- [ ] Formulario probado con sus cuatro estados (§6).
- [ ] Logos oficiales, ningún logo de Pxsol escrito como texto.
- [ ] **Replanteo de una página existente: auditada contra la vieja** (links, datos de precio, secciones como blog, ecosistema o anuncios, y logos). El 04/11 se perdieron el 15 % de gestión y las notas del blog.
- [ ] Simulador de planes: arranca en el plan más barato (Starter) (04/11).
- [ ] Celular a 390: chips que no saltan de línea, `nowrap` en datos cortos, `&nbsp;` antes de «0%» (03/11).
- [ ] Si va a Nexus: el control final (menú, links, formularios), en **www.pxsol.com** y en las 8 versiones por país.
- [ ] Recién ahí, «listo». Si algo no se probó, se dice qué falta (20/11: «eso no es listo para publicar jajaja»).
