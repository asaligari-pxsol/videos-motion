# Gráficas PROMO: cómo se hace una pieza que vende una oferta

**v2 · 30/11/2026** (promo VR «Lanzamiento»: Marketing aprobó las de acento lima y Paid Media
las validó). **v1 · 27/11/2026.** El pedido: «hacer nuestras reglas para diseños PROMOCIONALES que se
enfoquen gráficamente en promociones o descuentos». Sale de la promo VR diciembre y de
lo aprendido en Black Friday 2026. Las placas de Black Friday se aprobaron, pero no terminaron de
convencer. La referencia de Marketing es Hot Sale 2026: Figma Q3 `tDpiGjeC4ZvvFEGojZAq8Z`,
página «🔥HOT SALE» `3030:1591`.

Este documento rige para **todas las verticales**: Hoteles, Vacation Rentals, Agencias, Racimo,
Pxsol IA y las que vengan. El motion de estas piezas está en [`MOTION-PROMO.md`](MOTION-PROMO.md).

---

## 0 · Cuándo se aplica (y qué reglas pisa)

Se aplica cuando la pieza vende **una oferta**: un descuento, un mes bonificado, un precio especial,
un 2x1, un upgrade o un evento comercial. Rige para **todos los sistemas de diseño** (Hoteles, VR,
Agencias, Racimo, Pxsol IA y los que vengan): **las reglas son de la promo, la estética es de la
vertical** (ver §10).

### 0.1 · Primero se decide qué TIPO de promo es

| | **A · Evento de calendario** | **B · Promo propia / interna** |
|---|---|---|
| Ejemplos | Black Friday, Cyber Monday, CyberDay (CL), Hot Sale, Navidad, fin de año | Promo Lanzamiento, primer mes bonificado, upgrade para clientes, alianza (Siigo), aniversario |
| De dónde sale el código visual | **Del evento.** Se buscan referencias del evento de ESE año y de ESE país, de marcas grandes y de la competencia de la vertical (Lodgify en VR). Se lee cuadrícula, color y objetos (§8b) y se lleva a la paleta de la vertical | **De la oferta.** No hay código de evento que copiar: se le pone **nombre/temática** a la promo («PROMO LANZAMIENTO») y ese nombre se vuelve objeto (sello, marquesina, talón) |
| Fecha | Sí: el evento ES la fecha. Escalera lanzamiento → últimos días → hoy (§5) | **No, salvo que lo pidan** (30/11: «saquemos las fechas»). La fuerza la da la oferta |
| Dónde va el énfasis | Oferta + urgencia | Oferta + nombre de la promo (§2b) |
| CTA | El del evento («Aprovechá», «Quiero el descuento») | De **autoservicio** si es para altas: «Abrí tu cuenta», «Probá gratis», «Cargá tus unidades» (30/11). «Pedí tu demo» no |

Si un evento de calendario no tiene referencias claras, se buscan (web, Meta Ads Library, Figma de
campañas anteriores) **antes** de diseñar, y se muestran 2-3 lecturas a Diseño.

### 0.2 · Promo ≠ contenido de valor: cómo se diferencian a simple vista

| | **Placa PROMO** | **Placa de contenido de valor** |
|---|---|---|
| Qué es lo más grande | **La oferta** (número o palabra) en **Bold** gigante | El titular-idea, en Light/Regular |
| Peso tipográfico | Bold en la oferta (pisa «máximo Regular») | Light / Regular, máximo Regular |
| Itálica | **Nunca** (se lee como contenido) | Se admite si el sistema la usa |
| Color | Base de la vertical + **un acento de evento** que vibra (franjas, sello, CTA) | Paleta de la vertical, tranquila |
| Gráfica | **Recortes que SON la promo** (ticket, voucher, cupón, sello, etiqueta) + mockup | Foto, símbolo, pantalla que explica |
| Recursos propios | Marquesina que corre, sello, sticker, talón, número con material | Ninguno de estos |
| Texto | Poco: oferta, tema, para quién, CTA | Idea + bajada que enseña |
| Motion | Objetos que **llegan, se imprimen, se estampan**; marquesina continua | Entrada suave y quietud lumínica |
| CTA | Acción directa de alta | Leer, guardar, ver más |

Si al poner las dos una al lado de la otra no se nota cuál vende, la promo está mal.

⚠️ **Excepciones explícitas a [`REGLAS-DE-ORO.md`](REGLAS-DE-ORO.md) §3, sólo en piezas promo:**
- **La NEGRITA tiene que estar** (27/11). La oferta va en Bold. Esto pisa la regla «máximo
  Regular» y la de «titulares en Light».
- En **Hoteles**, el **rojo Pxsol** deja de ser «sólo acento» y pasa a ser **el color de la
  urgencia**, en el sello, la cinta y el CTA. Igual, **nunca** va el logo PX sobre el rojo.

---

## 1 · Lo central es LA PROMO

⚠️ **Toda promo para ALTAS NUEVAS tiene que decir de un vistazo A QUIÉN le habla y QUÉ vende.**
Sirve también para outbound, donde quien la ve no conoce Pxsol (27/11). Por eso siempre
lleva la etiqueta de público y un **mockup legible** del sistema: con la pantalla grande y nítida,
de preferencia celular vectorial o celular en mano. Una notebook chica con una tabla (por ejemplo,
liquidaciones) no se entiende. **La excepción es una promo para clientes que ya tienen el
producto.**

Se lee en **tres golpes**, y todo tiene que quedar leído antes de los 2 s:

1. **LA OFERTA**, que es la palabra o el número: **100% BONIFICADO**, **40%**, **2x1**. Es lo más
   grande de la placa y se lee desde la miniatura. **Se dice así**: en suscripciones,
   «PRIMER MES 100% BONIFICADO» destacado, antes que «gratis» o «$0» (30/11).
2. **EL TEMA o LA URGENCIA**: en un evento, la fecha límite concreta («HASTA EL 31/12», «HOY 23:59»);
   en una promo propia, el nombre de la promo («PROMO LANZAMIENTO»).
3. **QUÉ ES + CTA**: el producto, para quién es y el botón.

El logo, la etiqueta de público y el legal van después y nunca compiten con la oferta.

**Prueba de la miniatura:** si se reduce la placa a 200 px de ancho, se tienen que leer la oferta
y la fecha. Si no se leen, hay que agrandarlas.

---

## 2 · Tipografía

| Rol | Peso (Work Sans) | Tamaño en feed 1080 | Notas |
|---|---|---|---|
| **Oferta** (GRATIS, 40%, $0) | **Bold** | **≥ 200 px** | tracking −2 a −4 %, en una línea |
| Antetítulo de la oferta («PRIMER MES», «EN TUS PRIMEROS 3 MESES») | Medium o SemiBold, en caps | 48 a 60 | tracking +10 a +14 % |
| Titular de producto | Regular + **palabra clave en Bold** | 56 a 76 | **sin itálica** |
| Urgencia (sello, pastilla, cinta) | SemiBold, en caps | 24 a 80 | blanco sobre rojo |
| Body / bajada | Regular | **≥ 41** | regla de bodies |
| CTA | Medium | 34 | botón rojo de 104 px de alto |

- **Nunca itálica en una pieza promo**: hace que se lea como contenido de valor (24/11).
- **Nunca Light en la oferta**: se pierde, y eso fue lo que pasó con «GRATIS» Light en la VR v1 a
  v4.

### 2b · Cómo se usa el énfasis (sobre todo en promo propia o interna)

Sin fecha que apure, **el énfasis lo hace todo**. Tres niveles, nunca más:

1. **El número o la palabra madre**, en Bold gigante y en blanco (o en el ink sobre claro):
   **100%**, **40%**, **2x1**. Uno solo por placa.
2. **La palabra del beneficio, en el acento de evento y en Bold**, pegada debajo y más chica:
   **BONIFICADO**, **OFF**, **DE REGALO**. Es la única palabra en color del bloque.
3. **El antetítulo y el tema**, en caps con tracking (+10 a +14 %), Medium: «PRIMER MES», «PROMO
   LANZAMIENTO». El tema se repite **en los recursos**, no en el titular: marquesina, sello, talón,
   etiqueta.

- El bloque «PRIMER MES / 100% / BONIFICADO» se lee como **una sola unidad** (proximidad): sin
  aire entre renglones y alineado al mismo eje.
- Si la placa tiene un titular de producto («Promo lanzamiento en Pxsol Vacation Rentals»), va en
  Regular/Light y la oferta se muda al objeto (ticket, voucher) y a la pastilla.
- **El énfasis no se reparte**: si hay dos cosas en Bold gigante, no hay énfasis.
- En promos para clientes (upgrade, add-on), el énfasis va en el beneficio para su operación, no
  en el precio.

---

## 3 · La gráfica: recortes que SON la promo

**La gráfica es mayormente recortes**, que ocupan entre el 50 y el 70 % del área visual. Los
recortes acompañan a la oferta: la presentan, la sostienen o la llevan escrita.

Hay dos familias, y **en cada placa va al menos un recorte de cada una**:

**A · Objetos-oferta.** Son el soporte de la promo y llevan el texto vivo de la oferta encima, en
MULTIPLY:
- ticket de papel térmico ($0, «BONIFICADO 100%»);
- voucher o cupón troquelado con talón;
- etiqueta de precio con hilo (40% OFF);
- sello de goma o lacre («VENCE EL 31/12»);
- hoja de calendario arrancada, con el último día marcado en rojo;
- resumen de tarjeta con «Total a pagar $0»;
- celular **mostrando la promo**, como un push o un mail con la oferta.

**B · Objetos de la vertical.** Dicen para quién es, sin necesidad de foto:

**C · Mockups del sistema** (27/11: «para que se entienda que se vende un sistema», como
en Hot Sale). Una notebook o un celular con la **pantalla real** de la vertical, recortados y
rompiendo el marco, en general abajo y saliéndose del borde. En VR salen de la página
🧩VR · MOCKUPS PMS (Mokker, que trae mucho margen transparente: hay que recortar la imagen al
contenido con un crop). Cada placa lleva **A + B + C**. **El cuerpo del dispositivo es siempre neutro (grafito, negro o plata):** nada de iPhones naranja, azul o bordó, porque cortan la paleta (27/11: «el celu naranja me corta la vibe»). Si sólo está la pantalla con un marco de color, se arma el celular vectorial grafito con la pantalla real (`M01` a `M15` de 🧩VR · MOCKUPS PMS).

| Vertical | Recortes que funcionaron | Evitar |
|---|---|---|
| **Hoteles** | campana de recepción, botón de ascensor ▲, hotelera/o celebrando, toallas premium | llaves físicas, arcos y formas de fondo |
| **Vacation Rentals** | edificio recortado (madera y grafito, blanco con balcones), **portero eléctrico con botonera** (propiedad horizontal; carpeta `RECORTES/` del proyecto de la promo VR diciembre), cabaña | interfaz de Hoteles |
| **Agencias** | valija moderna, almohada de viaje, pasaporte con boarding pass | aros y elementos de agencias «de folleto» |
| **Racimo** | (a definir con Diseño) | logo Racimo en lo externo del hotel |
| **Uruguay** | objetos premium de verano/resort (bolso de rafia, anteojos) | mate, termo, lo folclórico |

Cómo se hacen los recortes:
- Los **objetos** se generan con el generador de imágenes de Figma, en blanco, y se recortan con
  rembg. **Flow sólo se usa para fotos.**
- El texto va vivo encima, nunca dentro de la imagen.
- Llevan profundidad: superposición, sombra de contacto y algún recorte que se salga del panel.
  Nada de tarjetas flotantes ni glass ([`NO-MUY-IA.md`](NO-MUY-IA.md)).
- **No va una foto de paisaje como protagonista.** Si hay foto, es un fondo de escena y la oferta
  queda encima, más grande que cualquier cosa de la foto.
- No se repiten recortes entre campañas ni entre las placas de un mismo set.

### 3b · Objetos-oferta (ticket, voucher, cupón, libreta, sello): receta aprobada (30/11)

- **Realistas, con material**: se generan **en blanco** con el generador de Figma (papel térmico,
  cartulina troquelada con talón, libreta con espiral, sello de goma) y se recortan con rembg. El
  texto va **vivo encima**, en MULTIPLY, para que tome la textura del papel.
- **Nunca se recorta el objeto para achicarlo.** Si el ticket queda grande, se achica entero o se
  comprime dentro del nuevo alto (imagen en modo CROP con transformación identidad), pero
  **siempre se ve su borde real**: el corte de arriba con sus esquinas y su sombra, los dientes de
  abajo. Un objeto cortado a cuchillo pierde el realismo (30/11: «le falta el realismo
  arriba»). Si hay máscara de brillo, se ajusta igual.
- **Proporción de los textos dentro del objeto:** el bloque de la oferta ocupa ~60-65 % del ancho
  del objeto, nunca de borde a borde (30/11: «le quedaron demasiado grandes los textos»).
  Jerarquía interna en un voucher de 330 de ancho: etiqueta («VOUCHER») 21 · antetítulo 22 ·
  número 70 · beneficio 27 SemiBold · línea de producto 19 Regular · talón 17/29. En un ticket de
  420: etiqueta 22 · «Primer mes» 30 · número ≈120 · beneficio ≈40.
- **El bloque se centra entre la etiqueta de arriba y el troquel o el pie**, sin dejar medio papel
  vacío. El talón lleva el tema («PROMO / LANZAMIENTO») centrado en su franja.
- **Datos reales y campos**: un ticket dice «RESUMEN DE
  CUENTA», un voucher dice «VOUCHER» y para qué es; nada de papeles vacíos.
- **Tamaño del objeto en la placa:** 30-40 % del ancho. Es protagonista, pero no le gana a la
  oferta del titular cuando la placa la tiene.
- **Sin fechas ni palabras ambiguas en el objeto**: «DICIEMBRE» puede leerse como «diciembre
  gratis»; «1° MES BONIFICADO» no se presta a confusión.

### 3c · Siempre distintos diseños

**Este documento son reglas, no una plantilla.** Cada campaña arranca de una idea nueva y cada
placa de un set es una composición distinta. La promo VR Lanzamiento tuvo 6 placas y 6 esquemas:

| Placa | Esquema |
|---|---|
| AR 1 | partida: titular + pastilla + CTA a la izquierda, **ticket** a la derecha, notebook abajo, sello |
| AR 2 | partida: ticket + edificio de madera + celular + portero eléctrico |
| CL 1 | **póster centrado**: «100% BONIFICADO» gigante al centro, celular y dos edificios abajo |
| CL 2 | oferta a la izquierda + **voucher** vertical a la derecha + edificio y celular con la liquidación |
| CO 1 | oferta arriba + **libreta** «1° MES BONIFICADO» + celular en mano + portero |
| CO 2 | «100%» gigante a la izquierda + iPhone con tarifas + edificio + portero |

- No se repite el objeto-oferta en dos placas seguidas de un set, ni el esquema de la campaña
  anterior de la misma vertical.
- Lo que se repite es el **kit de la promo** (marquesina, acento, tipografía de la oferta), para
  que el set se reconozca como una campaña.

---

## 4 · Color

- **Base:** el color de la vertical, **llevado al oscuro** (por ejemplo, el petróleo de VR casi
  negro, con un degradé radial) o una **versión clara** con un halo cálido, como Hot Sale. Siempre
  se usa un degradé (fondos oscuros siempre con degradé).
- **Color de evento POR VERTICAL, siempre DENTRO de la paleta de la vertical** (27/11).
  Hay que evitar dos cosas: el rojo en VR («el rojo no tiene lugar acá») y los colores que salen
  del sistema, como el lima o un neón («salen del sistema»). Lo que hay
  que hacer es tomar el color más luminoso de la propia paleta y usarlo como **franjas y detalles**:
  la cinta ticker arriba y abajo, la pastilla de urgencia, el sello y el CTA.
  - **VR · APROBADO por Marketing (30/11): acento LIMA `#D4F25A`** (RGB 212, 242, 90; «el lima del
    principio», más pastel; `#CCFF00` no es) en marquesinas, pastillas, sello y CTA, con el texto
    encima en Negro PXSOL `#000017`, sobre Verde profundo casi negro con degradé radial. La v6 en
    Verde luz `#7FB3A8` gustó en Diseño, pero Marketing eligió la lima: **en promo, el acento de evento
    puede salir de la paleta si Marketing lo aprueba** (se anota en §9 y §10).
  - **Hoteles:** rojo `#D20A11`.
  - **Agencias, Racimo y Pxsol IA:** a definir, siempre con el color más luminoso de su propia
    paleta.
- **En Hoteles, la urgencia es roja** (`#D20A11`) y es la única que lo es: el sello de la fecha, la cinta, la
  pastilla de «ÚLTIMOS DÍAS» y el CTA. Si todo es rojo, nada es urgente.
- **La oferta va en blanco** sobre fondo oscuro, o en el ink de la vertical sobre fondo claro, con
  el máximo contraste posible.
- **Un verde o petróleo sin acento rojo transmite calma, no urgencia** (VR diciembre, 27/11). Es
  el error que esta regla viene a corregir.
- **El sistema de cada vertical es orgánico a propósito**, porque está hecho para el contenido.
  La promo **no se apoya en él para llamar la atención**. Suma una capa propia de recursos promo
  encima: cinta, sello, sticker, recortes-oferta y la negrita gigante. Ese «kit promo» es el mismo
  en todas las verticales y sólo cambia la base.

---

## 5 · La urgencia

- **Sólo en eventos de calendario (§0.1 A) o si lo piden.** En promos propias no va fecha
  (30/11), y la marquesina lleva el tema y la oferta, no la fecha.
- Cuando va, **una fecha concreta**, como «HASTA EL 31/12». Nunca «por tiempo limitado».
- Va en un **objeto**: un sello redondo, una hoja de calendario con el día marcado o una cinta
  ticker arriba o abajo. Nunca es sólo una línea de texto.
- **Escalera en el tiempo** (como Hot Sale): hay que planificar las tres etapas desde el
  arranque:
  1. **Lanzamiento**: oferta + fecha.
  2. **Últimos días**: sticker o cinta de «ÚLTIMOS DÍAS».
  3. **Último día**: «HOY HASTA LAS 23:59», con la oferta más chica y la urgencia más grande.
- **No se usan contadores falsos.** Un número de «quedan X días» sólo va en una story del día que
  corresponde.
- Para el copy de fechas hay que fijarse que no se lea algo que la promo no dice. Por ejemplo,
  «DICIEMBRE» en un objeto puede leerse como «diciembre gratis».

---

## 6 · Composición

- Hay **dos esquemas** y en cada set se alternan (los carruseles y los sets no repiten plantilla):
  - **Póster centrado**: la oferta gigante en el centro, el objeto de urgencia abajo y los
    recortes rodeándola.
  - **Partida**: el texto de un lado y, del otro, el objeto-oferta grande con el sello encima.
- Los títulos no van en itálica, no hay renglones ni guiones y no hay numeración decorativa.
- **El elemento destacado de una serie mantiene la proporción de los demás.** Por ejemplo, el «31» del calendario es más grande en las dos medidas: si sólo crece en alto, se ve más angosto (27/11, «me da un poquito de toc»).
- Se respeta la zona segura: feed < 1240, y story entre 330 y 1600 para el CTA.
- Las piezas van por país: vocabulario (en CO se dice «alojamiento»), trato (CL y CO tutean) y
  moneda.

---

## 7 · Checklist antes de mostrar

- [ ] ¿Definí si es **evento** (con referencias del evento) o **promo propia** (con nombre y sin fecha)?
- [ ] ¿Se distingue a simple vista de una placa de contenido de valor (§0.2)?
- [ ] ¿La oferta es lo más grande de la placa, está en Bold y se lee a 200 px?
- [ ] ¿El énfasis tiene tres niveles y una sola palabra en color (§2b)?
- [ ] Si es evento: ¿la fecha está en un objeto? Si es propia: ¿no quedó ninguna fecha?
- [ ] ¿Hay al menos un recorte objeto-oferta (con su borde real y textos en proporción) y uno de la vertical?
- [ ] ¿Cada placa del set tiene una composición distinta (§3c)?
- [ ] ¿El CTA es de autoservicio en altas y respeta el trato del país (AR vos, CL/CO tú, CO «alojamiento»)?
- [ ] ¿Se evitó la itálica? ¿Ninguna palabra de la oferta está en Light?
- [ ] ¿El acento de evento está sólo en franjas, sello, pastilla y CTA? ¿El logo PX quedó fuera del rojo?
- [ ] ¿Está la etapa de la escalera que corresponde (lanzamiento, últimos días o último día)?
- [ ] ¿Pasó el [`NO-MUY-IA.md`](NO-MUY-IA.md) y el checklist de ads?

---

## 8 · Abierto (confirmar con Marketing y Diseño)

- Qué no gustó de las placas de Black Friday. Hace falta saberlo para que no se repita.
- Si la oferta va en Bold o en ExtraBold/Black. Hot Sale usaba una display muy pesada.
- Si hay una versión clara obligatoria por set, como hizo Hot Sale.
- Qué recortes van para Racimo y Pxsol IA.

---

## 8b · Lectura VISUAL de referencias (no del texto)

27/11: en las referencias hay que mirar **la cuadrícula, el diseño, la ubicación, el
gestalt y la simbología**. Importa lo que dicen las imágenes, los colores y las ubicaciones, no
sólo los textos. Cada referencia nueva se analiza con estas seis preguntas:

1. **Cuadrícula**: ¿qué ejes hay, qué márgenes, dónde está el marco y qué lo rompe?
2. **Ubicación**: ¿en qué tercio está la oferta, dónde la urgencia, dónde el CTA y el logo?
3. **Figura y fondo**: ¿qué es figura, qué es fondo y cómo se separan (contraste, marco, luz)?
4. **Gestalt**: proximidad (qué se agrupa), cierre (marcos), continuidad (ejes, diagonales),
   semejanza (lo que se repite) y contraste.
5. **Color como símbolo**: ¿qué emoción o qué evento dice cada color, sin necesidad de texto?
6. **Objetos como símbolo**: ¿qué cuenta cada objeto sin texto?

### Hot Sale 2026 (Q3 `3030:1591`), analizada el 27/11 sobre `3047:557`, `3031:1695` y `3089:1107`

- **Cuadrícula:** una tarjeta-marco con borde fino y margen de ~8 % sobre el fondo, y un eje
  vertical central y simétrico. **El marco se rompe a propósito**: la notebook y los stickers se
  salen por las esquinas en diagonal (abajo a la derecha), y eso da profundidad y movimiento.
- **Ubicación:** el sello del evento va arriba, en el primer tercio; la oferta (el precio
  gigante) en el centro; el CTA en píldora abajo y el logo Pxsol chico, abajo y al centro. El ojo
  baja en una sola línea recta.
- **Figura y fondo:** el fondo es negro y el fuego **invade los bordes** (arriba, abajo y a un
  costado). El fuego enmarca la tarjeta, que queda como figura, y además «consume» la placa desde
  afuera: es tiempo que se acaba.
- **Gestalt:**
  - cierre: la tarjeta contiene la oferta;
  - proximidad: el producto, el precio y la condición van en un solo bloque;
  - semejanza: los stickers circulares se repiten en las esquinas como sellos;
  - contraste de complementarios: lima contra rojo y naranja sobre negro, una vibración que frena
    el scroll.
- **Color como símbolo:**
  - el negro dice evento, noche y algo premium;
  - el naranja y el rojo dicen calor, «hot» y urgencia;
  - el lima es el color «de oferta» y señal ácida: no es un color de marca, es un color de
    evento;
  - los halos de color en las esquinas son luz de neón.
- **Objetos como símbolo:**
  - **el logotipo del evento es un OBJETO**: un sticker 3D con contorno, sombra dura y tipografía
    display pesadísima. No es un titular, es una marca de evento que se pega encima;
  - la campana de recepción dice hotel;
  - la mano con el globo dice el mundo en tu mano;
  - el fuego dice «está caliente, se termina».
- **Lo que nos falta en VR (v1 a v5):**
  1. un **sello o logotipo del evento** como objeto (la promo tiene que tener nombre y forma, no
     sólo un texto);
  2. **romper el marco** con recortes que se salgan en diagonal;
  3. un **color de evento** que no sea el de la vertical y que vibre contra la base. Sobre el
     petróleo, el rojo y un segundo color de señal.

### Lodgify · Black Friday 2026 (lodgify.com, analizada el 27/11) · ⚠️ REFERENCIA SÓLO PARA VR

27/11: «es una referencia SÓLO para VR, para las demás verticales no». Lodgify es software de alquiler temporario, la competencia
directa de PXVR.

- **Cuadrícula y ubicación:** la promo es una **CAPA** que se monta sobre la marca sin cambiarla. Va
  en una franja negra fija arriba de todo, con este orden de izquierda a derecha: el número, la
  frase con la condición, el contador y el CTA. El hero y el sistema de Lodgify siguen iguales
  debajo. → En VR, **las franjas son la capa promo**, y el sistema verde queda intacto debajo.
- **El número de la oferta es un OBJETO:** «-65%» tiene material (cromo plateado con volumen) y
  lleva debajo «BLACK FRIDAY» chico en el amarillo de la marca. No es texto plano. → Para VR se
  puede probar GRATIS o $0 con material (papel, sello, relieve), pero nunca glass ni brillo
  genérico (ver NO-MUY-IA).
- **La urgencia es real y cuenta:** «Today only» con un contador de horas en vivo. → En las placas
  va la escalera (lanzamiento, últimos días, HOY). El contador real va sólo en la web o la landing.
- **La promo se PEGA a cada acción:** un sticker chico «65% off», apenas inclinado, va pegado a la
  esquina del botón «Start free trial» del menú, y el chat dice «Chatea para 65% de descuento».
  → En VR, una pastilla «1er MES GRATIS» pegada a la esquina del CTA, y la promo repetida en cada
  punto de contacto (CTA, chat, mail).
- **Un solo color de acento:** el amarillo de la marca, en los CTA y en «BLACK FRIDAY». No hay
  colores nuevos para la promo. → Confirma §4: el color de evento sale de la paleta (en VR, Verde
  luz).
- **El producto real, grande y legible, debajo del hero:** el calendario y las reservas con datos
  de ejemplo. → Confirma §1: en altas nuevas, el mockup legible es obligatorio.
- **Gestalt:** el contraste figura y fondo lo da la franja negra contra la foto cálida del hero.
  La semejanza la dan los CTA en píldora, siempre iguales. La proximidad agrupa número, condición
  y contador en un solo bloque.

## 10 · La promo en cada sistema de diseño

Lo que **no cambia** entre verticales: los tres golpes (§1), la oferta en Bold, el énfasis (§2b),
los objetos-oferta (§3b), la variedad (§3c), la marquesina y el sello como capa promo, y el motion.
Lo que **sí cambia** es la base, el acento, la tipografía y lo que cada marca prohíbe:

| Sistema | Base | Acento de evento | Tipografía | Objetos de la vertical | Ojo con |
|---|---|---|---|---|---|
| **Hoteles (Pxsol)** | claro con halo cálido u oscuro con degradé | rojo `#D20A11` (urgencia) | Work Sans | campana, ascensor, toallas, hotelera/o | logo PX nunca sobre rojo; sin llaves físicas |
| **Vacation Rentals (PXVR)** | Verde profundo casi negro, degradé radial | **lima `#D4F25A`** (aprobado 30/11) | Work Sans, Medium admitido | edificio recortado, portero eléctrico, cabaña | interfaz SIEMPRE de VR; en CO «alojamiento» |
| **Agencias** | el de su sistema (X azul) | el color más luminoso de su paleta, a validar | la del sistema Agencias | valija, pasaporte, almohada de viaje | sin aros ni estética de folleto; hablarle a la agencia |
| **Racimo** | el de Racimo | violeta `#6C63FF` o su variante luminosa, a validar | Outfit + Inter | (a definir con Diseño) | **Pxsol nunca visible**; logo Racimo sólo en lo interno |
| **Pxsol IA** | oscuro con chibis | el de [`PXSOL-IA.md`](PXSOL-IA.md) | énfasis en bold, bodies ≥41 | chibis cambiables | sin itálica; CTA grande dentro de zona segura |

Si la vertical no tiene acento de evento aprobado, se proponen 2-3 (uno de su paleta y uno de señal)
y deciden Diseño y Marketing. Lo aprobado se agrega a esta tabla.

---

## 11 · Workflow de una promo (de pedido a Drive)

1. **Pedido → página o frame nuevo en Figma** (nunca encima de lo aprobado). Se lee este
   documento, [`MOTION-PROMO.md`](MOTION-PROMO.md), `NO-MUY-IA.md` y el checklist de ads.
2. **Tipo de promo (§0.1).** Evento → buscar y analizar referencias (§8b). Propia → nombre o tema.
3. **2-3 direcciones** en un frame (color de acento, esquema, objeto-oferta). Diseño elige.
4. **Set por país y formato**: feed 1080×1350 y story 1080×1920, prefijo de país en el frame
   (`AR · / CL · / CO ·`), un esquema distinto por placa (§3c), trato y vocabulario del país.
5. **Esperar las correcciones a mano de Diseño. Esa versión es la base: no se pisa.** Se leen sus
   ajustes (posiciones, tamaños) y se derivan los cambios desde ahí.
6. **Motion** (ver `MOTION-PROMO.md`). Si cambian textos después del motion, se ajustan las
   máscaras y los recorridos (§ v7 de ese documento).
7. **Devolución de Marketing** → se anota en §9 el mismo día, con cita textual y regla → se corrige en
   el MISMO frame, dejando abajo un **BACKUP** de la versión anterior.
8. **QC**: hoja de cuadros de todas las piezas (0 · 0,5 · 1 · 1,6 · 2,3 · 5 · 6,7 · 9,2 · 9,5 ·
   9,97 s): todo leído a 2,3 s, loop sin salto, nada tapa la oferta ni en la entrada ni en la salida.
9. **Export** 4K (SCALE 2, 30 fps, 300 cuadros) → BT.709 sin audio (`EXPORT-ADS-Y-COLOR.md`) →
   carpeta por país con nombre `<MARCA> <Promo> · PAÍS NN · feed|story 4K.mp4`.
10. **Drive**: se suben las nuevas y **las viejas van a la papelera** (que no queden dos
    versiones). El conector sube hasta ~7 MB y no puede mandar a la papelera lo que se subió a
    mano: se usa Chrome (`MOTION-PROMO.md` § Entrega a Drive), con archivos ≤ 10 MB.

---

## 9 · Registro de devoluciones (Marketing / Diseño)

**Cada devolución sobre una pieza promo se anota acá el mismo día**, con la fecha, quién la dio,
qué se dijo (textual) y qué regla cambia. Después se corrige la sección que corresponde de arriba.
Las reglas salen de estas devoluciones, no de la intuición de quien diseña.

| Fecha | Quién | Pieza | Qué dijo | Regla que sale / cambia |
|---|---|---|---|---|
| 24/11 | Marketing | Black Friday (landing y placas) | «más estética promo, menos contenido de valor»; los títulos en itálica se leen como contenido de valor | §2 sin itálica; §1 la oferta es protagonista |
| 24/11 | Marketing | Black Friday | las aprobó, pero «tampoco le gustaban» (27/11) | **abierto**: preguntar qué no le gustó (§8) |
| 20/11 | Diseño | Black Friday (landing) | hero en claro: el navy nunca se pidió y el fondo azul en landings no va | hero promo claro salvo pedido; el objeto de la campaña (etiqueta negra con hilo) y nunca la palabra «promoción» |
| 20/11 | Diseño | Black Friday (placas) | «parecen todas la misma plantilla» · «me parecen muchísimas placas» | §3c una composición por placa; a revisión va sólo lo pedido, el resto es banco de ideas |
| 24/11 | Diseño | Black Friday v3 (placas por país) | 40 % Bold gigante, Regular + Bold en títulos sin itálica, urgencia «SÓLO 4 DÍAS», «marca cara» (negro, crema, bronce), sin fotos de paisaje ni mockups de contenido; descartados notebook, regalo, valija, reloj de arena, tarjeta negra lisa | §2 y §3: recortes que digan hotel (campana, botón de ascensor). La llave de habitación se usó ese día, pero después quedó en «evitar» (§3, hotel moderno sin llaves) |
| 24/11 | Diseño | Black Friday Colombia | «en Colombia funciona lo más jugado» | CO admite la versión más arriesgada del set (Bold rojo, panel partido), siempre con el logo sobre fondo claro |
| 24/11 | Marketing | Black Friday ebook | «Adaptación por país» es MUY IMPORTANTE | §6 piezas por país: trato, moneda de los ejemplos y gancho (verano AR/UY/CL, fin de año CO) |
| 27/11 | Marketing | Promo VR diciembre | pasa Hot Sale como referencia para comunicar la urgencia | §5 urgencia en objeto + escalera |
| 27/11 | Diseño | Promo VR diciembre | «el verde comunica demasiada tranquilidad»; «es demasiado orgánico, y es el sistema de diseño» → hay que sumar **recursos que generen el "PROMOCIÓN"** y llamen la atención | §4: el color de la vertical sólo da la base; la urgencia la ponen recursos propios de la promo (rojo, cinta, sello, recortes) |
| 27/11 | Diseño | Promo VR v5 | «siento que el rojo no tiene lugar acá» | §4: el color de evento es por vertical; en VR, sin rojo (variantes v5b en Figma) |
| 27/11 | Diseño | Promo VR v5b | «me re gusta el verde lima y salvia... pero salen del sistema de diseño» | §4: el color de evento sale de la paleta de la vertical |
| 27/11 | Diseño | Promo VR v5b (lima, `3891:116`) | «me re gustan estas con las franjas y detalles en color... usar los colores de Pxsol VR para resaltar» | §4: franjas y detalles con Verde luz `#7FB3A8` (v6) |
| 27/11 | Diseño | Promo VR | sumar recortes de edificio o de los botones de la portería para sugerir «propiedad horizontal» | §3 B: edificio y portero eléctrico |
| 27/11 | Diseño | Promo VR | usar mockups de celulares o notebooks del Figma de VR, «para que se entienda que se vende un sistema», como en la referencia | §3 C: mockups del sistema que rompen el marco |
| 27/11 | Diseño | Promo VR v6·3 | el cuadradito del 31 se veía más angosto que los demás | §6: lo destacado escala en proporción |
| 27/11 | Diseño | Promo VR v6·3 | «le falta una pantalla o mockup para que se entienda a simple vista que se vende un software... SIEMPRE tiene que entenderse a primera vista a quiénes se les habla y qué se vende, también para outbound» | §1: mockup obligatorio en promos de altas nuevas |
| 30/11 | Marketing | Promo VR v6 lima vs Verde luz | le gustaron las del **acento verde lima** `#D4F25A` | §4 y §10: en VR el acento de evento es lima |
| 30/11 | Diseño | Tickets y vouchers de la VR Lanzamiento | tickets «muy grandes» → los achicó, pero «le falta el realismo arriba»; vouchers: «demasiado grande a los textos» | §3b: el objeto nunca se recorta (se ve su borde real) y el bloque de texto ocupa ~60-65 % del ancho, centrado entre etiqueta y troquel |
| 30/11 | Paid Media | Promo VR Lanzamiento (12 MP4) | «le re gustaron las gráficas como quedaron» | Aprobada como referencia de promo propia (§3c) |
| 30/11 | Marketing | Promo VR lima (comentarios en Figma `3922:16026`) | «Saquemos las fechas» · «Promo Lanzamiento (que sea la temática)» · «pedí tu demo → Abrí tu cuenta, "Probá gratis", "Cargá tus unidades"» · «usaría más destacado "PRIMER MES 100% BONIFICADO"» | Promo de altas nuevas **sin fecha** (la urgencia por fecha no va siempre: se usa sólo si Marketing la pide); la promo lleva **nombre/temática** (marquesina, sello, talón); la oferta se dice **«100% BONIFICADO»** en Bold gigante en lugar de «gratis» / «$0»; el CTA es de **autoservicio** («Abrí tu cuenta», «Probá gratis», «Cargá tus unidades»), no «Pedí tu demo» |
| 27/11 | Diseño | Promo VR v6·3 | «pondría un mockup más legible... cuesta entender que son las liquidaciones» | §1: mockup legible (celular vectorial o en mano), nunca notebook chica con tabla |
| 27/11 | Diseño | Promo VR v6 | «que el texto de las franjitas se mueva lateralmente, continuamente» | motion: `figma-motion-cinta-ticker.js` |
| 27/11 | Diseño | Promo VR CO 2 | «el celu naranja me corta la vibe» | §3 C: cuerpo del dispositivo siempre neutro |
| 27/11 | Diseño | Referencia Lodgify BF | «es una referencia SÓLO para VR» | §8b: Lodgify (capa promo, número-objeto, sticker pegado al CTA, un solo acento, UI real) |
| 27/11 | Diseño | Referencias | mirar cuadrícula, diseño, ubicación, gestalt y simbología, no sólo los textos | §8b: las seis preguntas de lectura visual |
| 27/11 | Diseño | Promo VR diciembre | «la NEGRITA debe estar»; «la gráfica es mayormente recortes y acompañan eso»; «lo central de lo gráfico es LA PROMO» | §0 excepción Bold; §2 oferta en Bold; §3 recortes al 50 a 70 % |

---

## Historial

- **27/11/2026 · v1.** Sale de la promo VR diciembre (las explora la sección v5 URGENCIA en
  GRÁFICAS DE PRODUCTOS `3889:15522`), de Black Friday 2026 (Q4 `11681:62`) y de la referencia
  Hot Sale (Q3 `3030:1591`).
- **30/11/2026 · v2.** Tipos de promo (evento vs propia), promo vs contenido de valor, énfasis,
  receta de objetos-oferta, variedad obligatoria, la promo en cada sistema de diseño y workflow
  completo. Sale de la VR «Promo Lanzamiento» (GRÁFICAS DE PRODUCTOS `3922:16026`, backup
  `3976:2`), aprobada por Marketing y Paid Media.
