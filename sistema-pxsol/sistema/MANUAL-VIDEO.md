# PXSOL — Manual de animación y edición de video

**Versión:** 22/12/2026 (suma lo aprendido editando entre el 27/11 y el 17/12: ver «Qué cambió») · **Este repo es la fuente única** (decisión de Sofía Díaz, líder de Marketing, 02/12/2026): no hay copias vigentes en Claude Design, Drive ni archivos sueltos. Toda corrección nueva se agrega **acá**, en la sección que corresponda, con fecha, por commit a la rama `kit-videos-producto`.
**De:** Lisandro Guerra (Marketing / CM), Aldana Saligari (diseño), cualquier colaborador o agencia que produzca video para PXSOL, y cualquier sesión de Claude que lo haga.
**Cómo se usa:** se trabaja siempre sobre la última versión de la rama `kit-videos-producto` (`git pull` antes de cada pieza). Las reglas generales de diseño están en este mismo directorio (`tokens.md`, `REGLAS-DE-ORO.md`, `VIDEOS.md`, `MOTION-PROMO.md`); este manual es la especificación de video y, en video, manda sobre ellas.

**Qué cambió el 22/12/2026:** cortes y pausas (4.1) · subtítulos y pantalla partida (4.2) · reel UGC con recorrido de producto (5.7) · video institucional a partir de uno existente (5.8) · Noti y clips de webinar (5.2 y 5.3) · texto cortado y render por tramos (6) · niveles, SFX, música y voz con IA (7) · checklist (9) · código de SFX y mezcla (Anexo A).

**Material que este manual nombra:** está en la biblioteca de abajo. Lo que no esté ahí (por ejemplo, la música) se pide a Marketing. Nunca se baja de la web ni se redibuja.

### Biblioteca de archivos

**1. Nexus → Marketing → Archivos → carpeta «Kit de video y diseño PXSOL»** (https://nexus.getpxsol.com/marketing/archivos). La ve cualquier persona de PXSOL con usuario de Nexus. Cada archivo tiene además un link público, para pasarle a quien no tiene Nexus (por ejemplo, una agencia):

- **Logo PXSOL oficial:** [color](https://www.pxsol.com/api/marketing-asset/kit-video-logo-pxsol-color.png) (letras ink, para fondo claro) · [negativo](https://www.pxsol.com/api/marketing-asset/kit-video-logo-pxsol-negativo.png) (letras blancas, para fondo oscuro).
- **Agentes 3D** (los de Flick; verde = Recepción, gris con «PX» = Pxsol IA, naranja = Operaciones, amarillo = Marketing): [grupo en el sillón](https://www.pxsol.com/api/marketing-asset/kit-video-agente-3d-grupo-sillon.png) · [Recepción, cuerpo entero](https://www.pxsol.com/api/marketing-asset/kit-video-agente-3d-recepcion-verde-cuerpo.png) · [Recepción, cerca](https://www.pxsol.com/api/marketing-asset/kit-video-agente-3d-recepcion-verde-cerca.png) · [Pxsol IA, cuerpo entero](https://www.pxsol.com/api/marketing-asset/kit-video-agente-3d-pxsol-ia-gris-cuerpo.png) · [Operaciones, cerca](https://www.pxsol.com/api/marketing-asset/kit-video-agente-3d-operaciones-naranja-cerca.png) · [Marketing, cerca](https://www.pxsol.com/api/marketing-asset/kit-video-agente-3d-marketing-amarillo-cerca.png).
- **Pantallas de la consola PXSOL Pay** (con datos de prueba): [Resumen](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-01-resumen.png) · [Pagos](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-02-pagos.png) · [Cobros automáticos](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-03-cobros-automaticos.png) · [Ruteo inteligente](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-04-ruteo-inteligente.png) · [Procesadores](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-05-procesadores.png) · [Reportes](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-06-reportes.png) · [Historial de cambios](https://www.pxsol.com/api/marketing-asset/kit-video-pxsolpay-07-historial-de-cambios.png).

**2. Este repo** (https://github.com/asaligari-pxsol/videos-motion/tree/kit-videos-producto, rama `kit-videos-producto`; `main` está desactualizada): marca (logos, tipografías, íconos de producto) en `sistema-pxsol/marca/`, pantallas de producto en `sistema-pxsol/pantallas/`, motores de motion en `sistema-pxsol/herramientas/`, referencias en `sistema-pxsol/referencias/` y el código de las piezas aprobadas.

**Regla (Sofi, 02/12/2026):** toda pieza nueva se agrega al repo con sus reglas y su detalle técnico (medidas, fps, colores, tipografía, música y export), y sus imágenes reutilizables se suben a la carpeta «Kit de video y diseño PXSOL» de Archivos. Nunca se suben capturas con datos reales de clientes.

**Cómo usar este documento:** la sección **R · Reglamento de video** es la especificación obligatoria; se lee entera antes de arrancar cualquier pieza y se vuelve a leer con el checklist de la sección 9 antes de entregar. Las secciones 1 a 8 explican el contexto, las recetas por tipo de pieza y el stack técnico. Si una regla de las secciones 1 a 8 contradice el reglamento, manda el reglamento.

---

## 0\. Orden de autoridad (quién gana cuando dos cosas chocan)

1. **Indicación directa de Sofi** (dirección creativa, aprueba todo).  
2. **Corrección directa de Lisandro** sobre una pieza.  
3. **Reglas cerradas** (§2 de este doc).  
4. **Reglas de diseño y motion** de este directorio (`tokens.md`, `REGLAS-DE-ORO.md`, `VIDEOS.md`, `MOTION-PROMO.md`).  
5. Design systems, ZIPs, HTML/CSS del producto, archivos viejos → **material a corregir, no referencia**.

>   
> «Es más importante el MD que como esté la gráfica.» Si un archivo viejo tiene Bold en el titular, Open Sans en la capa de video o un `#E7000B`, está mal.

Un video de referencia que pasa Lisandro es inspiración **solo de forma y movimiento**. Colores y reglas salen de este doc.

---

## R · Reglamento de video PXSOL (especificación obligatoria, vigente desde 06/11/2026)

Todo video de PXSOL cumple **las doce reglas de abajo (R1 a R12)**. No son sugerencias ni estilo: una pieza que incumple una sola no se entrega. Cuando un número está escrito, es ese número.

### R1 · Formatos y medidas

| Destino | Medida final | fps | Render intermedio |
| :---- | :---- | :---- | :---- |
| YouTube, web, Noti, onboarding horizontal | 1920 × 1080 | 30 | 3840 × 2160 (2×) |
| Onboarding vertical | 1080 × 1920 | 30 | 2160 × 3840 (2×) |
| Shorts, Reels, Stories, TikTok (vertical) | 1080 × 1920 | 30 | 2160 × 3840 (2×) |
| Feed cuadrado (Meta) | 1080 × 1080 | 30 | 2160 × 2160 (2×) |

- Siempre se renderiza al doble y se baja con `lanczos` (R10). Nunca se escala hacia arriba.
- Un mismo video se entrega en horizontal y en vertical **con composición propia para cada uno** (R7). Nunca se recorta el horizontal para hacer el vertical ni al revés.
- **Onboarding: antes de arrancar se elige vertical u horizontal** (Sofi, 02/12/2026), según dónde se va a ver. El formato elegido cumple todo lo de su fila: medidas, zonas seguras (R2), logo (R3) y composición (R7). Que sea un video interno o de producto no lo exime de ninguna regla.

### R2 · Zonas seguras (obligatorias en todo cuadro)

Todo elemento que importa (logo, títulos, ventanas de producto, modales, avisos, cursor, texto de cualquier tamaño) vive **dentro** de la zona útil. Fuera de ella solo puede haber fondo.

| Formato | Zona útil | Margen que queda afuera |
| :---- | :---- | :---- |
| Horizontal 1920 × 1080 | x 192 – 1728 · y 108 – 972 | 10 % por lado (192 px laterales, 108 px arriba y abajo) |
| Vertical 1080 × 1920 | x 86 – 994 · y 288 – 1420 | 86 px laterales · 288 px arriba · 500 px abajo |
| Cuadrado 1080 × 1080 | x 145 – 935 · y 145 – 935 | 145 px por lado |

- En vertical, además: **nada importante en la columna derecha (x > 960) por debajo de y 1150**, que es donde van los botones de la app.
- Los márgenes son los más conservadores que publican las plataformas para Shorts, Reels y anuncios verticales de Google; YouTube no publica cifras oficiales para horizontal, por eso se toma el 10 % (title-safe clásico).
- **Verificación obligatoria:** un still por escena con la zona útil dibujada encima (un rectángulo) antes de entregar. Si algo toca el rectángulo, se mueve.

### R3 · El logo PXSOL acompaña siempre

- En **todas las escenas**, de principio a fin, va el logotipo oficial PXSOL, **quieto**, en un lugar fijo del cuadro. No alcanza con ponerlo en la portada o en el cierre: quien entra a mitad del video tiene que saber qué está viendo.
- **Posición y tamaño:**
  - Horizontal: arriba a la derecha, 200 px de ancho, esquina superior derecha de la zona útil (x 1528 – 1728, y 108). Como la X baja más que las letras, el logo termina en y ≈ 205.
  - Vertical: arriba al centro, 200 px de ancho, centrado en x 540, y 450 (termina en y ≈ 547).
  - Cuadrado: arriba al centro, 200 px, y 160.
- **Color:** letras blancas `#F9F9F9` sobre fondo oscuro, letras ink `#000017` sobre fondo claro; la X siempre roja `#D20A11`.
- **Mínimo digital:** logotipo 200 px de ancho, isotipo 70 px. Nunca más chico.
- **Siempre por archivo oficial** (R5 de las reglas cerradas): nunca tipeado, nunca redibujado, nunca rotado, nunca con opacidad.
- En el **cierre** el logo grande (340 px vertical, 420 px horizontal) reemplaza al chico; en el resto del recorrido el chico no se apaga.
- El logo **no se superpone con nada** (R7): lo que llegue a su altura se baja.

### R4 · Fondos

- **Oscuro:** negro total `#000000`. Nunca grafito `#1A1A1A` ni ningún gris como fondo (en pantalla se ve sucio). El grafito queda para texto sobre claro.
- **Claro:** paper `#F9F9F9` con **un solo wash** de marca por escena, muy suave, desde una esquina:
  - Rosa `#FFAEAE` desde arriba a la izquierda: `radial-gradient(80% 70% at 0% 0%, rgba(255,174,174,.42) 0%, rgba(255,174,174,0) 60%), #F9F9F9`
  - Celeste `#CCE7FF` desde abajo a la derecha: `radial-gradient(80% 70% at 100% 100%, rgba(204,231,255,.48) 0%, rgba(204,231,255,0) 60%), #F9F9F9`
  - Se alternan entre escenas claras (celeste, rosa, celeste, rosa). **Nunca los dos en la misma escena** y nunca al 60–70 % del design system web: en video queda cargado. Al 25 % queda lavado. El valor es **42 % rosa / 48 % celeste**.
  - El wash es el **único** gradiente permitido en un fondo. Muere antes de la mitad del cuadro; si se ve dónde termina, está mal.
- **Nunca blanco pleno `#FFFFFF`** como fondo de video (sí en documentos y PDF).
- El fondo **no se anima**: cero keyframes, sin glow, sin viñeteado, sin grano, sin grilla, sin patrón, sin la X de fondo.
- Orden de fondos en una pieza: se alternan oscuro y claro para que cada corte se note (ejemplo de 7 escenas: negro · claro celeste · negro · claro rosa · claro celeste · claro rosa · negro).

### R5 · Tipografía

- **Una sola familia en la capa de video: Work Sans.** Open Sans o Inter solo **dentro** de una pantalla de producto simulada; la frontera es el marco de la ventana.
- **Titulares: Work Sans SemiBold 600, tracking −0,03 em, caja normal, interlineado 1,06.** Es exactamente el peso y el tracking del hero de la web de PXSOL. **El predeterminado es siempre SemiBold 600.** Light 300 no es el peso de un titular (se ve «super fino» en video) y **Bold 700 o más está prohibido**.
- **Bajadas y textos secundarios: Regular 400.** **Píldoras, labels y botones: Medium 500.**
- **Light con itálica: solo para detalles y en casos puntuales, nunca como predeterminado** (Sofi, 02/12/2026). Por ejemplo, una palabra o un dato chico de acompañamiento; nunca el titular entero ni el hook. En documentos y PDF la itálica va con cuentagotas (una por página como mucho).
- **Tamaños de titular (orientativos, nunca más chicos):**
  - Horizontal: hook y cierre 96–100 px; títulos de escena 64 px; títulos en columna junto a una pantalla 80–92 px.
  - Vertical: hook y cierre 76 px; títulos de escena 60 px. Una línea de título no supera el 90 % del ancho de la zona útil.
- Más presencia = más píxeles, nunca más peso.
- Bajar jerarquía = gris sólido `#55555C` o píldora. Nunca opacidad.

### R6 · Énfasis y color del texto

- El énfasis de un titular es **la segunda parte de la frase en rojo institucional `#D20A11`, con el mismo peso**, una sola vez por título, igual que en la web. Ejemplo: «Terminó el contrato. **Terminó el acceso.**» (la segunda frase en rojo).
- **Solo sobre fondo claro.** Sobre fondo negro el rojo va únicamente en masas sólidas (píldora con relleno rojo y texto blanco, botón, la X del logo): nunca texto rojo ni líneas rojas finas sobre oscuro.
- Texto sobre claro: grafito `#1A1A1A`. Texto sobre oscuro: blanco `#F9F9F9`.
- Un color de marca **nunca aparece con opacidad** y nunca entra o sale con fundido: entra por traslación o por máscara, siempre al 100 %.

### R7 · Composición y alineación

- **Vertical: todo centrado sobre el cuadro completo (eje x 540).** Logo, títulos, pantallas, modales y avisos, uno debajo del otro, con el bloque repartido entre y 288 y y 1420 (no todo arriba con aire abajo; lo que queda debajo de 1420 lo tapa la interfaz de Shorts y Reels). Orden de referencia: logo y 450 · título y 600 · pantalla desde y 740 · aviso hasta y 1320 · cierre: logo 520, título 750, bajada 960, píldora 1050.
- **Horizontal, escenas con una pantalla completa:** título centrado sobre la pantalla (y 222), pantalla desde y 330, ancho 1536 px (toda la zona útil), aviso en y 896. El logo queda solo en la franja superior derecha.
- **Horizontal, escenas texto + pantalla:** estilo hero de la web. Texto a la izquierda (x 192, 2–3 líneas) y pantalla a la derecha, nunca por encima de y 236 (debajo del logo) ni por debajo de y 972.
- **Pantallas de producto:** siempre dentro de un marco de navegador o de dispositivo, rectas (nunca en perspectiva), con sombra suave tintada en ink `rgba(0,0,23,.16)`, escaladas para entrar en la zona útil (horizontal 0,91 de 1680 px; vertical 0,54 de 1680 px, centrada).
- **Los recursos nunca se superponen:** logo fijo, título, pantalla, modal, aviso y cursor ocupan cada uno su lugar, con **al menos 24 px de aire** entre sí, **en todos los cuadros** de la escena (lo que entra deslizando también cuenta). Un modal que llega a la altura del logo se baja o se achica. Se verifica con los stills de R2.
- **Los botones y la interfaz nunca se colapsan** (Sofi, 02/12/2026). En ningún cuadro un botón, píldora, campo, pestaña o etiqueta queda cortado por el borde, encimado con otro, achicado hasta no leerse en un celular o con su texto partido en dos líneas. Si una pantalla no entra en el formato, se usa la vista del producto para ese formato (la de celular en vertical) o se muestra solo la parte que se explica, más grande. Nunca se aprieta ni se deforma la interfaz para que entre.

### R8 · Movimiento

- Cortes secos entre escenas, sincronizados con la música o la voz.
- Entradas por **traslación desde fuera de cuadro** o por **máscara (clip)**, siempre a opacidad 1. Nada entra ni sale con fundido.
- **Nunca dos efectos en el mismo instante.** Primero entra el título, después la pantalla, después el aviso.
- El movimiento sirve para mostrar un estado real del producto: cursor que hace clic, campo que se tipea, casilla que se marca, fila que aparece, aviso que confirma. Nada flota, nada late, nada rota.
- El fondo, las fotos y los marcos de dispositivo no se animan.
- Cierre: el logo grande entra por máscara (letras) y por traslación desde fuera de cuadro (la X), después el título, después la bajada, después la píldora.

### R9 · Copy

- **Español neutro** en piezas públicas: sin voseo ni tuteo marcado («tu hotel», «tu alojamiento»), CTA en infinitivo. Excepciones en 3.5.
- La interfaz del producto conserva su voseo (es la pantalla real).
- Caja normal; nunca mayúsculas forzadas. La marca siempre se escribe PXSOL y, cuando aparece como marca visible, va como logo, no como texto.
- Frases cortas: un título de escena tiene como máximo dos líneas en horizontal y tres en vertical.

### R10 · Color y export (el rojo tiene que medir lo que mide)

- **Intermedio:** render a 2× con cuadros **PNG** (no JPEG) y espacio de color **BT.709**. En Remotion: `Config.setVideoImageFormat("png")` y `Config.setColorSpace("bt709")`.
- **Bajada a medida final con ffmpeg**, con la matriz y el rango explícitos y etiquetados:
  `-vf "scale=ANCHO:ALTO:flags=lanczos:in_color_matrix=bt709:in_range=tv:out_color_matrix=bt709:out_range=tv,format=yuv420p" -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv`
  Sin esto el archivo sale en BT.601 sin etiquetar y el rojo `#D20A11` se ve saturado en computadoras y celulares (medido: 213/48/54 en vez de 210/10/17).
- **Códec y bitrate:**
  - Horizontal: H.264, CRF 18, preset slow, AAC 256 kbps.
  - Vertical (reel): H.264, 2 pasadas, 5 Mbps, preset slow, AAC 192 kbps.
  - `-movflags +faststart`, 30 fps, sin rotación en los metadatos.
- **Verificación obligatoria antes de entregar:**
  1. `ffprobe` del archivo final tiene que decir `pix_fmt=yuv420p`, `color_range=tv`, `color_space=bt709`, `color_transfer=bt709`, `color_primaries=bt709`, sin `rotation`.
  2. Un recorte de una masa roja (la píldora del cierre) decodificado a RGB tiene que medir **≈ 210 / 10 / 17** (tolerancia ± 4).
  3. Medida y duración correctas.

### R11 · Audio

- Niveles de la sección 7.1 (voz −17 LUFS, música −27 LUFS en reels de producto; limitador a −1 dBTP).
- La música se corta con un fade-out de 1,7 s antes del final; nunca termina de golpe.
- Si la pieza reutiliza una música aprobada, los cortes de escena caen en los mismos puntos que en el original.

### R12 · Control de calidad y circuito

- Antes de entregar: stills de cada escena con la zona útil dibujada (R2), medición del rojo (R10), hoja de contactos a 1 fps de todo el video para revisar logo, alineación y superposiciones.
- Sofi aprueba toda pieza antes de publicar. Una pieza aprobada no se edita: se clona.
- Cuando se corrige una escena, se re-renderiza **solo** esa escena o ese formato.
- Toda regla nueva de Sofi entra a este documento el mismo día, en la sección que corresponda, con fecha.


---

## 1\. Cómo trabaja Lisandro (preferencias de producción)

- **Calidad, no básico.** Animaciones muy trabajadas, con emoción y retención (estilo ClickUp): keyframes, SFX, ritmo. «Hacemos contenido de calidad, tomate el tiempo.»  
- **Dos modos de entrega:**  
  - **Clips sueltos**: un archivo por animación, él hace voz en off y montaje.  
  - **Video completo editado por Claude** (desde oct 2026): él pasa la toma y la voz, indica tipografía, tamaño y animación; Claude arma hook \+ animaciones \+ música \+ SFX. Su voz siempre por encima.  
- **Formato de archivo:** solo **MP4** por animación. **MOV con alfa solo para el hook a cámara** o cuando el bloque va encima de su footage (Noti). Nada de fondos grises «de vista previa».  
- **Guiones:** escritos directo en el chat, marcando dónde va cada animación. No artifacts para guiones (lo marean).  
- **Reels / UGC:** siempre verticales.  
- **Cuando marca un error en un clip, se corrige solo ese clip.** No se re-renderiza el resto.  
- **Mantener el lenguaje visual** entre ediciones de una serie; no reinventar.

---

## 2\. Reglas cerradas (no se vuelven a discutir)

1. **La X del isotipo NUNCA va de fondo.** Ni marca de agua, ni gigante detrás del texto, ni patrón, ni cortada contra el borde, ni con opacidad baja. Vive solo dentro del logo. Si un plano queda vacío: tipografía más grande o más aire, nunca otra decoración.  
   - **El logo PXSOL acompaña siempre, en un lugar fijo y dentro de la zona segura** (decisión de Sofi, 06/11/2026): especificación completa en **R2, R3 y R7** del reglamento.
2. **Fondos planos, sin keyframes, sin glow ni viñeteado.** Oscuro: negro total `#000000` (el grafito `#1A1A1A` como fondo queda prohibido desde el 06/11/2026; se ve gris sucio). Claro: paper `#F9F9F9` con un único wash de marca por escena, rosa o celeste, al 42–48 % (valores exactos en **R4**). Navy `#0B1A3B` solo cuando se pidió azul. El MeshGradient de Hotelga, el grano y la grilla están prohibidos.  
3. **Rojo `#D20A11` sobre oscuro solo en masas sólidas** (contraste 3,14:1). Píldora sobre oscuro \= relleno rojo \+ texto blanco. Viñeta sobre oscuro \= blanca. Para texto rojo sobre azul oscuro se usa `#F5565B` (aclarado, solo texto).  
4. **Un color de marca nunca aparece con opacidad.** Rojo, azul Agencias o celeste MP al 40 % se vuelven otro color. Revelar con `clipPath` o traslación desde fuera de cuadro, siempre a opacidad 1\.  
5. **El logo no se tipea.** Sale de los archivos oficiales. Para animar la X aparte, el PNG se parte en capa de letras \+ capa de X **sobre el mismo lienzo**. Geometría oficial (lienzo 2898×1381): alto de letras 49,6 %, línea de base 67,63 %, la X baja 32,37 %. Mínimo digital: logotipo 200 px, isotipo 70 px.  
6. **Sin mayúsculas forzadas.** A Sofi no le gustan. Caja normal salvo el wordmark PXSOL.  
7. **Logos de terceros tal cual vienen**: no se recomponen ni recolorean; si hace falta fondo, tarjeta blanca detrás. Poner un logo implica una relación: si no hay asset oficial, va como texto (ej. ChatGPT, Forze, medios de pago).  
8. **Nada inventado en piezas de producto.** Mejor sin ícono que un cuadrado gris. Cifras de ejemplo → declararlas «ilustrativas». UI conceptual → etiqueta «Representación conceptual» cuando corresponda.

---

## 3\. Identidad (resumen operativo)

### 3.1 Paleta PXSOL

| Uso | HEX |
| :---- | :---- |
| Blanco | `#F9F9F9` |
| Grafito | `#1A1A1A` |
| Negro, fondo oscuro de video | `#000000` |
| Rojo institucional (acento, nunca fondo) | `#D20A11` |
| Celeste de apoyo (solo fondos/superficies, nunca texto ni íconos; excepción en UI de producto, ver 5.6) | `#E7F1FA` |
| Gris para bajar jerarquía (sólido, nunca opacidad) | `#55555C` |
| Gris secundario | `#6B7078` |
| Fondo oscuro de sistema | `#12131A` |
| Negro de texto dentro de UI simulada | `#000017` |

- Negro y blanco dominan; el rojo resalta.  
- **Documentos y PDF: fondo blanco puro `#FFFFFF`** (06/11/2026). El `#F9F9F9` es para video; en un PDF en pantalla se ve gris sucio.
- **Washes de fondo claro en video:** rosa `#FFAEAE` y celeste `#CCE7FF`, uno por escena, al 42–48 % (R4).  
- **No hay verde de marca.** Verde solo dentro de UI simulada (estados, checks) o como color de producto (PMS, Web).  
- **PXSOL Agencias:** azul `#0064C8`, navy `#00213E`, sin rojo institucional. `#005AB4` es del CSS del producto: solo dentro de la UI simulada / el lockup oficial.

### 3.2 Colores e íconos por producto

| Producto | HEX | Ícono |
| :---- | :---- | :---- |
| Motor de Reservas | `#F64545` | oficial (kit) |
| Channel Manager | `#FF7316` | oficial |
| CRM / Conversaciones | `#F9D000` (siempre con texto grafito) | oficial `crm.svg` |
| PMS | `#67B09D` | oficial `pms.svg` (edificio) |
| Página Web | `#95C160` | oficial `web.svg` |
| App Conversaciones | `#236C5A` | oficial |
| Ads | `#3CAEE7` | oficial |
| Gestor de Reputación | `#2C6ED8` | oficial |
| B2B | `#1F315F` | oficial |
| POS | `#C03676` (resaltes con texto blanco) | oficial `punto-de-venta.svg` |
| GDS | `#492598` | oficial |
| ERP | `#522C2C` (resaltes con texto blanco) | oficial `erp.svg` |
| RMS | `#8519D9` (tokens del kit) | Lucide `activity` (el del rail del PMS NEO) |
| Pxsol IA / Agentes IA | lima `#C3D100` / oscuro `#5A6100`, texto grafito | avatar oficial de Pxsol IA \+ logo \+ «IA» |
| PxsolPay | sin color oficial → superficie de marca | Lucide `credit-card` **PROVISORIO** |

- Íconos monocromo `#F9F9F9`; el color del producto va en la cápsula, fondo o acento, nunca en el ícono.  
- **Íconos y logos oficiales de producto, pantallas reales del PMS y componentes de animación ya aprobados:** en el repo de Aldana y en Archivos (ver «Biblioteca de archivos» al principio). Ningún efecto de malla de color, grano ni tarjeta de vidrio en video (prohibidos acá).
- **Marca de producto en el cierre:** cápsula del color \+ ícono \+ logo PXSOL \+ nombre, **sin anillo expansivo** (`ring={false}`).

### 3.3 Tipografía

- **Work Sans, familia única** en la capa de video. Pesos permitidos: 400, 500 y 600. **Titulares SemiBold 600 con tracking −0,03 em**, como el hero de la web de PXSOL (decisión del 06/11/2026; antes se usaba Light 300 y se veía demasiado fino). Bajadas Regular 400. Píldoras y labels Medium 500.  
- **Prohibidos en video:** Thin, ExtraLight, Bold 700, ExtraBold y Black. **Light con itálica solo para detalles, en casos puntuales; el predeterminado es SemiBold 600** (R5).  
- Más presencia = **más px**, nunca más peso.  
- **Énfasis:** la segunda parte del título en rojo institucional, mismo peso, una vez por título, solo sobre claro (R6). En documentos y PDF la itálica se usa con cuentagotas: una por página como mucho; para destacar más se usa tamaño o color.  
- **Open Sans solo dentro de la UI simulada** (pantalla del teléfono, ventana del producto). La frontera se fija en el componente del marco.  
- Bajar jerarquía: gris sólido `#55555C` o pill. Nunca opacidad.

### 3.4 Prohibiciones de Sofi

Sin líneas divisorias ni renglones («muy IA») · sin texturas de líneas ni blobs con aspecto generado · sin bordes muy redondeados · sin patrones de X · ningún gradiente salvo el wash de R4 (en video; en UI de producto, el resplandor en dos esquinas de 5.6) · sin rotaciones de tarjetas (excepción aprobada: el sello «no mostrar a la competencia» del Noti) · el módulo «Interno» nunca en el rail de piezas públicas.

### 3.5 Copy

- **Español neutro** en piezas públicas: sin voseo ni tuteo marcado; «tu hotel / tu alojamiento»; CTA en infinitivo («Agendar una asesoría»).  
- Excepciones: la UI del producto conserva su voseo; el **Noti es interno** y admite voseo; el **video de onboarding** va en tuteo («te acompañamos») por pedido de Sofi; los hooks a cámara copian **lo que Lisandro dice en la toma**, palabra por palabra.  
- Colombia: siempre «alojamiento». Orgánico: nunca «Hotel Media». Agentes: niveles Consultivo / Supervisado / Autónomo; Concierge \= «Experiencia del huésped»; 6 puestos \+ Pxsol IA que orquesta. Pxsol IA **no es soporte**: para dudas, botón «Soporte».  
- Al escribir: siempre **PXSOL** (PEXOL es solo grafía fonética del guion).

---

## 4\. Filosofía de movimiento

Hay dos familias de piezas y no se animan igual:

**A. Placas y loops de pauta/difusión (Figma o Remotion en loop).** Rige el playbook de Aldana:

- El movimiento sostenido es **lumínico, no posicional**: entra, queda quieto, sale. Durante la vida solo cambia la luz (barridos, glows, sombras).  
- Loops: pauta 12 s · difusión 10 s · carrusel 8 s. Tres actos: entrada 0–2,3 s escalonada por jerarquía → vida → latido y salida en orden inverso. Estado final \= estado inicial; escalas terminan en 1\.  
- Nunca dos efectos en el mismo instante. No se animan fondos, fotos, velos ni mockups (excepciones: cambio de estado narrativo, afordancia de gesto, objeto protagonista con entrada y luego quieto).  
- Detalle completo y uso de Figma Motion: `MOTION-PROMO.md` y `VIDEOS.md` de este directorio.

**B. Videos editados (reels de producto, Noti, clips, casos de éxito).** Acá manda la retención:

- Animaciones encadenadas **una detrás de otra sobre la voz**, cortadas al frame en las pausas.  
- El texto de la animación **hace de subtítulo**: entra sincronizado con la palabra clave.  
- Gestos con keyframes, pops con resorte, cursor que hace clic, contadores, tipeo, cambios de estado de UI («Sin respuesta» → «Retomada hoy»), números gigantes («0», «4»), glitch puntual.  
- Cada corte con su SFX; whoosh \+ flash blanco del 12 % en cortes de cámara.  
- Igual se respetan: fondos sin keyframes, fotos quietas, sin flotación sin sentido, colores sin opacidad, nunca dos efectos a la vez (R8).

**Composición vertical (1080×1920):**

- Zona útil y centrado: R2 y R7 del reglamento (contenido entre y 288 y 1420, centrado en x 540). Meta Reels/Stories tapan el 35 % inferior; Shorts además la columna derecha por debajo de y 1150.  
- **Nunca tapar caras** (de Lisandro, Daniela, Lucas, etc.) ni el logo PXSOL de la remera (suele quedar en x 630–940, y 1250–1440: **revisarlo en cada toma**).

### 4.1 Cortes, pausas y muletillas (22/12/2026)

- Se sacan los silencios largos, las muletillas, los arranques falsos y las tomas repetidas. De una frase repetida queda la última toma completa.
- **Las pausas naturales cortas no se tocan si la toma está bien leída.** En el reel del nuevo PMS (03/12) se bajaron pausas de 0,25–0,55 s a 0,16 s y la voz sonó entrecortada; se rehízo con la toma entera.
- Si se acortan respiros, dejar unos 0,16 s y 0,08 s de colchón por lado, con micro-fundidos de audio de 12–20 ms en cada corte. Escuchar el resultado entero antes de animar.
- Si cambia el corte después de animar, se remapean los tiempos de las animaciones y de los SFX; no se corren a ojo.
- Cuando whisper repite una frase, sus tiempos no sirven para cortar: transcribir solo esa ventana y cruzarla con la envolvente de energía cada 10 ms.
- **Una animación nunca se ralentiza para llenar tiempo** (velocidad < 1 se ve lenta y poco fluida). Se alarga la quietud con el texto ya entrado, o se suma otra pieza.
- Cada texto respeta el tiempo de lectura de `VIDEOS.md` §3: 1 s + 0,32 s por palabra, mínimo 2,5 s.

### 4.2 Subtítulos y cámara (22/12/2026)

- Subtítulos en Work Sans Regular, 64–68 px en vertical. Nunca sobre la cara: si no entran abajo, van arriba, dentro de la zona útil (R2).
- En subtítulos horizontales, hasta 56 caracteres por bloque, cortando en la puntuación.
- **Pantalla partida vertical:** producto arriba (1040 px de alto) y cámara abajo (880 px). Revisar que la cara no quede cortada por la división.
- Corregir a mano los nombres que whisper escribe mal (PXSOL, apellidos, productos).

---

## 5\. Recetas por tipo de pieza

### 5.1 «El problema, en video» (reels de producto, vertical)

Aprobado («EXCELENTE», «seguí así»). Serie completa 02–12 \+ ChatGPT Ads.

1. **Hook a cámara \~3–3,8 s.** Recortar de 0,1 s antes de la primera palabra a 0,25 s después de la última. **Sacar arranques falsos** (mirar la envolvente de energía en bloques de 50 ms del primer segundo: golpe corto \+ silencio ≥ 0,15 s \= arranque falso; whisper los esconde).  
2. **Overlay del hook:** bloques blanco/grafito, Work Sans SemiBold 600 a 64 px (R5), abajo a la izquierda a la altura del pecho (x ≈ 60, y ≈ 900–1010), en 2–4 bloques sincronizados con las palabras, sin tapar cara ni logo de la remera.  
3. **Corte seco a animaciones** (4–6 clips) sobre la voz, alternando fondos negro / claro con wash (R4).  
4. **Cierre ≈ 2,8 s:** marca del producto (cápsula \+ logo \+ nombre) \+ bajada del doc de Sofi en infinitivo («Ordenar tu operación diaria.»), solo con música.  
5. **Música:** el drop o cambio de frase cae **justo en el corte hook → animaciones**. Rotar entre canciones (ver §7.3).  
6. Variante 100 % animada (ChatGPT Ads): sin hook a cámara, el hook va en la voz; fotos reales del kit, quietas.

### 5.2 Noti-PXSOL (noticiero interno, horizontal 1920×1080)

- **Desde el 29/10 Lisandro edita** (intro, música, transiciones, ticker, sonidos, final). Claude solo agrega animaciones encima, **sin subtítulos**, respetando su corte al 100 %.  
- Si pide paquete suelto: composiciones independientes, `NOMBRE.mp4` (sobre `#F9F9F9`, con SFX) \+ `NOMBRE_ALFA.mov` (QuickTime Animation), sin música, en carpetas numeradas por bloque.  
- Siempre, aunque el brief no lo nombre: **intro con titulares**, **sumario «En esta edición»**, **zócalos de tema** y **ticker**. El **recap final** va solo si acompaña lo que se dice: en el interno del #14 se sacó por largo y el #15 salió sin recap. Externo e interno por separado.  
- **Desenfoque:** cuando una placa entra encima de él, su imagen se desenfoca fuerte (`gblur` sigma 28 a 1080p), entra y sale por corte duro, sin rampa. El ticker (desde y ≈ 1020\) no se desenfoca. Si habla otra persona con su noticia, no se la desenfoca y los paneles van al costado.  
- Sumario a la derecha al 85 %, sin taparle la cara. Zócalos abajo a la izquierda solo en huecos sin placa.  
- Texto sin fondo no se lee sobre el desenfoque: ponerle pastilla blanca.  
- SFX de animaciones bajos (volumen 0,3 ≈ 15 dB debajo de la voz).
- **Más cara y menos desenfoque** (10/12): entre una animación y la siguiente, la cara vuelve nítida. El sumario de esquina y los gags que no lo tapan van sin desenfoque.
- Animaciones ágiles, de 4 a 8 s, siempre a velocidad 1 o más. Ninguna placa se queda tapándolo cuando ya cambió de tema.
- Todo texto suelto va sobre placa o píldora; las flechas grafito llevan halo blanco.
- Pantallas: recortes reales. Si no hay, esquema rotulado «Ejemplo», con montos ocultos («$ ••••») y «≈» en estimados.
- **Serie Novedades Vacation Rentals:** identidad propia (`#000017`, `#0A2624`, `#10534B`, `#16776B`, `#7FB3A8`, `#F9F9F9`), sin ticker; los verdes nunca como color de letra.

### 5.3 Clips de webinar (vertical, estilo podcast)

- No es el webinar en vertical: **alternar planos** cara amplia / cara cerrada / pantalla. Quien habla grande, quien escucha en inset chico.  
- Cara en tarjeta 900×900, zoom 1,12–1,2 con push lento 4,5 %, punch-in \+12 % en frases fuertes.  
- Pantalla: UI vertical a la derecha con la persona chica a la izquierda, o diapositiva arriba (alto máx. 470\) con la persona chica abajo.  
- **Fondo claro `#F9F9F9`**, textos grafito; rojo solo en la 2ª línea del hook y en pills con texto blanco. Subtítulos grafito 68 px, frases de ≤ 6 palabras / 30 caracteres, en y 1352\.  
- Hook fijo arriba; títulos de chips sobre pill grafito; cierre con CTA a YouTube.  
- Tapar los rótulos de StreamYard con `delogo`. La posición depende de cuántas personas hay: medirla en cada webinar (con una disposición fue `x=56:y=740:w=108:h=60`; con tres cámaras a la izquierda, `y=343`, `y=607` y `y=872`, de unos 150×60).  
- Evitar clips que muestren costo o problema antes del valor.
- **Duración para Instagram: 45–60 s**, hasta 75 s si la idea lo pide, más unos 4 s de cierre con CTA (16/12).
- El clip se arma con 2 o 3 tramos que cierran **una sola idea**. Hook de dos líneas, la segunda en rojo.
- Pasos numerados o píldoras que entran con la palabra que los nombra y salen con la frase.
- SFX: whoosh suave en cada cambio de plano, pop en cada píldora, todo a volumen 0,3.

### 5.4 Caso de éxito (vertical, \~75 s)

Alternancia a cámara / escenas animadas con datos reales del caso: hook con tarjeta \+ píldora → marca del cliente → problema («0» gigante, glitch) → entra PXSOL → semanas con barra de progreso → resultados (visitas, anillos, ranking) → cita del dueño con silencio → CTA → grilla de herramientas → placa final (PXSOL, «Agendar una asesoría», [ventas@pxsol.com](mailto:ventas@pxsol.com)).

### 5.5 Video de onboarding (vertical u horizontal, se elige antes de arrancar)

- **Formato:** se decide vertical u horizontal antes de grabar (R1). Si es vertical, la pantalla se graba en la vista de celular del producto, no se achica la de escritorio.
- **Siempre dentro de las zonas seguras** (R2) y **sin botones ni interfaz colapsados** (R7): cada botón que el video nombra se ve entero, legible y sin nada encima en el momento en que se lo nombra.
- Pantalla **sincronizada con la voz** (grabar la pantalla siguiendo el guion frase por frase, en incógnito, con datos limpios).  
- **Blur al mínimo** (solo datos personales reales).  
- Energía alta y trato consistente en tuteo.

---

### 5.6 Modal de anuncio en el producto (UI) · «Conocé el nuevo Pxsol»

Aprobado por Sofi el 01/12/2026, en dos versiones. Es la referencia para cualquier modal de anuncio dentro del producto. Los dos HTML de referencia (oscuro y claro) y los prompts para que desarrollo lo recree con todos los valores se piden a Marketing.

- **El color va pegado a las esquinas, nunca en el medio** (Sofi, 01/12/2026). Un resplandor radial en la esquina de arriba a la izquierda y otro en la de abajo a la derecha, dentro del modal. El centro queda limpio para que se lean las tarjetas.
- **Versión oscura: fondo `#0d0f15` y tarjetas de vidrio** (Sofi, 01/12/2026). Tarjetas casi transparentes (blanco al 3,5 %, borde blanco al 8 %, brillo de 1 px arriba), nunca el gris sólido azulado: «ese tono gris raro» no va. Íconos en rojo suave translúcido.
- **El vidrio es sutil y sin base** (Sofi, 01/12/2026). Nada de manchas de colores detrás ni de violeta o azul agregados: el único color es el rojo de marca. El resplandor vive adentro del modal, no depende de la pantalla de atrás.
- **Versión clara: rojo y celeste sin saturar** (Sofi, 01/12/2026). Fondo casi blanco `#fbfbfc`. El rojo marca solo lo que tiene que llamar la atención (etiqueta «NUEVO», subrayado del título, botón principal); el celeste acompaña (íconos `#1a86c4` sobre `#edf6fc` y resplandor de abajo a la derecha). Tarjetas blancas con borde finito, sin grises. En UI esta es la excepción a «celeste nunca en íconos» de 3.1.
- **Textos cortos, una línea por tarjeta** (Sofi, 01/12/2026). Título de tarjeta + una frase que entre en un renglón en escritorio, sin palabras sueltas en la segunda línea. Bajada de una línea.
- **Estructura fija:** etiqueta «NUEVO» → título con la segunda parte subrayada en rojo → bajada → 4 tarjetas en 2 columnas (1 en mobile) → aviso con ícono → «Más tarde» (secundario) y la acción principal en rojo, a la derecha (apilados en mobile, la principal arriba).
- Tipografía de UI: Inter (o la sans del producto) 400 / 600 / 700; íconos de línea estilo Lucide, trazo 1,8.
- **Rojo de UI de producto: `#e2231a`** (Sofi, 01/12/2026). Es el rojo que ya usa el producto y queda para pantallas y modales; el `#D20A11` de 3.1 sigue siendo el de video y piezas de marca.

### 5.7 Reel UGC con recorrido de producto (vertical, 30–45 s)

Referencias: reel «El nuevo PMS» (03/12) y tanda UGC de Vacation Rentals (27/11).

1. Hook a cámara (~3,4 s) → pantalla partida con el producto → vuelve la cámara → más producto → cámara con CTA → cierre animado (~2,9 s).
2. La cámara vuelve varias veces: nunca un bloque largo solo de pantallas.
3. Pantallas reales y anonimizadas del repo (`main`, `public/pantallas/` y `piezas/pantallas-pms/`). No se maquetan pantallas que ya existen, y el menú lateral lleva siempre el isotipo PX.
4. Cada función nombrada tiene su gesto en pantalla: clic, tecla, tipeo o barrido por el menú.
5. No se promete en el video lo que producto no confirmó.

### 5.8 Video institucional a partir de uno existente (horizontal)

Referencia: Huésped+ (09/12).

1. Si trae subtítulos quemados, recortar y reescalar para sacarlos, y rehacerlos con 4.2. No taparlos con una franja.
2. Borrar del cuadro los textos con fechas o promesas vencidas.
3. Sumar el logo fijo (R3) y un cierre de marca de unos 6 s.
4. Si un subtítulo cae sobre un texto de la ilustración, ese subtítulo va arriba.

---

## 6\. Stack técnico (Remotion)

- **Remotion 4.0.508**, `@fontsource/work-sans` y `open-sans`.  
- Navegador: `setBrowserExecutable` apuntando a un Chromium headless instalado (por ejemplo el `chrome-headless-shell` de Playwright). En Mac, el que baja Remotion por su cuenta puede morir con «icudtl.dat not found in bundle» y el render queda colgado sin error.  
- ⚠️ **Render siempre con `--gl=angle`** (`setChromiumOpenGlRenderer('angle')`). Con `swangle` aparecen **fantasmas** (restos del cuadro anterior) solo en el render de video. Verificar comparando cuadros consecutivos (la diferencia limpia da ≈ 3–19 por bloque) y mirar el cierre a 0,35–0,5 s.  
- ⚠️ **Nunca `measureText` en runtime**: los workers sin la fuente cargada miden con la de reserva y el elemento vibra. Usar métricas leídas del archivo de la fuente (fontTools) o desplazamientos en %. Marquee: duplicar la tira y `translateX(-50%)`.  
- ⚠️ **Nunca llamar hooks (`usePop`, etc.) dentro de `{condición && …}`**: precalcularlos arriba del componente.  
- ⚠️ **Videos dentro de la composición:** hardlinks en `public/`, no symlinks (Remotion devuelve 404).  
- **Memoria:** 3 `OffthreadVideo` ≈ 4 GB. No correr whisper ni encodes en paralelo. `--offthreadvideo-cache-size-in-bytes=800000000`, `--concurrency=2`, lanzar con `setsid nohup` (el timeout de Bash mata a los hijos). Para corregir un tramo: `--frames=a-b` y empalmar con ffmpeg.  
- ⚠️ Nunca `pkill -f <nombre>` (mata la propia shell): matar por PID.  
- **Transcripción:** whisper-small desde npm (`@skillninja/shortmovie-telop-model-p0..p3` o `sts-whisper-small` \+ `@huggingface/transformers`), porque HuggingFace está bloqueado. Timestamps por palabra; suelen llegar 0,3–0,4 s tarde → corregir con la envolvente de energía. Si alucina (repite frases), ese tramo no se usa.  
- **Cortes por pausas:** `silencedetect` a −38 dB \+ whisper, con el criterio de 4.1.  
- ⚠️ **Texto cortado por su máscara** (Aldana, 21/12/2026): los clips de webinar de diciembre cortaban la j de «viajeros» y las p de «Anticiparse». La máscara de entrada va con `clipPath: inset(-18% -6% -34% -6%)`, en porcentaje del propio bloque y con un recorrido de unos 150 %; nunca `overflow: hidden` con padding en `em` del padre.  
- ⚠️ **Render a 2× sin memoria:** renderizar por tramos (210 cuadros, o el video en 4 partes), `--concurrency=2`, caché de 200–400 MB, y unir **re-encodeando**. Los empalmes de corrección se hacen a 1080, no a 4K.  
- **Fuente embebida:** si el render se cuelga cargando Work Sans, incluirla en base64 dentro del CSS.  
- **Código de las piezas aprobadas** («El problema, en video», clips de webinar, caso Ghilén, VR, Colombia Expo): en el repo de Aldana (ver «Biblioteca de archivos»), para partir de ahí y no reinventar.

---

## 7\. Audio

### 7.1 Niveles

| Pieza | Voz | Música | SFX |
| :---- | :---- | :---- | :---- |
| Reels de producto | −17 LUFS | **−27 LUFS** (\~10 dB debajo) | −5 dB |
| Clips de webinar | −16 LUFS | **−38 LUFS** (\~22 dB debajo) | — |
| Noti (sobre su edición) | la suya | la suya | volumen 0,3 (\~15 dB debajo de la voz) |
| Placas sueltas | — | sin música | con SFX |

Limitador a −1 dBTP. Mezcla con `amix normalize=0` \+ `alimiter`. Fade-out de música 1,7 s. Integrado final ≈ −15,5 a −17 LUFS.

**La voz siempre por encima de todo.** Antes de mezclar: `highpass` a 80 Hz y compresión suave (umbral −20 dB, ratio 2,5–3). Medir voz, música y SFX por separado y después la mezcla.

Valores usados en piezas entregadas, como referencia:

| Pieza | Voz | Música | SFX |
| :---- | :---- | :---- | :---- |
| Reel «El nuevo PMS» (03/12) | −17 | −27 | −5 dB |
| UGC Vacation Rentals (27/11) | −16 | −27 | −7 dB |
| Serie Pxsol IA | −16 | −27 | −23,5 LUFS |
| Agencias v3 (06/11) | −15,5 | −25,8 | −25,5 LUFS |
| Perfiles de negocio (10/12) | — | −27 | — |

La música sube 5–6 dB cuando termina la voz (cierre) y también en los huecos sin voz.

### 7.2 SFX

Cada entrada, pop, clic, contador y corte lleva su efecto, generado por pieza. Nunca tapan la voz.

| Gesto en pantalla | Efecto | Cuándo entra |
| :---- | :---- | :---- |
| Corte de cámara a animación | `whoosh` \+ `impact` | whoosh 0,25 s antes, impact 0,02 s después |
| Vuelta a cámara | `whoosh` | 0,3 s antes |
| Entra una tarjeta o píldora | `pop` (variar la nota) | en el cuadro de entrada |
| Entra una pantalla | `swipe` \+ `pop` | swipe en el corte, pop 0,02 s después |
| Se desliza un texto o panel | `swish` | 0,05 s antes |
| Clic del cursor | `click` | en el cuadro del clic |
| Lista, contador o barrido | `tick` por ítem | cada 0,3 s aprox. |
| Tipeo | tecla suave | por carácter, sin repetir siempre el mismo sonido |
| Dato confirmado, aviso | `ding` | con el estado nuevo |
| Error, dato que se borra | `glitch` | en el cambio |
| Antes de una revelación | `riser` | termina en el corte |
| Logo del cierre | `whoosh` \+ `impact` \+ `chord` | con la entrada del logo |

- **Máximo un efecto protagonista por gesto**, y separar los efectos de una serie al menos 8 cuadros.
- Que suene a diseño de sonido: redondo, corto y discreto. Criterio completo en `VIDEOS.md` §4.
- Los gags (redoble, scratch, ladrido, boing) son solo para el Noti interno.
- Los tiempos salen del código de la animación. Si cambia el corte, se vuelven a generar.
- Código listo para usar: Anexo A.

### 7.3 Música

Los MP3 no están en el repo: se piden a Lisandro o a Marketing. Antes de publicar, verificar licencia y créditos según `VIDEOS.md` §4.

**Sincronizar el drop:** inicio del tema = segundo del drop − segundo del corte. Con «Mr. Time» (drop 12,43 s) y un corte a los 3,40 s, el tema arranca en 9,03 s.

| Canción | Tempo | Puntos útiles |
| :---- | :---- | :---- |
| «Mr. Time» | 152 bpm | drop 12,43 s · vuelve 74,32 s |
| «Blank Screen» | 129 bpm | alta 19,8 s · vuelve 98,95 s |
| «Robot» | 129 bpm | cambios de frase 38,03 s · 63,83 s |
| «Technology Music · Corporate Background» | — | drop 18,89 s |

Inicios ya usados: «Midnight Motion» 28,57 y 32,16 s · «Digital Horizon» 8,47 y 14,1 s · «Parallel Lines» 13,0 s · «Chill Electronic Ambient» 4,83 s · «Música Corporativo» 8,7 y 14,4 s. También: Timelapse, Drive On, Technology Corporate, Technology Science.

Rotar entre videos de una misma serie, y usar un tema distinto en cada versión de un mismo video.

### 7.4 Voz en off generada con IA

El texto para el generador va escrito **como suena**: «Pécsol» por PXSOL, «Google Bisnes Profail» por Google Business Profile. Esa grafía nunca aparece en pantalla ni en los subtítulos. Escuchar la voz completa antes de animar.

---

## 8\. Export y entrega

- **Todo lo que sale en h.264 se renderiza a 2× y se baja** con lanczos (evita bandeo en texto chico y rojos). Verificar con `ffprobe`: medida correcta y sin `rotation`.  
- **Color:** receta obligatoria en **R10** (PNG + BT.709 en Remotion, matriz y etiquetas BT.709 en ffmpeg, verificación con `ffprobe` y medición del rojo). Sin eso el MP4 sale en BT.601 sin etiquetar y el rojo se satura en pantalla. Los MP4 exportados de Figma pasan por la misma conversión.
- **Reels de producto:** 2160×3840, 30 fps, H.264 2-pass 5 Mbps \+ AAC 192k (\~16 MB).  
- **Videos largos verticales / clips:** 1080×1920, 30 fps, 2–2,8 Mbps para quedar \< 30 MB.  
- **Horizontal (Noti, onboarding):** 1920×1080, 30 fps, x264 CRF 18, AAC 256k.  
- **Alfa:** QuickTime Animation (`-c:v qtrle -pix_fmt argb -vendor apl0`). WebM VP9 no lo lee CapCut; PNG en MOV lo rechaza Windows; ProRes 4444 pesa 3×. Verificar el alfa **a mitad de animación**, no en el frame 0\. Que no abra en el reproductor de Windows es normal.  
- **Límites de transferencia:** 20–30 MB por archivo hacia la compu de edición, 30 MB al chat, 400 MB para subir desde la compu (pedir el material en partes). Piezas alfa pesadas se parten en `_PARTE_A`, `_B`… cortando en medio de un movimiento continuo.  
- **Nombres de entrega:** `<PRODUCTO> - editado.mp4` · `<nombre> - clip.mp4` · carpeta `Noti-PXSOL <fecha> - motion`.  
- Con el video completo, entregar también un `_TIMECODES.txt`.

---

## 9\. Checklist antes de entregar

**Reglamento (R1–R12)**

- [ ] ¿Medida y fps correctos, render a 2× y bajado con lanczos? (R1)  
- [ ] ¿Un still por escena con la zona útil dibujada, y nada la toca? (R2)  
- [ ] ¿Logo oficial PXSOL visible y quieto en todas las escenas, 200 px, en su posición, y el grande en el cierre? (R3)  
- [ ] ¿Oscuro = `#000000`? ¿Claro = paper con un solo wash al 42–48 %, alternando rosa y celeste? ¿Ningún otro gradiente, glow ni viñeteado? (R4)  
- [ ] ¿Titulares Work Sans 600, tracking −0,03 em? ¿Nada en Bold? ¿Light con itálica solo en algún detalle, nunca como predeterminado? ¿Open Sans solo dentro de la UI simulada? (R5)  
- [ ] ¿Énfasis = segunda parte en rojo, mismo peso, solo sobre claro? ¿Nada rojo fino sobre negro? ¿Ningún color de marca con opacidad o fundido? (R6)  
- [ ] ¿Vertical centrado en x 540 y repartido entre y 288 y 1420? ¿Horizontal con el título centrado sobre la pantalla o en estilo hero? (R7)  
- [ ] ¿Ningún recurso se superpone con otro en ningún cuadro, con 24 px de aire como mínimo? (R7)  
- [ ] ¿Ningún botón, campo o etiqueta cortado, encimado, ilegible en celular o con el texto partido? En onboarding, ¿se eligió el formato antes de grabar? (R1, R7)  
- [ ] ¿Entradas por traslación o máscara al 100 %, un efecto por vez, fondo quieto? (R8)  
- [ ] ¿Copy neutro, caja normal, PXSOL como logo y no como texto? (R9)  
- [ ] ¿`ffprobe`: `yuv420p`, `tv`, `bt709` en matriz, transferencia y primarios, sin rotación? ¿La píldora roja mide ≈ 210/10/17? (R10)  
- [ ] ¿Voz por encima de música y SFX, fade-out de 1,7 s? (R11)  
- [ ] ¿Hoja de contactos a 1 fps revisada? (R12)

**Marca y contenido**

- [ ] ¿La X aparece en algún lugar fuera del logo?  
- [ ] ¿Mayúsculas forzadas?  
- [ ] ¿Ícono oficial o marcado como provisorio? ¿Logos de terceros tal cual vienen?  
- [ ] ¿Cifras inventadas sin declarar como ilustrativas? ¿Datos reales de clientes en una pantalla?  
- [ ] ¿Copy en el registro correcto para esa pieza? ¿El overlay del hook copia lo que dijo?

**Edición**

- [ ] ¿Arranques falsos fuera (revisado a oído y por envolvente)?  
- [ ] ¿Caras y logo de la remera libres?  
- [ ] ¿La voz suena continua, sin pausas naturales comidas? (4.1)  
- [ ] ¿Ninguna animación ralentizada y cada texto con su tiempo de lectura? (4.1)  
- [ ] ¿Subtítulos sin tapar la cara y nombres bien escritos? (4.2)  
- [ ] ¿Cada gesto tiene su SFX, en el cuadro justo y por debajo de la voz? (7.2)  
- [ ] ¿Cada texto entra con su palabra? ¿El drop cae en el corte hook → animaciones?

**Técnica**

- [ ] ¿Render con `--gl=angle` y sin fantasmas entre cuadros?  
- [ ] ¿Un cuadro con zoom de cada texto grande, sin letras cortadas (j, g, p, q, y)? (6)  
- [ ] ¿Alfa verificado a mitad de la pieza?  
- [ ] ¿Peso dentro del límite de transferencia?  
- [ ] ¿Se tocó solo el clip corregido?

**Circuito**

- Sofi aprueba toda pieza antes de publicar. Una pieza aprobada no se edita: se clona.
- [ ] ¿La pieza nueva quedó en el repo de Aldana con su detalle técnico, y sus imágenes reutilizables en «Kit de video y diseño PXSOL» de Archivos?

---

## Anexo A · Código de SFX y mezcla (22/12/2026)

Necesita Python con `numpy` y `ffmpeg`. Sintetiza los efectos, así que no hay licencias que revisar.

**1. `kit_sfx.py`: los efectos**

```python
import numpy as np, wave
SR = 48000
rng = np.random.default_rng(11)
T = lambda d: np.arange(int(SR * d)) / SR

def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)

def band(n, f0, f1):
    X = np.fft.rfft(rng.standard_normal(n)); fr = np.fft.rfftfreq(n, 1 / SR)
    X[(fr < f0) | (fr > f1)] = 0
    x = np.fft.irfft(X, n)
    return x / (np.abs(x).max() + 1e-9)

def sweep(d, f0, f1, shape):
    n = int(SR * d); out = np.zeros(n); seg = int(SR * 0.02)
    for i in range(0, n, seg):
        f = f0 + (f1 - f0) * i / n; m = min(seg, n - i)
        out[i:i + m] = band(m, max(40, f * 0.6), f * 1.6)[:m]
    return out * shape(np.linspace(0, 1, n))

def swish(): return sweep(0.30, 2500, 7000, lambda p: np.sin(np.pi * p) ** 2) * 0.45
def swipe(): return sweep(0.17, 3000, 9000, lambda p: np.sin(np.pi * p) ** 1.5) * 0.35
def whoosh(): return sweep(0.50, 200, 1800, lambda p: np.sin(np.pi * p ** 0.7) ** 2) * 0.6
def riser(): return sweep(0.60, 400, 6000, lambda p: p ** 2) * 0.4
def impact():
    t = T(0.45)
    body = np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-t / 0.05)) / SR) * env(len(t), 0.001, 0.14)
    return (body + band(len(t), 800, 5000) * env(len(t), 0.0005, 0.02) * 0.5) * 0.9
def pop(f=880):
    t = T(0.14); fr = f * (1 + 0.6 * np.exp(-t / 0.01))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * env(len(t), 0.001, 0.04) * 0.6
def tick():
    n = int(SR * 0.03); return band(n, 2500, 8000) * env(n, 0.0005, 0.006) * 0.3
def click():
    n = int(SR * 0.05)
    return (band(n, 1200, 6000) * env(n, 0.0005, 0.008)
            + np.sin(2 * np.pi * 1800 * np.arange(n) / SR) * env(n, 0.0005, 0.01) * 0.4) * 0.6
def ding(f=1320):
    t = T(1.0)
    x = sum(a * np.sin(2 * np.pi * f * m * t) for m, a in [(1, 1), (2.01, 0.35), (3.0, 0.12)])
    return x * env(len(t), 0.002, 0.28) * 0.42
def chord():
    t = T(1.8)
    x = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) for f in [523.25, 659.25, 783.99, 1046.5])
    return x * env(len(t), 0.01, 0.55) * 0.22
def glitch():
    n = int(SR * 0.22); x = band(n, 300, 9000) * 0.5
    return x * (np.floor(np.arange(n) / (SR * 0.018)) % 2) * env(n, 0.001, 0.12)

KIT = dict(swish=swish, swipe=swipe, whoosh=whoosh, impact=impact, pop=pop, tick=tick,
           click=click, ding=ding, chord=chord, glitch=glitch)

def render(eventos, dur, path):
    """eventos = [(segundo, 'nombre', volumen opcional), ...]"""
    out = np.zeros(int(SR * (dur + 2)))
    for t, k, *g in eventos:
        if k == 'riser':
            s = riser(); t = t - len(s) / SR + 0.1   # termina en el corte
        else:
            s = KIT[k]()
        i = max(0, int(t * SR)); s = s[:len(out) - i]
        out[i:i + len(s)] += s * (g[0] if g else 1)
    out = np.tanh(out[:int(SR * dur)] * 1.4) / np.tanh(1.4)
    out = out / (np.abs(out).max() + 1e-9) * 10 ** (-9 / 20)
    pcm = (np.stack([out, out], 1) * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
```

**2. `cues.py`: qué suena y cuándo** (en segundos del video final; ejemplo)

```python
from kit_sfx import render
corte = 3.4
render([(corte - 0.25, 'whoosh'), (corte + 0.02, 'impact'), (5.1, 'pop'), (6.8, 'click'),
        (9.0, 'swipe', 0.8), (11.9, 'riser'), (12.0, 'chord')], 15.0, 'sfx.wav')
```

**3. Mezcla: voz + SFX + música**

```bash
TOT=15.0      # duración total del video
FINVOZ=12.0   # segundo en que termina la voz (empieza el cierre)
INICIO=9.03   # desde dónde se corta el tema (ver 7.3)

ffmpeg -y -i voz_cruda.wav -af "highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-17:TP=-1.5:LRA=9,apad=whole_dur=$TOT" -ar 48000 -ac 2 voz.wav
ffmpeg -y -ss $INICIO -t $TOT -i tema.wav -af "loudnorm=I=-27:TP=-3,afade=t=in:d=0.3,volume='if(gte(t,$FINVOZ),1.9,1)':eval=frame,afade=t=out:st=$(echo "$TOT-1.7" | bc):d=1.7" -ar 48000 -ac 2 musica.wav
ffmpeg -y -i voz.wav -i sfx.wav -i musica.wav -filter_complex "[1]volume=-5dB[s];[0][s][2]amix=inputs=3:normalize=0:duration=first,atrim=0:$TOT,alimiter=limit=0.89:level=false" -ar 48000 mezcla.wav
ffmpeg -hide_banner -i mezcla.wav -af ebur128=peak=true -f null -    # medir LUFS y pico
```

---

*Si algo de este documento contradice una indicación directa de Sofi, gana Sofi. Si aparece una regla nueva, se agrega acá y se avisa a Aldana para que exista una sola versión.*
