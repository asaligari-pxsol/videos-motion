# Kits Q4 por vertical · qué se entregó, dónde vive y qué se aprobó

Registro de cada kit del OKR «Entregables visuales para cada área». Las **reglas de diseño** que salieron de estos kits están en `APRENDIZAJES-KIT-VERTICALES.md`; las de brochures, en `BROCHURES.md`; las de Pxsol IA, en `PXSOL-IA.md`.
Acá va lo de cada proyecto: piezas, IDs de Figma, decisiones de cada líder de vertical y lo que quedó abierto.

---

## 0 · El proyecto

- **KR de Diseño (Q4 2026):** «Mkt · Entregables visuales para cada área», **meta 30, peso 15**. Lo pidió Marketing el 06/10.
- **Kit por vertical:** ficha o brochure comercial · pieza de lanzamiento (4:5 con motion, GIF del mail y mail de 600) · video de adopción 4K (16:9 + 9:16).
- **Criterio de toda pieza:** **relevante, alcanzable y medible** (08/10).
- **Cuenta lo entregado aunque el líder no conteste** (13/11). Al 13/11: 25/30.
- **Olas:** 1 = Channel, Motor & Pay, POS/RMS/Huésped+ · 2 = Ads, CRM, Pxsol IA · 3 = PMS, Web, Onboarding (ERP en pausa). Ventana de la Ola 3: 30/11 al 15/12; medición 16 a 18/12.
- **Seguimiento:** las hojas del kit (artifact con un JSON `const D` que se edita y se republica en la misma URL) y el doc «Kit visual por vertical» de Marketing. Cada avance se anota ahí.
- **Figma de trabajo:** PRODUCTOS `XGcwb70BjZXH0TyrlYgYOI`, una página por producto. El link de «puede ver» funciona sin cuenta (probado 20/10).
- **Criterio «hacia adelante»** (10/11): no se rehacen ahora las landings ya entregadas con el estilo viejo (Channel `channelmanagerpxsol.netlify.app`, RMS + Huésped+ + POS `rmshuespedmasypos.netlify.app`, Motor & Pay). Primero las verticales que faltan; al final del proyecto, **revisión general**: lo que se use, bien, y lo demás queda como recurso. Técnica para bajarlas de Netlify y rehacerlas: el `build.py` de la carpeta `_src` de la landing de Hotel Ads Q4 v2.
- **Videos por kit: 3 por vertical como máximo**, una idea cada uno, siempre en 16:9 y 9:16. Si el líder da dos prioridades más un paso previo, van 3 videos y el paso previo dentro del cuerpo (12/11).
- Antes de armar la hoja de un líder, leer **toda** su propuesta comercial para no inventar datos (Ads, 12/11).
- **Viralizador de Nexus** (12/11): Marketing › Viralizador › Pxsol Software, «Un guion», «Ficha de producto», «Sin voz», pegar la tabla (se carga desde Chrome; tarda 1 a 3 min; si hay otro análisis abierto en la cuenta, el resultado queda en «Revisiones recientes»). A cada sugerencia, «Me sirve» o «No me sirve» con su porqué, y guardar. Se acepta cuando la lectura no da (3 palabras/s) o un tramo queda sin texto; se acepta un botón con la acción, corto («Cotizá desde el chat»). **No se acepta sacar un requisito del líder.** Si pide «A CONFIRMAR» y el dato está en una pantalla real, se responde con la fuente.

### Verticales

| Vertical | Nota |
|---|---|
| Channel | la más desactualizada: tomar nota de todo |
| Motor & Pay | Motor y Pay **separados** |
| RMS · Huésped+ · POS | ranking RMS 1 · Huésped+ 2 · POS 3 |
| Pxsol IA | la ficha en Nexus tiene un referente aparte del líder |
| Ads (Studio) | |
| CRM | |
| PMS | |
| Web | |
| Onboarding | sin respuesta al 24/11 |
| ERP | en pausa (18/11): no se arma ni se manda nada de ERP |

### Cómo se habló con los líderes (14/10)
- Reunión de 20 min o mail. En la reunión, **2 decisiones** (qué contamos y a quién) + material. No preguntar lo que ya dice la Ficha de Producto de Nexus.
- Preguntas pieza por pieza: ficha = qué resaltar + objeción frecuente · lanzamiento = qué novedad + qué tiene que hacer el cliente · video = qué función usar más + dónde se traba.
- Lo medible (qué número, de dónde sale, adónde lleva el QR) va **por mail después**.
- No preguntar quién valida: **valida Marketing**; los líderes revisan detalles.
- Antes de escribirle a alguien, **verificar que siga activo** (caso ERP, 18/11).

---

## 1 · PMS · Ola 3

**Qué pidió el líder de PMS (20/11 y reunión del 25/11):**
- **Web Check-in = prioridad 1** (sólo **PMS Enterprise**: el mail no va a toda la base; mensaje «ya lo tenés incluido, activalo»). **Caja Diaria = prioridad 2** («nadie la usa»; público: gerentes de hoteles chicos; objeción «confío en mis recepcionistas»).
- **Dos videos por función:** externo (beneficio, para quien no lo tiene) + adopción (para quien lo tiene).
- Informes: ángulo «las decisiones que perdés por no verlos» (revenue por canal, comparativa anual). Plano de ocupación: sirve para vender.
- **No mencionar Nova** (el PMS nuevo) sin OK del líder de PMS.
- El kit sirve en dos frentes: comercial (vendedores) y adopción/upselling. PMS no tiene equipo comercial propio.

**Qué se entregó (01/12, a revisión del líder y de Marketing):** carpeta `KIT PMS Q4 · VIDEOS`
- **Brochure PDF** 25 hojas, 4,98 MB (1,33x q76). Figma ✅PMS `4:3382`, sección `2880:340` «PMS · 2026 · CONTENEDOR PDF · v2 Q4» (el original `2257:3548` quedó intacto). Orden de la estadía. Hojas nuevas: 11 Web check-in en marcha `2880:10039` · 17 Cierre de turno `2880:10063` · 18 Informes `2880:10087` (captura real `2890:341`) · 19 Qué informe usar `2880:10111` · 23 Planes `2880:10135` (de `nexus_get_planes_por_producto`).
- **Brochure digital** sin formularios ni CTA de alta («es un brochure actualizable y escalable que muestra las pantallas con motion»). Fuente: `sistema-pxsol/web/paginas-producto-q4/pms-brochure-digital/`. Publicado como artifact privado.
- **Piezas** (sección `2883:351`): placa 4:5 Web check-in `2883:352` (con pasaporte genérico IA detrás de la mano) · placa Caja diaria `2883:371` (clara, con calculadora) · mails 600 Web check-in `2884:341` y Caja `2884:1195` (también como artifacts).
- **8 videos** (Web Check-in externo y adopción, Caja externo y adopción, en 16:9 y 9:16). Código en el proyecto de videos, `src/reels/pms/`. 16:9 en lenguaje **inmersivo** (`VIDEO-INMERSIVO.md`). Versión `CON MÚSICA\` aparte.
- **Landing abajo del hero** v2 (HTML `sistema-pxsol/web/paginas-producto-q4/pms-abajo-del-hero/`, Figma `2906:341`). Pasa a la página real **sólo con OK de Marketing**.

**Correcciones:**
- 27/11: sobre con billetes → **calculadora**; videos **mudos**; 16:9 rehecho inmersivo.
- 30/11: placas «pobres» → sin variante oscura, con recortes que apoyen (pasaporte en «muestra el documento y pasa»). Landing: pantallas reales sin recortes, zoom a la parte que interesa, apoyo emocional.
- 30/11: videos re-renderizados con la regla de tiempo de lectura.

**Abierto:** links de CTA de los mails (los define el líder) · remitente · validar con el líder los pasos del cierre de turno · si Caja Diaria está en el plan básico (el líder dijo que sí, su material decía Professional + Enterprise: chequear en Nexus) · la calculadora suma $ 486.200 y la captura real de Caja muestra otros saldos · en la captura de Informes, RevPAR > ADR algunos días.

---

## 2 · CRM · Ola 2

**Qué pidió el líder de CRM (12/11):** lo que más quiere que se use en temporada alta es **Conversaciones con el Agente de IA y el cotizador** (atiende 24/7, cotiza y manda el PDF desde el chat). Segunda: **Email Marketing de pre-temporada**. Métrica: cotizaciones enviadas desde el chat.
- **Cuidados:** no prometer campañas de WhatsApp marketing (no existen) · no mostrar atribución ni ROI de Email Marketing · Conversaciones y el Agente de IA son de **CRM Enterprise**.
- **Regla (CRM, 18/11): el WhatsApp se conecta a Pxsol o a Conversaciones, NUNCA «a Meta»** (ni logo de Meta).
- Los «mini videos CRM» que hizo otra persona **no son referencia** (fondos rojos, marca mal usada, muy IA).

**Decisión de Diseño (12/11):** 3 videos, cada uno en 16:9 y 9:16: Agente de IA · Cotizador · Email Marketing.

**Qué se entregó (17/11, enviado al líder y a Marketing):**
- **Videos 4K** con cámara y música («Way To Freedom», tramos distintos). Carpeta `CRM · KIT Q4\VIDEOS 4K · con música y cámara`. En Drive: Recursos por producto › CRM › 2. Videos › Kit Q4 · Temporada alta.
- **Brochure** «BROCHURE CRM · EMAIL MARKETING 2026» (`2137:40`, página ✅CRM `67:1161`) con 3 hojas nuevas: Agente de IA `2846:409`, Cotizador `2846:448`, Cómo se arranca `2846:486`. Sin el «41,7 % de apertura» ni comparativas. PDF en la carpeta de Drive del kit.
- **Lanzamiento:** sección `2847:427`, placa 4:5 `2847:428` («Las consultas de las 03:12 ya tienen respuesta.», reloj de arena a la izquierda del chat). Mail 600 `2856:531`, borrador en Nexus › Correos, firmado por el líder de la vertical («Vertical Lead CRM») y con su nombre en el remitente («<Nombre> de Pxsol CRM»).
- **Landing** = borrador de la página CRM del OKR de heros (/es/producto/crm-hoteles), sin publicar, con la sección «Temporada alta · Conversaciones». «Me encanta como quedó.»

**Aprobado y corregido:** horizontales «re bonitos»; gustó mucho el contador de consultas sin responder (13/11). Se pidió «un poquito más gráficos» → cámara que mueve sólo la capa de objetos. En verticales el texto quedaba bajo el nombre de la cuenta de Reels → todo baja (`translateY(167) scale(0.82)`).

**Regla (17/11):** **no mover, renombrar, borrar ni re-subir** los archivos del kit en Drive ni los borradores de Nexus: los links ya se mandaron. Se cambia el contenido conservando el link (Drive: «Administrar versiones › Subir nueva versión»; Nexus: mismo borrador).

**Abierto:** frases de ROI/apertura, tuteo y logos de clientes en el cuerpo de la página CRM.

---

## 3 · Motor & Pay · Ola 1 · **primer kit cerrado (04/11)**

**Qué pidió el líder (14/10):** Motor y Pay separados (6 piezas). Motor: lanzamiento = Paquetes (sólo Enterprise) + nuevas Promociones y Medios de pago; video = **Acuerdos** (tarifas para usuarios con convenio). Pay: ficha dinámica sobre su artefacto (comparador de proveedores); lanzamiento = **Wompi** Colombia; video = link de pago y cobrar la reserva.

**Qué se entregó** (carpeta `MOTOR DE RESERVAS · KIT Q4`; Figma página ✅MOTOR DE RESERVAS `15:169`):
- **Brochure Motor** sección `1475:80`, 19 hojas (nuevas 08 Paquetes `2481:370` y 09 Acuerdos `2481:529`). PDF 1,4x q80 = 4,87 MB. ⚠️ Las hojas sueltas «MOTOR · 2026 · 18…34» (`2340:*`) son la **copia vieja**: no exportar de ahí (error del 04/11).
- **Brochure PxsolPay** sección `2486:372`, 12 hojas (portada, punto de partida oscura, por qué integrar, cobrar la reserva, link de pago, medios de pago + IA, procesador o pasarela, por país y tabla de funcionalidades como **MÓDULOS actualizables**, Wompi, el 0,5 %, cierre). PDF 2x q86 = 4,83 MB.
- **Lanzamiento** sección `2515:384`: carrusel Motor 4:5 de 5 slides (`2515:385`, `2515:467`, `2516:384`, `2516:477`, `2516:505`) · placas Pay V1 Wompi `2516:525`, V2 oscura `2542:385`, V3 editorial `2542:469` (la Wompi «re contra gustó» y se pidieron 2 más distintas). Todo MP4 12 s BT.709 + PNG 1080×1350.
- **Mail Wompi** `2518:392`, en **tú** (Colombia). Borrador en Nexus › Correos: botón «ACTIVA WOMPI» → `https://pms.pxsol.com/apps/marketplace/main.html` (no a la página de venta, que es para no clientes) + link a reunión con el equipo de Pxsol Pay.
- **Videos** Acuerdos y Pay «Cobros», 4K con música suave (−20/−21 LUFS).
- **Landing brochure digital Motor + Pay:** borrador Nexus `/es-ar/motor-y-pxsolpay`, ya con el sistema web. **Se publica sólo con OK de Marketing** (el líder ya aprobó). Versión Netlify vieja `motordereservaspxsol.netlify.app`.

**Correcciones del líder:**
- 04/11: sacar «Comparador de precios con las OTAs» de Professional · los convenios llegan «por mail o WhatsApp» (video y reel rehechos).
- 13/11: **Izipay es PASARELA, Perú**, sin devoluciones ni cuotas.
- Datos dudosos no se publicaron: las cifras de transacciones y montos y el «+23 %» de la hoja 13 del Motor.

**Ajustes a mano de Diseño en Pay (19/10, no pisar):** mockup Mokker del celular con «Pagar» a la vista en la portada, sin notebook · títulos en 2 líneas largas · iPhone más grande en 05 · banderas en círculo de 40 px en 08.

**Abierto:** acento de Pay en la web (se usó `#1C1183`, el azul de la tabla del líder; confirmar con Diseño) · remitente del mail Wompi.

---

## 4 · RMS, Huésped+ y POS · Ola 1

**Qué dijo el líder (14/10):** ranking RMS 1 (sus videos ya trajeron clientes) · Huésped+ 2 · POS 3 (sólo hoteles con restaurante). Funcionan los **videos cortos paso a paso y el GIF en el cuerpo del mail**. Remitente con nombre de persona, sin «marketing». Fichas dinámicas, no PDF estático.

**Qué se entregó:**
- **Brochure POS** página ✅POS `84:989`, sección `2549:19`, 11 hojas (color de producto POS `#C03676`). Recurso simbólico: porta-cuenta de cuero con el ticket «CARGO A LA HABITACIÓN 402» (`2551:19`), **sin pluma**.
- **Brochure RMS** nuevo, página ✅RMS `1167:525`, sección `2575:4`, 12 hojas (el viejo «BEHANCE RMS» `1167:526` intacto). Portada: foto de la mañana en la terraza con la notificación «Ajusté las tarifas del fin de semana».
- **Brochure Huésped+** de Diseño `1883:976`, ahora 21 hojas (07 Llave, 09 Mensajes, 14 Staff App, 19 Planes, con su plantilla).
- **Lanzamiento por producto** (placa 4:5 + GIF 1040×720 + mail 600, remitente con el nombre del líder «<Nombre> de Pxsol»): RMS `2608:4` («Tus tarifas, listas *antes del café*») · POS `2610:19` («Pide desde la cama. *Llega a la puerta*», con la Mozos App) · Huésped+ `2611:732` («Llega de madrugada. Entra solo.»).
- **Landing RMS + Huésped+ + POS:** https://rmshuespedmasypos.netlify.app/
- **Videos:** RMS 16:9 + 9:16 (32 s), Huésped+ 16:9 + 9:16 (33 s), reel RMS Reglas (30 s). Video POS → propuesto para Q1.
- **Entrega 26/11:** carpeta de Drive «KIT Q4 · RMS, HUÉSPED+ Y POS» (dentro de las gráficas entregables del proyecto), con 01 BROCHURES PDF · 02 LANZAMIENTO · 03 VIDEOS 4K. Mail RMS en Nexus como borrador.

**Aprobado y corregido:**
- Brochure RMS: se sacaron los mockups viejos («estaban muy feos») y se pidió **más emoción y beneficio, menos «revenue aburrido»**.
- Las cifras del brochure viejo de RMS (+18,7 % RevPAR, 94 % precisión) no se usan: sin fuente. La pantalla `rmsplanes` del Navegador contradice a Nexus.
- Videos RMS: «los que tienen mejor narrativa» (precio como hilo 42 → chat → grilla → canales; luz de la mañana).
- La **Mozos App no existe**: se armó en el estilo del PMS (`2615:19`) y Diseño la pasó por Mokker (`2616:1697`).

**Abierto:**
- **Brochure Huésped+ retenido:** la portada tiene el logo de **Radisson** (no es cliente) y la hoja 02 cifras sin fuente. Consultado a Diseño.
- Faltan los borradores de mail de POS y Huésped+ y subir los GIF a Nexus › Marketing › Archivos.
- ⚠️ La campana de room service del lanzamiento de POS (19/10) choca con la regla posterior «sin campanas ni timbres» (`NO-MUY-IA.md`, 18/11 y 24/11).

---

## 5 · Pxsol IA · Ola 2 · cerrado 06/11

Sistema de la vertical y checklist: **`PXSOL-IA.md`**. Acá, lo que se entregó.

**Qué pidió:** este Q y el próximo, **100 % clientes actuales** (adopción). Lanzamiento = **plantilla reutilizable de novedades** alimentada por la ficha, más la app mobile cuando salga. Objeción n.º 1: la **confianza** («¿y si se equivoca?»).

**Qué se entregó** (carpeta `PXSOL IA · KIT Q4`, con LEEME en la raíz):
- **Brochure** «AGENTES IA 2026 · PDF» (`1308:2`, página ✅AGENTES IA `1275:240`): 24 hojas (7 nuevas, de la 16 a la 22). PDF 1,33x q80 = 4,99 MB.
- **Lanzamiento** sección `2726:177`: Novedad 01 placa `2735:2` y story `2740:2` · GIF `2740:66` · plantilla `2744:2` y variantes `2807:2/316/630/944` · Muy pronto `2745:2` · mail `2727:365` · ventas `2728:2` y `2728:52`. RRSS programadas en Nexus (06/11).
- **Plantilla editable en HTML** (`LANZAMIENTO\PLANTILLA DE NOVEDADES · EDITABLE (HTML)\`): 5 diseños, 7 chibis, 1 a 4 pasos, modo mover.
- **Video de adopción inmersivo** 16:9 y 9:16, 4K con música (proyecto de videos, rama `pxsol-ia-adopcion`).
- **Landing publicada: https://www.pxsol.com/pxsol-ia** (verificada 17/11), con la sección «Todas las rutinas que podés hacer con Pxsol IA» (32 prompts, buscador, «Copiar prompt»).
- **Aprobación del líder (06/11):** «Me encanta cómo quedaron las piezas».

**Abierto:** Drive de Pxsol IA · videos a YouTube no listado y links en la ficha · validar las rutinas «Por producto» con el líder o el referente de la ficha · **nombre vigente: «Modo Shadow» (ficha de Nexus) o «nivel Supervisado» (hoja de ventas 06/11)** · los videos todavía muestran la respuesta vieja de la cuna.

---

## 6 · Web · WEB & MARKETING · Ola 3

**Qué pidió el líder (19 y 20/11):**
- **El producto y el contrato cambian de nombre: de «Web» a «WEB & MARKETING».** Usarlo en toda pieza nueva (la página renovada de pxsol.com todavía dice el nombre viejo).
- **Brochure único** Web + RRSS + Geo: la estrategia 2027 es Web como **suite de presencia online**.
- **Propuesta de valor:** el **tiempo**. Sin saber de tecnología ni de marketing: con un clic o un chat con la IA, la herramienta arma, optimiza, recomienda y actualiza. Sin vender humo.
- **Lanzamiento por mail y WhatsApp** sobre potenciar la presencia online y la imagen del establecimiento.
- **Video de adopción = la app de RRSS:** tracciona el upselling de Web **Pro → Enterprise**.

**Estado:** las 3 piezas quedan para la Ola 3 (30/11 al 15/12). Las pantallas del PMS y de las apps reales las toma Diseño. En qué plan está la app de RRSS: preguntarle al líder sólo si hace falta.

---

## 7 · Ads · Pxsol Studio · Ola 2

**Qué pidió el líder (29/10):** vender Ads en temporada **sin que el hotel cambie de sistema** (= concepto Q4 «No cambies todo tu sistema, potenciá lo que ya tenés») · **ChatGPT** como diferencial · comunicación para **ventas** · idea de una **auditoría del canal directo**.

**Qué se entregó** (página ✅PXSOL ADS `219:39`; carpeta `HOTEL ADS · KIT Q4`, enviada 12/11):
- **Brochure** = la propuesta comercial que ya existía (`2340:4869`, A4), con hojas nuevas: ChatGPT Ads `2681:217`, así aparece tu hotel `2683:229`, auditoría del canal directo `2681:256`. PDF 24 hojas 1,4x q84 = 4,9 MB.
- **Lanzamiento** sección `2685:235`: placa 4:5 `2685:236` («Tu hotel, también *en ChatGPT.*») · GIF `2686:236` · mail 600 `2686:354` (firmado por el líder).
- **Para ventas:** `2687:263` «El hotel no cambia de sistema. *Pero sí puede vender más.*» y `2687:371` «Lo que te van a *preguntar.*».
- **Brochure de 1 hoja A4 para vendedores** `2843:239` (pedido del líder 12/11; ventas lo pedía hace tiempo).
- **Video ADS 2** (historia de una huésped: búsquedas, rebobina, «esta vez, reservó directo»), 4K 16:9 y 9:16, 40 s.
- **Web con ChatGPT publicada:** www.pxsol.com/es-ar/producto/hotel-ads. Landing Netlify `pxsolads.netlify.app` (se actualiza arrastrando el zip en Deploys).

**Correcciones:** video sin temática de pileta (que sirva todo el año) · sin letra manuscrita · el mismo encuadre en las 8 escenas lo vuelve «chato» · Ventas 01 con íconos más chicos y más aire en el texto (12/11). **El brochure digital v2 no se sube** (10/11): quedó demasiado parecido a la página de producto alt 1, aprobada por Marketing, así que la ficha de Ads = la página alt 1.

**En el radar (no es nuestro hasta que lo pidan):** webinar = entrevista a un hotel que use Ads (Marketing y el líder de Ads) · alianza Pxsol Studio + Agencias (campañas de Ads para agencias): el pedido formal sale de Agencias, y las piezas van con la marca Pxsol Agencias.

---

## 8 · Channel · Ola 1

**Criterio del líder (14 y 15/10):** «esto va a cambiar muy rápido» → **brochure modular** (canales, integraciones, planes y novedades en hojas fáciles de reemplazar, con fecha de versión). Las **integraciones** son lo más importante. Mostrar lo que se consigue con una **usabilidad correcta**. La **Ficha de Producto de Nexus es la única fuente**: alimenta la web de precios, la tabla de planes y el bot comercial.
- **GDS** va con los acuerdos vigentes (GDS Xenia según la ficha del 14/10). No inventar relato ni publicar la comisión sin el líder.
- Canales: primero los menos conocidos, después los de más rentabilidad. Los números, del líder o de Nexus; nunca inventados.
- La web de producto de Channel no es fuente donde choque con el líder (promete metabuscadores e informes, que no son de Channel).

**Qué se entregó:** brochure «BROCHURE CHANNEL MANAGER 2026 · PDF CONTINUO» `2390:367` (página ✅CHANNEL MANAGER `15:473`), 13 hojas, + landing, mails, placa con motion y video (16/10). Capturas con nombre ficticio «Hotel Bariloche» (la cuenta real es un cliente). No se exporta hasta que se pida.

**Rechazado:** notas adhesivas (es justo lo que el software ahorra) · campanilla («super anticuada») · medias lunas de color · nombres de canales escritos en vez de logos.
