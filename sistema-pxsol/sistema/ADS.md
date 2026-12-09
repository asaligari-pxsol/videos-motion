# Ads (Meta, Google, PMAX, ChatGPT Ads): reglas y recetas

Destilado de las campañas de oct a dic 2026 (casos de éxito, pretemporada, Despegar, Motor Colombia,
remarketing AR). Se suma a las reglas generales de legibilidad y zonas seguras, a
[`REGLAS-DE-ORO.md`](REGLAS-DE-ORO.md) §3.9 y a [`EXPORT-ADS-Y-COLOR.md`](EXPORT-ADS-Y-COLOR.md).
Si la pieza vende una oferta, manda además [`GRAFICAS-PROMO.md`](GRAFICAS-PROMO.md).

---

## 0 · Qué reglas aplican

- **Ads de producto, casos de éxito, remarketing:** reglas de gráficas generales (Light y como
  máximo Regular, fondos del manual). 01/12: el remarketing de Paid Media va «con las reglas de
  gráficas generales, no las de promo».
- **Ads que venden un descuento, un mes bonificado o un evento:** [`GRAFICAS-PROMO.md`](GRAFICAS-PROMO.md).

## 1 · Set estándar de formatos

| Formato | Tamaño | Notas |
|---|---|---|
| Google / Meta 1:1 | 1200×1200 | |
| Google 4:5 | 1200×1500 | |
| Meta feed 4:5 | 1080×1350 | |
| PMAX vertical | 960×1200 | se puede trabajar el frame a 1,2x |
| Google horizontal | 1200×628 | **lleva bajada** (ver §3) |
| Story | 1080×1920 | |
| **ChatGPT Ads** | 1200×1200 sin texto | ver §6, **en todo set** |

- **En Figma:** una **columna por variante** (y por idioma si hay voseo y tuteo) con los tamaños
  apilados; notas de copies al pie. Los **carruseles van en fila**, slide al lado de slide
  (27/10).
- Motion en 1:1, 4:5 y story; el resto en PNG. Export según `EXPORT-ADS-Y-COLOR.md`.

## 2 · Checklist antes de mostrar (22/10: cuantas menos correcciones a mano, más afilado sale todo)

Se pasa en captura, formato por formato, y se corrige sin preguntar lo que falle.

0. **Primero [`NO-MUY-IA.md`](NO-MUY-IA.md):** foto sin huecos contra el fondo (sobre todo al
   pasar de 4:5 a 9:16); sin cuadrículas, renglones, números, guiones ni glass.
1. **Zona segura:** CTA y datos nunca en el ~15 % inferior. Libre abajo ≈ 0,145 H en 4:5 y 1:1;
   en story ≥ 380 px de 2560 abajo y ≈ 330 arriba. El bloque de texto no se pega al borde.
2. **El CTA no siempre va debajo de la bajada:** con un numeral grande, a la derecha en la fila
   del numeral, alineado al borde derecho (Alto Traful V3 `11185:231`).
3. **Numerales compactos:** «$1M», no «$ 1 M»; interletra −14 %, interlineado 95 %.
4. **Sombra de piso pegada a la base visual del recorte**, no al centro de la imagen. El recorte
   que pisa el canto de una foto se apoya sobre el canto inferior y sale un poco (≈ 77 % adentro).
5. **Halos lejos de la costura foto-velo**, nada teñido detrás del inicio del velo.
6. **Cascada sólo si la foto o la composición la justifican**; si no, retícula.
7. **Bajada grande, celular protagonista** (§3), sin elementos chicos flotando, nada rotado.
8. Textos sin viudas.
9. Guías apagadas al entregar.
10. **ChatGPT Ads presente** en cada variante (§6).
11. **Público frío** (25/11, Paid Media y Diseño): de un vistazo, **qué es y para quién**. Un pill de
    temporada solo no alcanza: «MOTOR DE RESERVAS» + bajada de marca «Software para alojamientos».
12. **El CTA nombra la acción con el producto:** «PRUEBA EL MOTOR», no «QUIERO MI MOTOR».
13. **Vocabulario del país** en todo lo visible: CO tú y «alojamiento», nunca «hotel»; CL tú; AR voseo.

## 3 · Composición que funciona (casos de éxito, 22/10)

Se aprobó con «me re gustan, muy lindas» y se retocó a mano esto, que desde entonces va en la primera
versión de todo ad con texto + pantallas:

- **Bajada mucho más grande:** ≈ 0,034 W (casi la mitad del titular), ancha, 0,75 a 0,87 W.
- **Celular grande al frente**, pisando el navegador; nunca chico contra el borde.
- **Tarjeta del dato al centro**, pisando celular y web: une las capas.
- CTA pegado a la bajada.
- **El 1200×628 también lleva bajada** (08/10: «sino no se entienden»): la misma del
  cuadrado, 34 px, cortada a mano en dos líneas parejas si no entra, y el bloque logo + texto +
  CTA centrado en vertical. Pisa la regla vieja de «628 sin bajada».
- **Bajada de marca** (Motor Colombia, 25/11): «Software para alojamientos» a la derecha del logo
  (y la bandera), misma fuente y color que la bajada; tamaño = alto del logo / 104 × 40.
- **Cada variante con su propio objeto y su composición**, que no parezcan de la misma plantilla
  (08/10). Ejemplo Despegar: V1 pase de embarque · V2 ventanilla gigante · V3 la D de
  Despegar como ventana.
- **Cambiar la disposición entre variantes**, no repetir el esquema con otro color: si V1 es texto
  arriba + imagen abajo, otra invierte y otra pasa a oscura con foto a sangre (22/10).
- **Tarjetas en cascada** (22/10: «este tipo de recursos registralos porque nos re
  sirven»): pila de tarjetas iguales (medallón Lucide + rótulo chico rojo + texto Light), cada una
  corrida ≈ 22 px a la derecha de la anterior (en 1440) y **saliendo a sangre por el borde
  derecho**. La última (el logro) lleva el medallón rojo lleno. Va por delante del celular, que
  asoma detrás. Tarjetas grandes (≈ 806×148 en 1440×1800, texto 35, rótulo 22). Ref. Ghilén V3
  `11186:295` (Figma Q4). Sólo si algo la justifica (en Ghilén nace del celular); si no, columna
  recta en el margen del texto (Alto Traful V2 `11185:164`).
- **Una foto dentro de un recorte no puede ser la misma que la del fondo** (Black Friday, 20/11):
  coherente en textura, temperatura y color, pero otra foto.
- **Versión miniatura** cuando la pieza se ve chica (tapas, portadas): sin letra chica, pill y
  logo grandes.

### Sistema «foto de fondo» (02B Argentina Add-ons, Q3 `8367:327`; remarketing AR 01/12)

Devolución de Paid Media: «se entiende perfecto que es para hoteleros y se ven muy lindas».
- Foto a sangre y **velo claro arriba** (0,94 → 0,86 → 0, hasta el 60 % del alto; en 628, de
  izquierda a derecha).
- Pill blanca con punto rojo, Regular 32, interletra 10.
- Titular Light 100 a 116 + **resalte** (recuadro `#1A1A1A`, texto blanco Regular).
- Bajada Regular. CTA rojo Medium 44, interletra 4.
- Mockups encima de la foto, más globitos.

## 4 · Copy de pauta (08/10, pretemporada)

- **Se entiende en 2 segundos.** Leerla en voz alta: si no se entiende qué le ofrecemos al hotel,
  no está lista.
- **El resaltado va siempre sobre NUESTRO beneficio**, nunca sobre la competencia ni el problema
  (no resaltar «Booking», «la OTA», lo lento). No cortar una frase a la mitad entre línea y resalte.
- **Respetar SIEMPRE los titulares y las palabras del doc de Marketing** (03/11, Despegar). No
  se cambian copies sin pedido.
- «**Publicidad para tu marca**» antes que «Hotel Ads» para un mensaje amplio. El «Hotel Ads» de la
  UI del PMS no se toca.
- **Nunca «picos»** (08/10): «temporada alta».
- «Alojamiento» antes que «hotel» cuando el público es amplio (pretemporada ChatGPT, 27/10).
- **Voseo para Argentina** en ads, aunque la regla general diga neutro.
- **Orgánico = una sola versión** (voseo). **Sólo los ads se separan en voseo y tuteo**
  (27/10).
- Nada de claims sin respaldo: se sacó «Lista en días» porque no tenía respaldo; un logo de
  terceros (Google Maps, Meta, Perplexity) sólo si la ficha del producto lo respalda.

## 5 · Personas y fotos en ads (remarketing AR, 01/12)

- **Las personas se leen como DUEÑOS del alojamiento:** nada de saco y pose de ejecutivo («tiene
  pinta de garca y no tanto de hotelero»), nada de objetos de viaje (mochila = viajera). Edad
  creíble, ni muy joven ni «demasiado viejo» (≈ 38 a 50).
- **Personas haciendo algo** (trabajando, de perfil, mirando el celular) funcionan mejor que la
  sonrisa a cámara, que es «muy de stock».
- Prompt que funcionó: «documentary-style, real ordinary, not a model, not stock».
- Recortes de personas: generador de Figma + rembg (isnet con alpha matting). Si se come una mesa
  u objeto, recuperarlo por color (HSV) o pedir otro render.
  - No usar `binary_fill_holes` cuando el hueco es real (asas de un bolso); los agujeros de
    carteles se recortan con `HoughCircles` (18/11).
  - **Objetos blancos sobre fondo claro: GrabCut** (rembg los pierde). La sombra va horneada en el
    PNG, nunca DROP_SHADOW sobre el rectángulo (30/11).
- **Fotos de IA de Figma salen a ~1024 px:** si se estiran más de ~1,4x, reemplazarlas por 2K
  antes de exportar. Si se estiran 1,2x o menos y las caras se ven nítidas al 100 %, alcanzan.
- **Fotos 2K:** Flow, con la cuenta de Marketing (en su propio perfil del navegador). Al tipear en Flow, verificar que el foco esté en el campo del prompt
  (tipear una palabra y hacer zoom): si no, el texto dispara atajos.
- **Objetos** (tickets, recortes): generador de imágenes de Figma. Flow sólo para fotos
  (26/11: «Flow no sirve para esas cosas»).
- Las fotos del Drive de más de ~4 MB el conector no las baja: hay que bajarlas a mano a la
  carpeta del proyecto.
- **Recortes ya usados en otra campaña no se repiten** (25/11: valija y anteojos «ya los
  hemos usado che»).
- **Webs reales hechas con Pxsol** para mockups de notebook (09/10): sólo webs de clientes
  activos, ya aprobadas, y rotándolas (una misma web no se repite en todas las campañas).
- Mockups de motor en ads: siguen la estructura real de la pantalla 02.C («¡Reserva ahora!»,
  Llegada, Salida, Huéspedes, Código promocional, «Ver tarifas» en el color del hotel), con hotel
  ficticio. El buscador queda por encima de la zona segura.

## 6 · ChatGPT Ads (receta del 26/10, logo 02/11, X blanca 03/11)

Desde el 26/10 es formato fijo: siempre que se hacen ads, el diseño de las variantes se pasa
también a ese tamaño. Reemplaza a la primera receta del mismo día (titular grande), que se
descartó porque a ese tamaño no se lee.

**Cómo se ve:** tarjeta «Patrocinado» debajo de la respuesta, con favicon y nombre de la cuenta,
título, descripción y una **imagen cuadrada que se ve a ~76 px**. Un anuncio por conversación, a
usuarios Free y Go. OpenAI no publica la guía: confirmar en su Ads Manager.

**Specs:**
- Imagen 1:1, **1200×1200** (mínimo 256, conviene ≥ 512), PNG o JPG. Sin video ni expandibles.
- **Título:** hasta 50 caracteres; recomendado **16 a 24** (en el celular se corta pasados ~30).
- **Descripción:** hasta 100; recomendado **32 a 48**.
- Favicon: el PX de la cuenta Pxsol, no se diseña por pieza.
- El carrusel de productos es sólo con feed de productos. Si se publican specs del anuncio junto a
  la generación de imágenes (anunciado el 05/10/2026), sumarlo.

**Receta de la imagen:**
- **Sin texto.** El título y la descripción hacen ese trabajo.
- **Logo de Pxsol grande** (≈ 26 % del lado, en una esquina libre; 02/11).
- ⚠️ **Logo SIN la X roja** (03/11: «tuvimos problemas de aprobación con la X roja»):
  componente `1147:237` «blanco 100» sobre fondo oscuro o de color; `1147:244` «negro 100» sobre
  claro (avisar, o proponer fondo oscuro). Revisarlo antes de exportar cualquier set.
- **Dos o tres formas grandes**, cada una ≥ ~15 % del lado, con contraste contra la tarjeta gris
  `#F4F4F4`.
- Cada imagen es un **fragmento simbólico del producto**: barras de reservas gruesas en colores de
  canal (Airbnb tinta, Booking azul, directa verde), un módulo, un objeto del beneficio.
- **Coincide con su variante:** misma foto o tipo de alojamiento y mismo beneficio.
- Nada de pantallas completas ni laptops en miniatura (a 76 px son ruido). Bordes rectos, nada rotado.
- **Control de la miniatura:** escalar la imagen a 152 px (76 @2x) sobre `#F4F4F4` y mirarla
  antes de entregar (26/10).

**Entrega en Figma:** una fila «CHATGPT ADS 1200×1200» por variante y país, y al lado la **tarjeta
a tamaño real** (~480 px de ancho, imagen a 76 px) con título y descripción escritos, en voseo AR/UY
y tuteo CL/CO/LATAM. En la carpeta de export, la vista de la tarjeta va aparte («sólo para revisar»).

Ejemplos aprobados: Motor Colombia M1 «Tu web vende de noche» / «Motor de reservas para tu
alojamiento.»; pretemporada «Reservas desde ChatGPT» / «Que tu hotel aparezca donde la gente compara.».

## 7 · Derivar formatos desde el master (Black Friday, 24/11)

Se parte del master retocado a mano por Diseño: **esos cambios mandan** y no se tocan al derivar.
- **9:16:** texto +230/330 y objetos anclados abajo, ×1,12 a 1,2.
- **1:1:** escala 0,8 centrada; lo que toca bordes se reancla.
- **1,91:1:** texto a la izquierda, objetos a la derecha; notificaciones ocultas (ilegibles).
- Auditar las zonas seguras por código (4:5 < 1539, story 330 a 2180, 1:1 < 1231 en escala 1440).
- Antes de derivar, revisar los padres: los recortes arrastrados pueden quedar fuera del frame,
  como hijos de la sección.
- Las placas clonadas no se actualizan solas: si se edita el master, se rehacen los clones.

## 8 · Motion de ads

- **Motion de los ads del Motor de reservas** (aprobado 25/11): `sistema-pxsol/herramientas/figma-motion-ads-motor.js`,
  10 s. Entrada en orden de lectura (bandera → descriptor → pastilla → titular → barrido del
  resalte → bajada o tarjeta → recortes que caen → CTA a 1,55 s); el motor se completa solo (campos
  2,35 a 3,1; «Ver tarifas» se presiona a 3,55); vida (CTA 4,8, brillo 5,6, punto rojo 7,2);
  salida inversa a 8,95. Después de salir, cada pista salta al estado oculto (si no, el tramo de
  vuelta cruza lo visible y asoma la barra del resalte).
- **Motion 02F «más senior»** (09/10: «me encanta»), loop 12 s: foco al entrar y salir
  (LAYER_BLUR 8 px en textos, 10 px en secundarios → 0 en 0,55 s), entradas 0,7 s expo-out
  (0.16,1,0.3,1), salidas ease-in (0.7,0,0.84,0), recorrido Y 8 a 14 px, respiro de luz del CTA
  (sombra +22 px, 3,2 → 3,85 → 4,6 s), hover 5,5, shimmer 8,2. Todo leído a 2,3 s.
- **Fotos, velos, washes y mockups sin keyframes.**
- **Motion anclado en t = 0:** nada visible en el cuadro 0 si entra después (en pretemporada se
  corrigieron 838 pistas en 36 ads).
- Al correr pistas hacia atrás, mover **sólo las entradas** (keys < 10 s), no las salidas.
- Los tracks heredados de una plantilla se borran antes de animar.

## 9 · Recursos con su permiso

- **Globito glass** (estilo 2412:4: círculo, degradé blanco 94 → 74 %, borde blanco 75 %, blur 28
  + sombra azulada): aprobado por Diseño **sólo para globitos de logos** (Google, Maps, Meta,
  Instagram, Perplexity) aunque sea glass.
- Logos de terceros en `sistema-pxsol/marca/logos-terceros/originales/`: G de Google 2025 (PNG 1200 px, el SVG
  trae filtros), Instagram glyph 2022, Perplexity símbolo, ChatGPT blossom negro.
- **Píldoras de producto** (pretemporada T1: «menos palabras, más símbolos»): cápsula de
  58 px del color del producto con el ícono oficial en `#F9F9F9` (Q3 ICONOS DE PRODUCTOS `3277:329`)
  + 1 o 2 palabras. Tarifas IA = ícono trending-up (componente `3605:34`).

## 11 · Disposición al derivar tamaños (lo que Diseño mueve a mano)

Pedido de Diseño (09/12, ads B2B.reservas): «registralo así cada vez debo hacerte menos
correcciones, más que nada en la disposición». Estas son las correcciones que hizo sobre
story y 628. Se pasan **antes de mostrar**, en captura, tamaño por tamaño.

**Story (1440×2560)**
- **El visual va centrado y entero**, nunca abajo a la derecha ni asomando por una esquina
  («quedó rara ubicada la pantalla como abajo a la derecha»). Ancho ≈ 0,9 W (1300 de 1440), centrado
  en x, y arrancando cerca del bloque que tiene arriba (≈ 170 px debajo de los datos).
- **Ritmo vertical compacto y parejo:** cabeza (logo, pill, titular, bajada) → visual → tira
  (panelistas o datos) → CTA, con aire similar entre bloques (≈ 110 / 110 / 70 px), y **el bloque
  entero centrado en la zona segura** (340 a 2180). Así no: el titular lejos del visual y las fotos
  pegadas al CTA («las fotos muy cerca del CTA y el título muy separado de la gráfica del centro»).
- Chips y globitos dentro del ancho: si no entran, se reescala la fila completa (≈ 1340 de ancho máx.).

**Horizontal 1200×628**
- **La gráfica de la derecha tiene que ser grande** («demasiado pequeña»): ocupa casi todo el alto
  (≈ 0,85 a 0,9 H) y toda la mitad derecha. Si no entra, **se achica la columna de texto, no el
  visual**: titular ≈ 46, bajada ≈ 28 con ancho ≈ 560, margen izquierdo 80.
- El navegador o la pantalla **puede salir a sangre por la derecha**; los chips y globitos van
  siempre adentro de la placa (arriba del navegador, no cortados).
- Lo que va en primer plano (fila de logos, tarjeta) no pisa la columna de texto: arranca después
  del texto + aire (en 628 A, x ≥ 850).
- Medir el visual por su **contenido real** (bounding box de los hijos visibles): el frame de un
  racimo trae padding y engaña el tamaño. `rescale()` escala también las posiciones de los hijos.

**En todos los tamaños**
- Al derivar un tamaño, **clonar el visual base fresco** (de la sección ASSETS del webinar) y
  escalarlo, en vez de reescalar el ya derivado (se acumulan desfasajes).
- Test rápido: si el visual ocupa menos de la mitad del espacio que le queda libre, está chico.
- Al tocar el 4:5 de Meta, **volver a clonar el PMAX** (es su clon a 0,667).

## 12 · Mockups y escenas: el repaso de disposición antes de mostrar la tanda (Agencias tanda 3, 09/12)

Pedido de Diseño (09/12): «registrá los cambios de disposición de mockups y de detalle que te pedí
después de armar el total de las placas, para que cada vez te tenga que dar menos correcciones».
Son las correcciones de la tanda 3 hechas regla. Se pasan **en captura, placa por placa, después de
derivar todos los tamaños y antes de mostrar**.

**Pantallas y mockups**
1. **Todo celular o notebook lleva una pantalla real del producto**: nunca bloqueo vacío ni
   pantalla inventada. Si es la web del cliente (agencia, hotel), se ve **su** marca y **su** dominio.
2. **Celular en mano hecho con IA: máximo 2 intentos.** Si la pantalla no calza, celular vector con
   la pantalla real encima de un paisaje sin mano. No insistir con el warp.
3. **Grande y legible**: en 1:1 y story el celular ocupa al menos la mitad del alto que le queda
   libre. Ante la duda, más grande («más grande el celu, más legible»).

**Dónde va el celular en cada formato**
- **Story:** mitad y mitad sobre la costura foto/panel (o navy/crema), y más grande. Ni abajo a la
  derecha ni asomando por una esquina.
- **1:1:** encaja en el hueco que deja el titular: más abajo y más grande, con ≥ 25 px de aire con
  el resalte (nunca lo toca).
- **628:** al centro del lado de la imagen, no pegado al borde.
- **4:5 con escena armada:** el celular al centro de la zona de imagen; cajas y recortes **atrás**
  de los demás elementos. Si la disposición «se ve rara», casi siempre es que el celular quedó
  corrido a un costado.

**Tarjetas y notificaciones**
- **Se enciman al celular, pero no lo tapan:** pisan su borde o su base unos 40 a 90 px, sin cubrir
  el dato de la pantalla. Separadas parecen sueltas; encima del dato no se lee.
- Notificación y celular van **juntos**: la tarjeta nace de la pantalla (si parece un aviso,
  necesita de dónde salir).
- Escaleras de tarjetas o documentos: **más arriba** de lo que parece natural (fuera del 15 %
  inferior), empinadas y sin taparse entre sí.

**Detalles que se marcaron a mano**
- **Sombra de piso** chica, pegada a la base y cálida (ver «Variante bodegón»), nunca una mancha
  ancha. Todas las sombras con la misma dirección de luz que la foto.
- Ni CTA ni dato en el **15 % inferior**; en story, ~330 px libres arriba y ~380 abajo.
- **Cada vez que cambia un texto** (CTA más largo, bajada nueva), volver a mirar que la tarjeta o el
  celular vecino no lo pise ni se corte la bajada.
- Logo **navy** sobre fondo claro; el blanco sólo sobre oscuro.
- Al sumar una columna a la sección, que **ningún frame de la página quede encima**; las imágenes
  generadas caen en la página activa (a veces COVER): copiar su fill y borrarlas.

**Orden de trabajo que ahorra vueltas**
1. Master 4:5 de cada versión → 2. copy contra el brief → 3. todos los tamaños → 4. **este repaso,
en captura, uno por uno** → 5. motion (4:5, 1:1, story) → 6. recién ahí mostrar.

## Historial

- **02/12/2026 · v1.** Migrado de notas previas: checklist de ads, ajustes de casos de éxito,
  ChatGPT Ads, copy de pretemporada, remarketing AR, Motor Colombia, Black Friday.
- **Sin brillo (shimmer) en el CTA** (Diseño, 09/12, tanda 3: «ese glow se ve raro»): el botón sólo entra y se presiona. El SHIMMER del botón queda oculto.
