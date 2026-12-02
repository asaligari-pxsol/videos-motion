# Pxsol Vacation Rentals (PXVR) · reglas de piezas y lo aprendido (oct a nov 2026)

La identidad de PXVR (logo, verdes, Work Sans, aro de vidrio, vocabulario) está en el Figma PX VACATION RENTALS (`FIGMAS.md`) y en el repo `PXSOL-VACATION-RENTAL`. Las promos, en `GRAFICAS-PROMO.md` (acento lima). Las portadas de destacadas, en `PORTADAS-DESTACADAS.md`. Este archivo suma lo que Diseño y Marketing corrigieron en las piezas de VR.

**Figma:** GRÁFICAS DE PRODUCTOS 2026 `N0lnfbSSEd7lvRt7JUtZ8T`, página ⌛VACATION RENTAL. **IG:** @pxsolvacationrentals (se ve sin login). **Web:** pxsolvr.com.

---

## 1 · La interfaz es SIEMPRE la de PXSOL VR (17/11)

- En una pieza de VR, la pantalla de producto lleva **PX con la X jade** arriba a la izquierda. **Nunca** la de Pxsol Hoteles con la X roja. Antes de poner una pantalla, mirar ese logo.
- Fuente: GRÁFICAS DE PRODUCTOS, sección `2774:1187` «PMS · GESTOR · desktop 1440», 15 pantallas: 01 Inicio · 02 Calendario (`2766:162`) · 03 Cobros · 04 Propietarios · 05 Liquidación · 06 Unidades · 07 Reservas · 08 Operación · 09 Bandeja · 10 Detalle de unidad · 11 Tarifas · 12 a 14 Portal (ingresos, liquidaciones, calendario) · 15 Huésped+. Origen: el HTML de Claude Design.
- Para exportar a 2x: clonar la pantalla en una página TEMP, `rescale(2)`, screenshot y borrar la página.
- ⚠️ El «Portal del Propietario» de `PXSOL-VACATION-RENTAL/assets/landing/` lleva la UI de Hoteles: no usarlo (error del webinar VR, 17/11).

## 2 · Airbnb es la palabra clave (26/10)

- El público de VR vive en Airbnb. **Cuando se nombra, va su logo**, y en el copy va primero cuando se enumeran canales.
- **Globitos de canales:** círculos blancos **sólo con el isotipo** (nada de wordmarks), con sombra suave tintada, sueltos alrededor del mockup o la foto, en distintos tamaños. **Airbnb el más grande** (≈ 200 px en 1080; los demás ≈ 136 y 120). Componentes `globito/airbnb|booking|expedia|whatsapp` en la sección «LOGOS DE CANALES · VR».
- Isotipo de Booking («B.» 2022) de Wikimedia Commons, en `sistema-pxsol/marca/logos-terceros/originales/booking-isotipo-2022-commons.svg`. Despegar no está a color: no se usa hasta tener el oficial.

## 3 · Fotos y composición (26/10)

- «Acá es **arquitectura, diseño, turismo, pero bien chic, orden**». Fotos con **canto recto**, sin bordes redondeados. Encuadres ordenados (simetría, líneas).
- Mockups grandes y **a sangre** (laptop ≈ 820 a 945 px en 1080 saliendo por la izquierda; celular en mano ≈ 1030 px saliendo por la derecha).
- **«NO DEBEN VERSE DISEÑADAS CON LA MISMA plantilla»:** en una tanda, cada placa con su disposición (oscura o clara, foto a sangre o en banda, texto arriba o abajo), conservando el gesto del concepto.

## 4 · Stop scroll: tamaños y zonas (16/11, orgánicos)

| | Feed 4:5 | Story 9:16 |
|---|---|---|
| Titular Light | **80** (110 si es una palabra o frase corta: «Cuánto.») | **96** |
| Bajada Light | **46** | **48** |
| Tareas o listas | 38 o más | |
| Zona segura | todo por encima de y 1154 | entre y 250 y 1580 |

- **Logo siempre sobre una superficie sólida** (bloque de color, blanco o tarjeta), nunca sobre la foto. Si arriba hay foto, el logo baja al bloque o entra en la tarjeta.
- **Flecha de deslizar** abajo a la derecha (x 936, y 1050). El texto en esa franja mide 840 de ancho como máximo.
- **Viudas:** cortar a mano o acortar la frase.
- Al agrandar textos, **rearmar la pila** (etiqueta, titular, bajada, CTA) y volver a medir. No agrandar y dejar las posiciones viejas.

## 5 · Ads · VR REIMPACTO (pedido de Marketing, 26/10)

Reactivación de alojamientos descalificados. Doc fuente: «VR REIMPACTO · Estrategia y copys.pdf».
- **Decisión de Paid Media (26/10):** una sola línea «Te presentamos» (sin S1 ni S2), en **voseo para AR y tuteo para el resto**. En la pauta **no se segmenta por tipo de alojamiento** (sólo en mails), pero las placas por tipo gustan porque «visualmente les habla».
- Secciones vigentes: S2 AR `3424:2029` · S2 CL `3474:5696` · S2 CO `3474:13981` · BENEFICIOS AR `3471:5661` · CL `3478:9232` · CO `3478:13334` (seña, liquidación con la pantalla real 05, demo).
- **La fila meta 4:5 son los masters**, acomodados a mano por Diseño. De ahí salen: PMAX = rescale · story = reflujo (texto anclado, foto elástica, 250 arriba / 290 abajo) · 1:1 y 628 = dos columnas con la foto a sangre. Si cambia un master, se vuelven a sacar sus 4 tamaños.
- Masters con fila de **chips de beneficios con tilde** (Regular 28, 4 chips que no repiten el titular), sólo en 4:5, PMAX y story.
- **Chile en tú** («Pide una demo», «casa en arriendo», «calendario» y no «grilla», «hotel pequeño»; seña = «abono»). **Colombia en neutro** con CTA en infinitivo («Agendar una demo», «apartamentos turísticos», «casa vacacional», «hostal», «aseo»; seña = «anticipo»). Banderas: componentes `bandera/chile|colombia`.
- **Motion:** sólo Meta 4:5, story y Google 1:1. Entrada escalonada 0 a 2,3 s (logo, etiqueta, titular, bajada, chips, globitos con Airbnb primero, CTA); la pantalla real se pinta por filas; vida (ondas, hover y press del CTA, ping); salida inversa; loop sin salto. **Las fotos no se mueven** (sin Ken Burns).
- Van sólo en PNG: Google 1200×1200, 1200×628, PMAX 960×1200 y ChatGPT 1200×1200.
- **Trampa de Figma:** al cambiar `characters`, la capa de texto se renombra. Buscar por rol, no por nombre.
- Export 27/10, en la carpeta del proyecto: `VR REIMPACTO/ADS/<PAÍS>/<TIPOS | BENEFICIOS>/<formato · tamaño>/<frame>.{mp4,png}`.
- **Mails:** Marketing los arma en Claude Design (proyecto VR PMS); Diseño prepara los assets y revisa el HTML. Criterios del rediseño v2: hero con foto sin texto horneado, zooms legibles de pantallas reales, un solo bloque oscuro (el cierre), CTA de demo arriba y al final, canales con Airbnb más grande.

## 6 · Orgánicos y calendario

- **Reutilizar antes de diseñar** (12/11: «usá las piezas que ya tenemos; los copies, de última»). Cruzar Figma con lo publicado en IG.
- Mostrar cada fila **como se publica**, con las placas numeradas («1/6»). Si son opciones, decir «OPCIONES (se elige 1)».
- **Calendario de publicaciones en una página web** (lo que gustó, 12/11): arriba poco texto (hero de una línea, pilares y directo el calendario), **preview de cada pieza adentro del calendario** y visor grande para revisar. Los MP4 viajan con la página (`prev/` 720 px y `prev/hd/` 1080, CRF 20 a 22, sin audio). Antes de publicar, correr el script con un DOM falso y abrir la página en Chrome: chequear sólo la sintaxis no alcanza.
- Si ya hay un plan de otra persona (los videos UGC), se integra: sus días quedan, se sacan los temas repetidos.
- **Videos UGC:** la cuadrícula de fondo de esos videos está aprobada por Marketing. La regla de no usar cuadrículas es para nuestras gráficas.
- **Stories:** cada una son dos publicaciones (IG sin botón, con sticker; FB con CTA en la gráfica). Ver `WORKFLOW-RRSS.md`.
- **Export «super premium» para Nexus:** render ×2 en Figma, bajado a 1080 con lanczos, BT.709 etiquetado, CRF 14, AAC mudo y faststart. Motor de motion `sistema-pxsol/herramientas/figma-motion-senior-vr.js` (las filas de las pantallas reales se arman en secuencia; `baseValue` = valor visible, si no la PNG sale vacía). **Clonar de los originales**, nunca correrlo dos veces sobre el mismo frame (13/11).
- **Programación VR:** carrusel en MP4 sólo a IG; FB con los PNG en otra publicación; LinkedIn con el PDF (13/11).
- Links con UTM `utm_campaign=vr_reimpacto&utm_content=<pieza>`; la bio va a `/es-ar/demo`. Nombres de archivo con el orden de publicación.

## 7 · Abierto

- «Link de pago para la seña», «prueba gratis» y «demo de 30 min» vienen de los mails, no de la web: confirmar.
- Un carrusel dice «1 a 10 unidades» y los fijados «una unidad a un edificio».
- Placa 1920×1080 para video horizontal de PMax (el 1200×628 no es 16:9).
