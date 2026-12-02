# Páginas de producto de pxsol.com: lo que se decidió en la renovación Q4

**Qué es:** el OKR «web 100 % lista» que Marketing le pasó a Diseño el 12/11/2026. Que las 17 páginas de
producto de **Hoteles** se sientan parte del mismo sistema, con foco en los **heros**. Se cerró el
24/11 con **15 páginas × 8 países publicadas en www.pxsol.com** (Hotel Ads sigue nativa).

Este archivo junta las **decisiones, criterios y recetas** que valen para la próxima vez que se toque
una página de producto. Lo técnico de cada página (plantillas y paquetes) está
en el `README.md` del paquete `paginas-producto-q4`. El sistema visual medido: `WEB-PXSOL.md`.

---

## 1 · Alcance que fijó Marketing (12/11)

- Sólo páginas de producto de Hoteles. **Afuera:** home, Precios y el resto.
- **No tienen que quedar iguales.** Unos productos piden más texto, otros video, otros logos de partners.
- **Los textos no se reescriben:** Marketing ya los revisó en cada página. Se trabaja sobre esos, palabra por palabra.
- Pasos: (1) datos de GA4 y Clarity, (2) qué necesita cada página, (3) criterios comunes de menú, márgenes, tipos, botones y radios.

## 2 · Datos primero (12/11)

- **GA4** (90 días, acceso Lector) y **Clarity** (30 días, proyecto «Pxsol»), leídos desde el navegador, sin API.
- Relevamiento guardado en `sistema-pxsol/referencias/web-pxsol-2026-11-12/DATOS.md` y `heros/`.
- Hallazgo clave: **RMS = 61 % de las vistas de producto**, tráfico pago (sobre todo Colombia), se van a los 7 s y en celular sólo el 17 % pasa del primer cuarto. Prioridad 1: RMS y Motor.
- Los resúmenes van en dos columnas: **«lo que funciona» y «lo que podría funcionar mejor»** (sin «un poco»).

## 3 · Regla común del hero (Figma de repaso, 19/11, aprobada por Marketing el 20/11)

Se pidió un **repaso fino manual** de todos los heros lado a lado («para no tener tantas
revisiones»). Quedó esta regla:

- **H1** Work Sans 52/500, hasta **2 líneas** (unos 45 caracteres), columna de texto de unos 640 px.
- **Epígrafe** con «+», 14/500.
- **Bajada** 18/400, hasta **120 caracteres**.
- **Un solo CTA:** píldora de 56 px, radio 100.
- **Fondo:** #F7F8F8 claro o #000017 oscuro. Las 6 que ya eran oscuras (RMS, Página web, Agentes IA, GDS, Channel, POS) siguen oscuras, **todas con el mismo navy** (decisión de Diseño, 16/11). Las demás, claras con un solo tono del producto. El criterio: «que no sea un cumpleañitos».
- **Todo entra en 1440 × 900.**
- Se sacan del hero: descripciones largas, rating y checks.

Dónde vive: Figma `PXSOL - Rediseño Web (copia)` `q4I1neadVuFMRazguCO7gC`, página
«🌐 REPASO HEROS WEB · 19/11» (5137:951): REPASO 5136:12878 y PROPUESTA 5136:13500. Los ids del
Q4 (`wJbh0ttJpdRvcx6RTsTBr4`, 11625:2) quedaron viejos.

## 4 · Qué pidió Marketing en cada hero (20/11)

- **Sin comentario = aprobado:** RMS, Motor, Conversa, Redes, Página web, Hotel Ads (como está), Huésped+, POS, B2B, Pagos, ERP, GDS.
- **PMS, Channel y CRM:** «hero más dinámico, con algún motion graphic para los productos estrella». Se hicieron en modo interfaz: PMS = plano de ocupación con reservas que entran y la ocupación que sube; Channel = Tarifas y Disponibilidad con una reserva de Booking que baja el inventario y sincroniza los canales; CRM = WhatsApp → Pxsol IA cotiza → reserva → segmento → campaña. Corren una vez y quedan quietos. Aprobados el 20/11.
- **Agentes IA:** se presentaron dos versiones (A árbol actual, B órbita 3D con chibis) y **se eligió la B** (20/11).
- **Página web:** sacar «migración asistida, sin tiempo de inactividad» (quedaba raro) y título corto.
- **Channel:** el mapa 3D con bordes «se va de la marca».
- **PMS:** «es el producto estrella», la imagen tenía que ser más dinámica.
- **Reputación:** salió del alcance (19/11). No se entendía qué producto era.

## 5 · Criterios de Diseño para las páginas completas (16 al 20/11)

**Dirección gráfica (16/11):** el sistema de la web, pero con **mirada simbólica** como la landing
de temporada (`MIRADA-SIMBOLICA.md`). Cada página es gráfica, con **recortes de objetos que cuentan
el beneficio**. Ejemplos que se usaron: Motor = dueña relajada con el celular y avisos «Reserva
directa»; RMS = binoculares; Conversa = anteojos; Redes = cámara; Pagos = billetera; Channel y GDS =
pasaporte; Agentes = auriculares; B2B = valija abierta.

- **Recortes con sentido.** Las copas decían «evento»; para POS («restaurante o room service») se buscó otro objeto sin mostrar comida (17/11). Ver conflicto abajo.
- Nada de 01/02/03 para numerar tarjetas («muy IA»). **Sí** se dejan los números de los pasos de un proceso (20/11).
- Poco aire entre y dentro de las secciones, retícula de 12 columnas. Que respire, pero sin quedar aplastado (17/11).
- Si una sección queda sin gráfica: recortes estéticos y con sentido, o mockups y pantallas de Figma (GRÁFICAS DE PRODUCTOS / PRODUCTOS), siempre los **más actualizados** (17/11).
- Todo legible y HD: nada pixelado. Imágenes chicas se suben a HD con IA sin cambiar nada; **los logos nunca se tocan** (16/11).
- **Énfasis sobre fondo oscuro:** color claro con contraste, nunca un degradé oscuro (Channel, 17/11).
- Nada de formas que no están en el manual: el medio círculo beige de ERP se cambió por un degradé (17/11).
- **Mockup de navegador:** siempre con los tres puntos de color (#FF5F57, #FEBC2E, #28C840), la URL en una píldora y un borde. Si quedan claritos, «no se nota que es un navegador» (17/11).
- **Respetar lo que Diseño movió a mano** en Figma (la tarjeta «Vos» de Agentes, 19/11).

**Receta «premium» aprobada (GDS, 19/11):** logos en un solo tono, cifra grande en Light con la
moneda chica en gris, epígrafes en versalitas espaciadas, **aire en vez de cajas** y sombra teñida
suave. El criterio: «dale con los cambios mientras no salgan del sistema de diseño».

**Motion en hover (Agentes, 20/11):** respuesta en menos de 200 ms y giros de 700 ms como máximo,
easeOutCubic. Nada de colas largas de expo («lento, raro»). Se selecciona sólo con `pointermove`
real. Lo único continuo puede ser luz que corre; **nada gira en bucle**.

## 6 · Preguntas frecuentes unificadas (17/11)

Había 5 variantes distintas. El criterio: «que no haya que scrollear tantísimo… muy grande, con 0 diseño».

- Un solo componente en **todas** las páginas: **tarjetas en 2 columnas**, compacto, sin la columna gigante «Preguntas frecuentes» y sin blanco de sobra arriba y abajo.
- Las respuestas de las preguntas cerradas no están en el HTML de la nativa (React las pinta al abrir): se sacan del **JSON-LD FAQPage** (`acceptedAnswer.text`).

## 7 · Sección de diseños en Página web (18/11, aprobada por el líder de Web)

- Una sola sección `#templates` «**Diseño personalizado para cada alojamiento**», con pestañas por **tipo de alojamiento**: **Hoteles · Alquiler temporario · Marketplace**. Multihotel es un tipo de Marketplace, no va aparte.
- Cada diseño se muestra en **notebook + celular al lado** que recorren el demo real (aprobado). El acento cambia por tipo (verde de Página web, jade de VR).
- 🚫 **No usar la palabra «template» en la web** (18/11): se dice «diseño».
- No prometer «en minutos» si la misma página dice que la migración lleva de 2 a 4 semanas.
- Los demos de producto (`*.hotel-demo.com`) repiten fotos entre diseños: si se nota, usar otra foto del mismo demo en la vista previa y avisar a producto.

## 8 · Cómo se presenta la revisión (scope, 16 al 19/11)

Se usó una página de revisión privada, compartida sólo con el equipo.

- **Nada técnico arriba.** El resumen va como «Las decisiones detrás de la renovación», cada una con su dato de GA4 o Clarity. Nada de «sin JS» ni «se ve aunque falte el código».
- Antes y después de cada página, escritorio y celular, **página entera** y heros a 2x.
- **Sin «Pedir cambios»** que dispare acciones automáticas: quedan «Aprobar» y un «Comentar» propio que guarda nombre y hora en la base de la página.
- **No prometer lo que no está confirmado** («al publicar se va a ver con motion»).
- **Cada cambio en un borrador se refleja en el scope en el momento** (17/11).
- Cada decisión se justifica antes de presentarla.

## 9 · Lecciones que costaron caro

- **Los borradores siempre son la PÁGINA COMPLETA** lista para publicar, con foco en el hero. Los de «sólo hero» no sirvieron y se archivaron (16/11).
- **Clonar URL no trae el JS:** contadores en 0, listas vacías, carruseles y organigramas invisibles.
- **Partir de la versión nativa, no de la publicada vieja:** en noviembre convivían la de HubSpot, la nativa de Nexus y la publicada en www.
- **El formulario de un clon no envía** (20/11). Por eso los borradores no se podían publicar y la tarea quedó vencida.
- **Al reemplazar un hero, borrar también el script del hero anterior** (PMS, 25/11: error `offsetWidth`).
- **Cada devolución se anota apenas llega**, con su estado, para que no se pierda (17/11).
- **Ruta en el entregable de las fichas:** en Nexus › Verticales › fichas de producto se cargó el link al borrador como recurso «Solo interno» (18/11). Cuando la página está publicada, se cambia por la pública.

## Conflictos abiertos

- **Recortes de llave y campana** (POS room service, llave del PMS, nov 2026) contra `REGLAS-DE-ORO.md` §3.6 «sin llaves físicas, campanas ni objetos antiguos». La regla de oro es posterior; el PMS ya pasó a tarjeta-llave vector (19/11). A preguntar si la campana de POS sigue.
