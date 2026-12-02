# La mirada simbólica — cómo pensamos cada pieza de Pxsol

**Vale para todo: landing, gráfica, placa, video, mail, brochure, stand.** Criterio de Diseño,
15/10/2026, después de que la landing de temporada gustó al equipo:

> *«Lo simbólico apela a lo emocional, al recuerdo, a lo directo, sin tener que mostrar una foto
> literal. Eso es lo que quiero que logremos en nuestros próximos trabajos.»*

---

## El principio

**No mostramos el tema: lo evocamos.** Una pieza de temporada de verano no necesita una foto de
una playa con gente; necesita que *se sienta* la playa. Cada elemento de la pieza —color, objeto,
movimiento— **es un símbolo que carga un significado**, y todos juntos cuentan la misma historia.

Por qué funciona:
- **Emoción y recuerdo.** Un sombrero de paja sobre un fondo color arena trae *tu* verano, no el
  de una foto de banco de imágenes.
- **Lo directo.** Un símbolo se lee en un vistazo; una foto literal hay que mirarla y descifrarla.
- **Deja lugar al producto.** Lo literal compite con la interfaz y con el mensaje; lo simbólico
  la acompaña.

## Las tres capas de símbolo

Una pieza bien pensada tiene **las tres capas alineadas** con la misma idea:

| Capa | Pregunta | Ejemplo (temporada) |
|---|---|---|
| **Color** | ¿qué paisaje o sensación evoca el fondo? | celeste = cielo/mar · beige = arena |
| **Objetos** | ¿qué cosas *de ese mundo* puedo apoyar en la escena? | sombrero de paja, anteojos, estrella de mar, valija |
| **Movimiento** | ¿qué *hace* el producto, dicho con física? | las reservas **caen** — «llueven reservas» |

**El motion también es símbolo, no adorno.** La pregunta nunca es «¿qué animación queda linda?»,
sino **«¿qué verbo del beneficio puedo convertir en movimiento?»**: las reservas *caen* porque
con Pxsol caen muchas reservas; la estrella *cae en la arena* porque es su lugar; los objetos
*se apoyan* y proyectan sombra porque están en un piso real.

## Método — antes de diseñar

1. **Escribí el beneficio en una frase con un verbo.** *«Con Pxsol te llueven las reservas esta
   temporada.»* El verbo es el candidato a movimiento.
2. **Elegí el mundo simbólico del contexto** (temporada, invierno, feria, Hot Sale, fin de año,
   el hotel, el huésped…) y hacé una lista corta de **colores y objetos** de ese mundo que
   cualquiera reconozca sin explicación.
3. **Mapeá símbolo → significado en una tabla** antes de tocar Figma. Si un elemento no tiene
   significado en la tabla, sobra.
4. **Una idea, tres capas.** Color, objetos y movimiento tienen que contar la *misma* historia.
   Si un objeto es de otro mundo (una sombrilla que «no pinta», una valija que no cierra), se saca
   aunque esté linda.
5. **Menos es más legible.** Tres objetos bien elegidos > diez. El aire es parte del mensaje.

## Cómo se combina con el sistema (no lo reemplaza)

La mirada simbólica decide **qué** contar; `tokens.md` sigue decidiendo **cómo** se ve y se mueve:

- **Objetos = recortes reales** (fotografía de producto recortada, con sombra de contacto), no
  ilustraciones ni íconos dibujados. Fotos reales y estéticas. (Desde el 10/11 y el 20/11/2026
  la foto sí puede ir a sangre completa: ver `NO-MUY-IA.md`.)
- **Color = washes difusos** del contexto (como los halos del T6: `#DCE8F5` cielo/mar,
  `#F3E7D6` arena), nunca texturas, ruido ni patrones de fondo (§5.16).
- **Movimiento = consecuencia de un evento** (carga, scroll, cursor), nunca flotación en bucle
  (§5.24). Los objetos se quedan **quietos** si nadie interactúa; la vida es lumínica.
- La pantalla de producto, si aparece, **sigue siendo la real**: el símbolo la rodea, no la
  reemplaza.

## Regla fija: lo que el texto nombra, la gráfica lo muestra

Regla de Diseño (oct 2026, carrusel ChatGPT Ads), **para toda pieza**:

- **Si el copy nombra países → banderitas en círculo.** Van cerca del texto que los nombra y en
  el mismo orden. Se usan los SVG 1x1 de *flag-icons*: disco recortado dentro de un aro blanco,
  con sombra en capas y un filete interior de tinta al 8 %. En motion entran en secuencia, con
  un pop (escala 1 → 1,14 → 1) cada 0,28 s. En la portada de un carrusel quedan visibles desde
  el primer cuadro.
- **Si el copy nombra marcas → su logo o isotipo oficial** (ChatGPT, Google, Meta, Airbnb, OTAs,
  medios de pago…). Siempre de `sistema-pxsol/marca/logos-terceros/` y preparados según
  `logos-terceros.md`; nunca dibujados. Si falta el archivo, se pide.

## Elegir el objeto: el que lleva el personaje del beneficio

El criterio, 16/10/2026 (webinar CRM): «¿cómo lo pensé? QUÉ LLEVA UN VIAJERO FELIZ… la valija y la
almohadita, la almohadita es un lujo. No vayamos directamente siempre a lo obvio, pero debe ser
entendible.»

1. **Nombrar al personaje** del beneficio (huésped feliz, hotelero tranquilo…).
2. **Listar qué lleva o usa** en ese momento.
3. Elegir lo que tenga **un toque de deseo o detalle** (la almohadita) y se lea a primera vista.
4. **Proponer 3 ideas con su cadena simbólica antes de generar.**

**Gana la metáfora que ES el beneficio** (ranking de Diseño de los ads del webinar CRM, 16/10):

| Pieza | Veredicto | Por qué |
|---|---|---|
| **Email marketing · sobre lacrado del que salen instax de recuerdos de viaje**, y del sobre salen los globitos de UI («Segmento · Huéspedes de la temporada pasada») | «Increíble», la mejor | La cadena *carta → foto → recuerdo* ES el beneficio: el mail le escribe a quien la pasó bien para que vuelva. **La UI sale del objeto**: une lo emocional con el producto real |
| Cotizador · visual arriba y texto abajo | Le gustó | La inversión diferencia la pieza de la tanda |
| Grupos y eventos · copas de champagne | «Está bien», no le encanta | **Demasiado literal**: es lo que cualquiera espera de «evento» |
| WhatsApp · perilla de «costo bajo control» | La más débil | **Abstracto**: la perilla no sugiere nada |

**Validados:** instax o polaroids de recuerdos de viaje sin caras («lo mejor que vi hasta
ahora», 16/10), pasaporte sellado (el huésped que vuelve), almohada de viaje (el que la pasa
bien), tarjeta de embarque vectorial con datos coherentes.

**Rechazados:**
- **Lo obvio del rubro:** timbre de recepción, llave (además, desde el 24/11 las llaves físicas
  no van: `REGLAS-DE-ORO.md` §3.6).
- **Lo lúdico sin relación o ambiguo:** yo-yo; antifaz («ropa interior»).
- **Traducir el dato del caso a un objeto literal** (20/10, caso Ghilén): casco de obra sobre
  una toalla de spa con una pluma de pampa, para «se lanzó con la obra en marcha». «Demasiado
  raro y literal.» Además juntaba dos mundos en un recorte, y los recortes de pasto o plumas
  con rembg quedan sucios.

## Anti-patrones

- ❌ **La foto literal**: playa con gente para «verano», manos estrechándose para «confianza».
- ❌ **El símbolo suelto**: un objeto que no pertenece al mismo mundo que los demás.
- ❌ **Motion decorativo**: algo que se mueve porque sí, sin un verbo del beneficio detrás.
- ❌ **El concepto atado a una campaña** en piezas de producto: tienen que servir todo el año
  (30/10, la pileta quedó afuera).
- ❌ **El mismo recurso en todas las landings** (05/11): la línea de tiempo horizontal con nodos
  de la landing de Ads no se repite. La idea de mostrar pasos gusta; el recurso sale del propio
  caso (Ghilén: un calendario que se pinta semana a semana; o un checklist que se tilda, un
  objeto que se arma).
- ❌ **Llenar el vacío con más cosas**: si un plano se siente vacío, primero tipografía o un
  mensaje que refuerce (ver el bloque de pills de la landing), no un objeto más.

---

## Caso de referencia — Landing «Crear cuenta · Temporada» (oct 2026)

**Aprobada por Marketing y el equipo.** Figma de Rediseño Web (`q4I1neadVuFMRazguCO7gC`, página «Páginas»,
sección «Landing Temporada · Crear cuenta»). Publicada en `pxsol-temporada.netlify.app`;
la fuente está en la carpeta del proyecto (`landing-netlify`).

| Símbolo | Significado |
|---|---|
| Fondo celeste arriba | cielo / mar |
| Fondo beige abajo | arena — el «piso» de la escena |
| Sombrero de paja, anteojos de sol | vacaciones, el huésped que llega |
| Estrella de mar y caracoles | la orilla; cae **en la arena** (el gradiente) |
| Mano con el celular | el hotelero, recibiendo |
| **Notificaciones de reserva que caen** con el scroll | **«caen reservas»**: con Pxsol caen muchas |
| Sombra de contacto que aparece al aterrizar | los objetos están apoyados de verdad |
| Objetos que se inclinan con la velocidad del scroll | física real, profundidad, sin flotar |
| Logos de clientes que fluyen con el scroll | +1800 alojamientos en movimiento |

**Lo que también se valoró — claridad y legibilidad:**
- **Un solo mensaje grande** (H1 Light 60 px en dos líneas, énfasis en itálica) y una bajada de
  una línea. ⚠️ En web, desde el 05/11 el H1 va en 500 sin itálica y el énfasis con color
  (`WEB-PXSOL.md`). Del caso se toma la mirada simbólica, no la tipografía.
- **Formulario corto y respirado**, en dos columnas en desktop, con el **CTA visible sin
  scrollear** (termina a ~750 px en 1440×900).
- **Página corta**: hero + «Nuestros clientes» (número, calificaciones, logos) + footer. Nada más.
- **Aire generoso** entre bloques; el vacío que quedaba se resolvió con **mensaje que refuerza**
  («Sumale a tu hotel lo que trae reservas» + pills del ad), no con decoración.
- **Coherencia con la campaña**: mismos halos, recortes y frases que los ads T1 y T6, para que
  quien llega desde el ad reconozca la pieza.
