# Playbooks Pxsol 2026 — compilado

**Qué es esto:** los cinco documentos de referencia de producción de Pxsol / Pxsol Agencias, unificados en un solo archivo para cargar como conocimiento de proyecto.
**Armado:** septiembre 2026.
**Fuente:** proyecto de diseño Pxsol 2026. Cada documento conserva su texto original completo, sin resumir ni editar.

## Cómo usar este archivo

Cargarlo como conocimiento de proyecto. Si se prefiere tener los documentos separados —para actualizar uno sin tocar los demás— los cinco archivos originales van también sueltos en la misma carpeta.

Los playbooks de motion son dos y se leen juntos: el v3 es el documento madre y el Addendum lo corrige y lo amplía. Ante una contradicción entre ambos, **manda el Addendum**.

## Índice

1. **Playbook de Motion — Pxsol · Pxsol Agencias (v3, septiembre 2026)** — Documento madre de motion: filosofía, modos, tres actos, catálogo de efectos, API de Figma Motion, export y conversión obligatoria antes de Nexus.
2. **Addendum al Playbook de Motion — Aprendizajes del carrusel Rutinas (agosto 2026)** — Correcciones y agregados al playbook de motion salidos de la producción de los 16 slides animados de Rutinas · Pxsol IA.
3. **Adenda de diseño — Pxsol (septiembre 2026)** — Tipografía, fotos y máscaras, prompts de generación, profundidad, continuidad en carruseles, formatos de Instagram, trampas de scripting en Figma y proceso.
4. **Adenda de imprenta — Pxsol (septiembre 2026)** — Medidas Figma→mm, handoff a Illustrator, CMYK, verificación con separaciones, exportación final, resolución, roll ups, totebags y logos de terceros.
5. **Colores por producto — Pxsol (agosto 2026)** — Tabla de color por producto con HEX y RGB, más notas del sistema de marca.

---



<!-- ═══════════ DOCUMENTO 1 DE 5 · playbook-motion-pxsol-v3.md ═══════════ -->

# Playbook de Motion — Pxsol · Pxsol Agencias

**Versión:** v3 · septiembre 2026
**Reemplaza a:** todas las versiones anteriores del playbook de motion
**Novedades:** conversión obligatoria de MP4 antes de subir a Nexus (§12.2), loop sin actos para portadas automáticas (§2.4), y clonado de piezas animadas para entrega (§11.6).

---

## 1. Filosofía

**El movimiento sostenido es lumínico, no posicional.**

Los elementos entran, se quedan **absolutamente quietos**, y se van. Durante toda la fase de vida no se mueve nada de lugar: lo que cambia es la luz. Barridos de brillo, glows que se encienden, sombras que se abren y se hunden, contornos que pulsan.

La flotación constante —elementos derivando ±5 px en bucle— **se lee como amateur**: desalinea la composición, compite con la lectura y no aporta información. La luz da vida sin mover nada, y como no toca posiciones, es imposible que rompa una alineación.

**Hay tres excepciones, y solo tres.** Están en §8.

---

## 2. Los modos de motion

Antes de animar hay que saber qué se está haciendo, porque las reglas cambian.

### 2.1 Modo pauta y difusión

La pieza es un **aviso**. El movimiento existe para frenar el scroll y jerarquizar la lectura. Los efectos son **decorativos y programados**: ocurren en momentos fijos del loop porque tienen que ocurrir, no porque algo los dispare.

### 2.2 Modo interfaz — para landing y assets de producto

La pieza es una **demostración de software**. El movimiento existe para mostrar cómo se comporta el producto. Los efectos son **consecuencias de eventos**: el barrido del botón no ocurre a los 3,4 s porque toca, ocurre **porque el cursor entró en hover**.

En modo interfaz el CTA tiene estados reales (§6), los efectos se disparan por interacción, puede haber cursor (§7), y el objeto protagonista tiene entrada (§8.3).

### 2.3 Duraciones, y quién define el tipo de archivo

| Destino | Loop |
|---|---|
| Pauta | **12 s** |
| Difusión | **10 s** |
| Carrusel (placas) | **8 s** |
| Hero de landing, se ve una vez | **12 s**, dos ciclos de hover |
| Asset de landing en loop permanente | **8 s**, un solo ciclo de hover |

**El tipo de archivo lo define la plataforma de publicación, no la placa.**

**Nexus exige que todas las piezas de un carrusel sean del mismo tipo: o todas video o todas foto.** Si el carrusel se publica por Nexus, va **entero en MP4 y la portada también se anima**, con el mismo loop que las placas internas.

La regla de portada estática en PNG **solo aplica cuando se publica manualmente** y se pueden mezclar tipos. **Antes de animar o no una portada, confirmar por dónde se publica.**

Stories: **siempre** motion.

### 2.4 Loop sin actos — cuando la portada la toma la plataforma

Si la plataforma extrae la portada automáticamente del primer cuadro, **el loop no puede tener actos de entrada ni de salida**. Con entrada, el cuadro cero está vacío y la portada sale rota.

En ese caso se anima **solo la fase de vida**:

- Todos los elementos arrancan en `opacity 1`, en su posición final y con `SCALE_XY` en 1.
- La primera y la última clave de cada pista valen exactamente lo mismo.
- Solo hay glows, barridos y latidos mínimos de escala, siempre de ida y vuelta.

```js
// toda pista abre y cierra en el estado de reposo
{ timelinePosition: 0,  value: F(0) }
{ timelinePosition: 1.6, value: F(0) }
{ timelinePosition: 2.3, easing: INOUT, value: F(22) }
{ timelinePosition: 3.3, easing: INOUT, value: F(0) }
{ timelinePosition: D,  value: F(0) }
```

**Ventaja lateral:** el cuadro cero es la pieza completa, así que sirve como PNG estático sin mantener un segundo archivo.

---

## 3. Estructura en tres actos

Referencia sobre 12 s. Para 10 s y 8 s se comprime proporcionalmente la fase de vida, nunca la entrada.

| Acto | Ventana | Qué pasa |
|---|---|---|
| **1 · Entrada** | 0 → 2,3 s | escalonada, por jerarquía |
| **2 · Vida** | 2,3 → 10,1 s | solo luz, o eventos de interfaz |
| **3 · Cierre y salida** | 10,1 → 12,0 s | latido y salida en orden inverso |

**La información no se hace esperar.** A los 2,3 s ya está todo leído, incluido el CTA.

---

## 4. Entrada escalonada

| Elemento | in | asienta | gesto |
|---|---|---|---|
| Panel de vidrio | 0,05 | 0,78 | escala 0,968 → 1 con resorte |
| Logo | 0,10 | 0,70 | baja 26 px |
| Eyebrow pill | 0,34 | 0,94 | entra lateral 44 px |
| Objeto protagonista | 0,30 | 1,20 | sube 28 px + escala 0,975 → 1 |
| Titular L1 | 0,52 | 1,12 | sube 30 px |
| Titular L2 | 0,66 | 1,26 | sube 30 px |
| Resalte | 0,80 | 1,35 | escala 0,90 → 1 con resorte |
| Bajada | 1,02 | 1,62 | sube 22 px |
| CTA | 1,20 | 1,85 | sube 20 + escala 0,88 → 1 |
| Pruebas (barras, recortes, azulejos) | 1,30–1,40 | 2,00–2,10 | suben 30–46 px |
| Fragmento de UI | 1,70 | 2,30 | sube 28 px |
| Cursor | 3,20 | 4,20 | viaja desde una esquina |

Entre líneas de un mismo bloque, **0,14 s**. Datos en lista, **80–90 ms**. Azulejos en grilla, **90 ms**. Tarjetas anchas apiladas, **160 ms**.

**Reglas de dirección:**

- **En composiciones centradas no hay entradas laterales.** Todo vertical y escala.
- **La dirección puede llevar significado.** Cuando el eyebrow y el logo comparten banda superior, cada uno entra desde su propio lado.
- **Cuando hay panel de vidrio, el panel entra primero** y el contenido adentro después.
- **En difusión el titular entra antes del eyebrow**: el gancho es la frase. El logo entra último.
- **En un testimonio la persona entra antes que sus palabras:** índice, retrato, cita, firma.
- **En una pieza con recorte, la persona entra primero de todo.**

**El recorrido se reduce al 60% en formato 1.91:1.**

---

## 5. Vida — catálogo de efectos lumínicos

### 5.1 Agenda tipo en modo pauta (12 s)

| Momento | Efecto |
|---|---|
| 2,6 s | barrido sobre el resalte |
| 3,2 s | glow y encendido de contorno en la pill |
| 3,4 s | barrido de luz sobre el CTA |
| 3,4 s + 160 ms por ítem | glow en cascada sobre grilla de azulejos |
| 4,2 s | primer press del CTA |
| 4,2–4,6 s | glow rojo en fragmento de alerta |
| 5,0 s | barrido sobre la barra del dato clave |
| 7,4 s | segundo barrido sobre el resalte |
| 8,2 s | segundo press del CTA |
| 8,6 s | segundo barrido sobre el CTA |
| 10,28 s | latido del CTA |

**Nunca dos efectos en el mismo instante.**

### 5.2 Barrido de brillo (shimmer)

```js
// dentro del contenedor, con clipsContent = true
ancho = alto_host × 1.1 ; alto = alto_host × 2.6 ; rotation = -18
fill GRADIENT_LINEAR horizontal, tres stops: a:0 → a:PICO → a:0
posición inicial: x = -ancho - 40, y = -(alto - alto_host) / 2
// viaje = ancho_host + ancho_franja + 120
TRANSLATION_X:  t: 0 → t+0.95: viaje (EASE_IN_AND_OUT) → t+0.96: 0 (HOLD)
```

El `HOLD` devuelve la franja al inicio de golpe mientras está fuera del recorte: **el reset es invisible.**

| Superficie | Franja | Pico |
|---|---|---|
| Caja blanca | **sombra** negra | a: 0,13 |
| Botón azul, modo pauta | luz blanca | a: 0,34 |
| Botón azul, modo interfaz | luz blanca | a: 0,38 |
| Barra de dato azul | luz blanca | a: 0,40 |
| Tarjeta glass sobre navy | luz blanca | a: 0,20–0,22 |
| Foto oscura | luz blanca | a: 0,20 |
| Fragmento blanco de alerta | sombra negra | a: 0,10 |

**Sobre blanco puro un brillo no tiene a dónde ir:** ahí el barrido es de sombra.

### 5.3 Glow

```
DROP_SHADOW del color, offset 0,0, radius 0 en reposo
RADIUS: 0 → 18–26 → 0 en 1,6 s
```

| Elemento | Color |
|---|---|
| Pill con contorno, fondo oscuro | blanco a:0,45–0,5 |
| Pill sólida sobre fondo claro | azul `#0064C8` a:0,42–0,5 |
| Azulejos y tarjetas | blanco a:0,30–0,34 |
| Chip de descuento | azul a:0,45 |
| Fragmento de alerta | rojo `#D20A11` a:0,5 |
| Logo de cierre en difusión | blanco a:0,45 |

**La pill transparente no admite barrido interno**, se enciende: glow exterior más pulso del color del contorno de a:0,55 a a:1.

### 5.4 Press del CTA en modo pauta

```
Escala: 1 → 0,955 → 1  (release con spring bounce 0,28)
Sombra: radius 20 → 5 → 20   ← esto da la sensación de tacto
Ripple: elipse blanca, escala 0,18 → 3,4, opacidad 0 → 0,32 → 0
```

### 5.5 Latido de cierre

El CTA escala a 1,035 y vuelve, entre 10,10 y 10,60.

---

## 6. Estados del CTA en modo interfaz

**La sombra es la protagonista**: al levantarse se abre, al hacer clic se hunde.

| Estado | Y | Escala | Sombra radius |
|---|---|---|---|
| Reposo | 0 | 1 | 26 |
| **Hover** | −6 | 1,022 | **48** |
| **Press** | −1 | 0,982 | **10** |
| Release | −6 | 1,022 | 48 |
| Vuelta a reposo | 0 | 1 | 26 |

```
3,95 → 4,25   entra en hover        (EASE_OUT)
4,20 → 5,00   barrido de luz, disparado por el hover
4,85 → 4,99   press                (EASE_IN)
4,99 → 5,20   release              (SPRING bounce 0,26)
5,20 → 5,90   vuelve a reposo      (EASE_IN_AND_OUT)
8,10 → 9,30   segundo ciclo de hover, sin click
```

**El barrido se dispara por el hover, no por reloj.** Y va **un ciclo con click y uno sin**: repetir el click se lee como bug.

---

## 7. Coreografía de cursor

```
Puntero, altura = 1,35 × altura del CTA
fill #1A1A1A con contorno blanco 2,2 sobre fondo claro; invertido sobre oscuro
DROP_SHADOW rgba(15,33,56,0.28) offset 2,5 radius 12
El VÉRTICE apoya al 60% del ancho y 50% del alto del botón
```

```
3,20   aparece a 300 px en X y 180 en Y del destino, opacidad 0
3,55   opacidad 1
4,20   llega al botón            (EASE_IN_AND_OUT, ~1 s de viaje)
4,99   clic: empuja +3 px en X y +4 en Y
5,20   vuelve                    (EASE_OUT)
6,05   se retira
7,90   segunda pasada, más rápida (0,55 s)
9,62   se va
```

- **El cursor no se contrae al hacer clic.**
- **La dirección de entrada se calcula:** nunca desde el borde más cercano.
- **Cuelga del frame, nunca de un contenedor con `clipsContent`.**
- **La segunda pasada es más rápida.**

---

## 8. Qué NO se anima, y las tres excepciones

**Fondo, degradados, blobs, velos, difuminados, máscaras, bandas de foto, fotos de fondo y mockups de dispositivo. Cero keyframes.**

### 8.1 Excepción — cambio de estado del fondo

Solo cuando es narrativo y está pedido. **Aun así la foto no se mueve un píxel.** Se resuelve con capas de luz sobre la foto, nunca con dos fotos.

```
VELO   0: 0,62 → 2,5: 0,62 → 4,2: 0,30
LUZ    2,40: 0 → 2,62: 0,55 → 2,76: 0,30 → 3,02: 0,86 → 4,20: 1
```

El titileo es lo que hace la diferencia. **Y la legibilidad no se anima.**

### 8.2 Excepción — afordancia de gesto

Un elemento puede desplazarse si el desplazamiento **es la acción que se le pide al usuario**. El chevron empuja 16 px tres veces por loop, con glow simultáneo.

### 8.3 Excepción — el objeto es el contenido

La regla de no animar fotos existe **para cuando la foto es fondo**. Cuando el objeto es protagonista —bodegón, recorte, asset de marca— **tiene entrada**:

```
OPACITY   0 → 1            entre 0,30 y 1,10
TRANSLATION_Y  28 → 0      entre 0,30 y 1,20  (EASE_OUT)
SCALE_XY  0,975 → 1        entre 0,30 y 1,30  (SPRING bounce 0,26)
```

**Y después queda absolutamente quieto.**

### 8.4 En carrusel, lo que cruza un corte va estático

Si cada mitad hace su propia entrada, el ojo las lee como **dos objetos distintos**. Aplica a mockups partidos, bandas de foto **y comillas tipográficas gigantes**.

---

## 9. Salida y cierre del loop

El loop cierra sin salto solo si **el estado en `t = duración` es idéntico al de `t = 0`**.

Salida **en orden inverso al de entrada**, cada uno en ~0,45 s.

| Elemento | sale (loop de 12 s) |
|---|---|
| CTA | 10,55 |
| Resalte | 10,65 |
| Bajada | 10,75 |
| Titular L2 | 10,85 |
| Titular L1 | 10,95 |
| Objeto protagonista | 10,95 |
| Eyebrow | 11,05 |
| Logo | 11,15 |
| Panel de vidrio | 11,20 |

**Todas las escalas terminan en 1.**

---

## 10. Casos particulares

**Conversaciones de WhatsApp.** El orden de entrada = el orden de las horas. Misma hora 0,2–0,4 s, salto de minutos 0,8–1,2 s. **El silencio es un recurso.** Cada mensaje se agrupa: burbuja, texto y hora son tres nodos.

**Piezas de dato.** El barrido va sobre el elemento que carga la cifra que importa, no sobre todos.

**Grillas de azulejos o chips.** Cascada de 90 ms y glow desfasado 160 ms por ítem, como una onda.

**Tarjetas apiladas.** Barrido propio por tarjeta desfasado 450–500 ms: la luz recorre el bloque de arriba abajo.

**Fragmentos de alerta.** Entrada última, glow del color del estado dos veces por loop. **Parpadea, no vibra.**

---

## 11. API de Figma Motion

Siempre `skillNames: "figma-use,figma-use-motion"`.

### 11.1 Campos

| Campo | Tipo | Se compone |
|---|---|---|
| `OPACITY` | FLOAT 0-1 | absoluto |
| `TRANSLATION_X` · `TRANSLATION_Y` | FLOAT px | **aditivo**, neutro 0 |
| `SCALE_XY` | **VECTOR** `{x,y}` | **multiplicativo**, neutro 1 |
| `ROTATION` | FLOAT grados | aditivo |
| `STROKE_WEIGHT` · `CORNER_RADIUS` | FLOAT px | absoluto |

`SCALE_XY` **requiere VECTOR**. Pasarle FLOAT falla en silencio.

### 11.2 Descriptores de pista

```js
{ type: 'PROPERTY', name: 'TRANSLATION_Y' }
{ type: 'INDEXED_ITEM', collection: 'effects', index: 0, field: 'RADIUS' }  // lleva field
{ type: 'INDEXED_ITEM', collection: 'strokes', index: 0 }                   // NO lleva field
```

En la **tarjeta glass** el effect 0 es blur y el 1 sombra; en el **CTA** el 0 es sombra.

### 11.3 Easings

`LINEAR` · `EASE_IN` · `EASE_OUT` · `EASE_IN_AND_OUT` · `EASE_IN_BACK` · `EASE_OUT_BACK` · `EASE_IN_AND_OUT_BACK` · `GENTLE` · `QUICK` · `BOUNCY` · `SLOW` · `HOLD` · `CUSTOM_CUBIC_BEZIER` · `CUSTOM_SPRING`

**Nunca `EASE_IN_OUT`.** No existe.

```js
{ type: 'CUSTOM_SPRING', easingFunctionSpring: { bounce: 0.28 } }
```
0,18 se asienta apenas · **0,26 release de interfaz** · 0,28 pop de CTA · 0,38 rebote marcado.

### 11.4 Esqueleto de trabajo

```js
const DUR = 12;
const P = (name) => ({ type: 'PROPERTY', name });
const F = (v) => ({ type: 'FLOAT', value: v });
const V = (s) => ({ type: 'VECTOR', value: { x: s, y: s } });

// EL TIMELINE PRIMERO, si no se recortan los keyframes que pasan de 2 s
const ancla = panel || contenido || titular;
const [tl] = ancla.timelines;
if (tl) ancla.setTimelineDuration(tl.id, DUR);
```

### 11.5 Reglas duras

- **Nunca animar el frame de primer nivel.**
- **Un campo, una pista.**
- **Antes de reanimar, limpiar:** borrar keyframes y eliminar los shimmer previos por nombre, o se acumulan franjas invisibles.
- Para quitar motion de un clon: `findAll(() => true)` y `manualKeyframeTracks = {}` en cada descendiente.
- **Texto con estilos mezclados rompe el export MP4.**
- **`get_screenshot` muestra solo el estado de reposo.**

### 11.6 Clonar piezas animadas para entrega

**Al clonar un frame animado el timeline se resetea a 2 s.** Hay que leer la duración original antes de clonar y restituirla **en el mismo bloque de ejecución**:

```js
const anclaSrc = src.children.find(c => c.timelines && c.timelines.length);
const dur = anclaSrc ? anclaSrc.timelines[0].duration : 10;

const f = src.clone();
f.rescale(0.75);

const ancla = f.children.find(c => c.timelines && c.timelines.length);
if (ancla) ancla.setTimelineDuration(ancla.timelines[0].id, dur);
```

**`rescale` no escala los valores de los keyframes.** Un recorrido de 30 px sigue siendo de 30 px en un lienzo más chico, así que el gesto se ve proporcionalmente más marcado. Entre 1,2× y 1× la diferencia es imperceptible; si la reducción fuera mayor, hay que reescribir los valores a mano.

---

## 12. Export y entrega

### 12.1 Export desde Figma

```
export_video: nodeId = el frame de primer nivel (no un hijo)
constraint  = { type: 'SCALE', value: 2 }
fps         = 30
quality     = 'high'
```

- **Al doble del tamaño real** cuando la plataforma lo permite: el h.264 sobre texto chico y degradados genera bandeo.
- **30 fps**, que es lo que recomienda Meta.
- **El link se muere.** Bajar el MP4 el mismo día.
- Para chequeos rápidos alcanza `WIDTH: 720`, `quality: 'medium'`.
- **Los MP4 no se exportan hasta después de la revisión de Marketing.**

### 12.2 Conversión obligatoria antes de subir a Nexus — PASO FIJO

**Figma guarda los videos verticales como archivos horizontales con una etiqueta de rotación de 90 grados.** Un story de 1440×2560 sale como un MP4 de **2560×1440 con `rotation=90`**.

Los reproductores honran la etiqueta y lo muestran vertical, así que **en la compu se ve bien**. Nexus e Instagram leen las dimensiones crudas del archivo, ignoran la etiqueta, y rechazan el video con el mensaje:

> *Video resolution is 2560x1440. Instagram stories require exactly 1080x1920.*

**Rehacer los frames en 1080×1920 no lo resuelve**: Figma le pone la misma etiqueta igual.

**La solución es re-encodear el MP4 horneando la rotación:**

```bash
ffmpeg -i entrada.mp4 \
  -vf "scale=1080:1920:flags=lanczos,format=yuv420p" \
  -metadata:s:v:0 rotate=0 \
  -c:v libx264 -crf 17 -preset slow -movflags +faststart -an \
  salida.mp4
```

**Verificar siempre antes de subir:**

```bash
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,duration \
  -show_entries stream_side_data=rotation \
  -of default=noprint_wrappers=1 archivo.mp4
```

Tiene que devolver `width=1080`, `height=1920` y **ninguna línea de `rotation`**.

**Efecto lateral bueno:** la conversión baja el peso de forma brutal —de 28 MB a 1,6— porque el export de Figma viene con bitrate muy alto que a Meta no le aporta nada.

**Medidas de destino:**

| Formato | Salida |
|---|---|
| Story y Reel | 1080 × 1920 |
| Feed 4:5 | 1080 × 1350 |
| Feed cuadrado | 1080 × 1080 |

---

## 13. División de trabajo

**El movimiento no se verifica por script.** Si el entorno no tiene acceso de red a `figma.com`, los MP4 exportados no se pueden bajar para revisar cuadro a cuadro: por script se verifican estructura, pistas, duraciones y estados de reposo por screenshot.

**Un MP4 ya exportado sí se puede inspeccionar y convertir.** Si un video da problemas en Nexus, se diagnostica con `ffprobe` y se convierte (§12.2).

**La validación visual del motion es siempre de Diseño**, en canvas.

**Marketing revisa antes de cualquier export de entrega.**

---

## 14. Checklist antes de cerrar una animación

1. ¿Definiste el modo? **Pauta y difusión** son efectos programados; **landing** son estados de interfaz.
2. **¿Confirmaste por dónde se publica?** Si el carrusel va por Nexus, la portada también se anima.
3. **¿La plataforma toma la portada automáticamente?** Entonces el loop va sin actos de entrada ni salida (§2.4).
4. ¿Todas las placas del carrusel son del mismo tipo de archivo?
5. ¿El estado en el último segundo es igual al del primero?
6. ¿Todas las escalas terminan en 1?
7. ¿El fondo está completamente quieto? ¿Y los velos, blurs, gradientes, fotos de fondo y mockups?
8. Si el fondo se anima, ¿es un cambio de estado narrativo pedido, y la foto sigue sin moverse un píxel?
9. ¿Hay algún elemento derivando de posición durante la vida? **No debería**, salvo afordancia de gesto.
10. Si el objeto protagonista tiene entrada, ¿queda absolutamente quieto después de asentar?
11. ¿Algún elemento que cruza un corte de carrusel está animado? ¿Y las comillas de continuidad?
12. ¿El movimiento sostenido es lumínico?
13. ¿Hay dos efectos disparándose en el mismo instante?
14. En modo interfaz: ¿la sombra del CTA se abre en hover y se hunde en el press?
15. En modo interfaz: ¿el barrido está disparado por el hover y no por reloj?
16. ¿El cursor hace el clic con un empujón, sin contraerse?
17. ¿Hay un solo ciclo con clic y el resto sin?
18. ¿Hay latido antes de cerrar el loop?
19. ¿La salida es en orden inverso a la entrada?
20. ¿El timeline se extendió antes de escribir los keyframes?
21. Si clonaste una pieza animada, ¿restituiste la duración en el mismo bloque?
22. ¿Cada campo tiene una sola pista?
23. ¿Limpiaste los keyframes y los shimmer previos antes de reanimar?
24. ¿Diseño validó el movimiento en canvas?
25. Exportar a 2×, 30 fps, calidad alta, y bajarlo a Drive el mismo día.
26. **¿Convertiste el MP4 con ffmpeg antes de subirlo a Nexus?** (§12.2)
27. **¿Verificaste con ffprobe que sea 1080×1920 sin etiqueta de rotación?**

---



<!-- ═══════════ DOCUMENTO 2 DE 5 · ADDENDUM_Playbook_Motion_Rutinas.md ═══════════ -->

# Addendum al Playbook de Motion — Aprendizajes del carrusel Rutinas

**Fecha:** agosto 2026
**Origen:** construcción de las Variantes A y B del carrusel Rutinas · Pxsol IA (16 slides animados)
**Cómo usarlo:** cada bloque indica si **corrige**, **amplía** o **agrega** una sección del playbook v2.

---

## 0. Dos errores que el playbook ya prevenía

Antes de lo nuevo, lo honesto: dos cosas que salieron mal en esta producción **ya estaban documentadas** y no se consultaron.

**El descriptor de pista.** El §11.2 dice textualmente que el campo es `{ type: 'PROPERTY', name: '...' }`. Se perdieron cinco intentos de prueba y error redescubriéndolo pasando strings. **Leer el §11 antes de tocar la API de motion, siempre.**

**Todas las placas del mismo tipo de archivo.** El §14 punto 3 ya lo pide, y el punto 2 aclara que si el carrusel va por Nexus la portada también se anima. Se arrancó con la premisa equivocada de que la primera placa va estática, y hubo que replantear la estructura a mitad de camino.

> Regla de proceso: antes de animar, leer §11 y §14 completos. No son referencia opcional.

---

## 1. `baseValue` es el estado de modo diseño

**Amplía §11.2 y §11.4** — el esqueleto del playbook no menciona `baseValue`, y es lo que decide qué se ve cuando el timeline no corre.

Cada pista se escribe con dos partes:

```js
node.applyManualKeyframeTrack(
  { type: 'PROPERTY', name: 'OPACITY' },
  {
    baseValue: { type: 'FLOAT', value: 1 },   // ← lo que se ve en modo diseño
    keyframes: [ /* ... */ ]
  }
);
```

**`baseValue` tiene que ser el estado visible, no el inicial de la animación.**

Si se pone en 0 porque la animación arranca en 0, el resultado es que en canvas la placa aparece vacía: solo se ve el contenido al entrar en modo motion. Eso rompe la revisión: quien revisa abre el archivo y ve frames en blanco.

**El criterio correcto:**

| Campo | `baseValue` |
|---|---|
| `OPACITY` | `1` |
| `TRANSLATION_X` · `TRANSLATION_Y` | `0` |
| `SCALE_XY` | `1` (vector) |
| `WIDTH` de un clip de tipeo | el ancho **final**, con el texto completo |

Dicho de otra manera: **a simple vista se ve la placa terminada; el loop solo existe en modo motion.**

### Excepción inevitable: dos estados en un frame

Cuando un slide contiene dos estados superpuestos — por ejemplo un composer que transiciona a una pantalla de resultado — **solo uno puede estar visible en reposo.** No hay forma de mostrar los dos.

Decisión tomada: queda visible el estado que funciona como portada, y el segundo se deja en opacidad 0. Hay que avisarlo al entregar, porque en modo diseño ese slide se ve "incompleto" a propósito.

---

## 2. `WIDTH` es animable — el efecto de tipeo real

**Agrega a §11.1.** El playbook no lista `WIDTH` entre los campos, y sí funciona sobre frames.

Es la única forma de hacer un tipeo genuino, porque no se puede animar carácter por carácter:

```js
// 1. un frame que recorta, con el texto completo adentro
const clip = figma.createFrame();
clip.clipsContent = true;
clip.fills = [];
clip.resizeWithoutConstraints(anchoFinal, altoLinea);   // ancho final = estado de reposo

// 2. animar el ancho del clip, no el texto
clip.applyManualKeyframeTrack(
  { type: 'PROPERTY', name: 'WIDTH' },
  { baseValue: { type: 'FLOAT', value: anchoFinal },
    keyframes: [ K(1.7, 0), K(3.7, anchoFinal) ] }
);
```

**El cursor va aparte**, como un rectángulo rojo de 4px al que se le anima `TRANSLATION_X` de 0 al ancho final, con una pista de `OPACITY` en escalones para el parpadeo. Sincronizar los dos tiempos: si el cursor llega antes que el texto, se nota.

**Medir el ancho real del texto antes**, nunca estimarlo por cantidad de caracteres (ver §5).

---

## 3. Frames dentro de una Section sí tienen timeline

**Amplía §11.5.** El playbook dice "nunca animar el frame de primer nivel". Queda la duda de qué cuenta como primer nivel cuando el frame vive en una Section.

Verificado: **un frame hijo de una Section tiene su propio timeline**, y `timelines[0].id` coincide con el id del frame.

```js
const [tl] = frame.timelines;
frame.setTimelineDuration(tl.id, DUR);   // el id es obligatorio, no solo los segundos
```

Y `export_video` acepta ese frame como `nodeId` sin problema.

---

## 4. Limpiar keyframes: el método documentado falla

**Corrige §11.5.** El playbook indica poner `manualKeyframeTracks = {}` en cada descendiente, y está bien. Pero conviene saber por qué la otra vía no sirve:

```js
node.removeManualKeyframeTrack('OPACITY')            // ✗ falla: espera un objeto
node.removeManualKeyframeTrack({type:'PROPERTY', name:'OPACITY'})   // no probado
node.manualKeyframeTracks = {}                       // ✓ la que funciona
```

**Y un detalle que cuesta caro:** si el bucle de limpieza está dentro de un `try` que envuelve el `for` interno, el primer error aborta el nodo entero y el contador reporta 0 sin que nada se haya limpiado. Auditar después de limpiar, siempre:

```js
let quedan = 0;
for (const d of nodo.findAll(() => true)) {
  const t = d.manualKeyframeTracks;
  if (t && Object.keys(t).length) quedan++;
}
```

### Quitar el motion no alcanza para hacer una estática

Si se limpian los keyframes de un clon, las capas caen a su valor base. Si ese valor base es invisible, **la estática exporta el frame vacío.**

El procedimiento correcto para derivar una estática de una pieza animada:

1. Recorrer el frame **con motion** y leer cada pista de `OPACITY`
2. Tomar el valor **máximo** de sus keyframes — ese es el estado visible
3. Aplicarlo como `opacity` del nodo correspondiente en el clon
4. Recién entonces limpiar los keyframes del clon

Las traslaciones no se tocan: el valor 0 ya es la posición de reposo, que es la correcta.

---

## 5. Medir el texto antes de dibujar su cápsula

**Agrega a §11.5.** Fue el bug más repetido de toda la producción: pills y botones con el texto desbordado o recortado.

Estimar el ancho por cantidad de caracteres **no funciona** — falla distinto según el peso, el tamaño y si hay emoji.

```js
function medir(parent, texto, size, familia, estilo) {
  const t = figma.createText();
  t.fontName = { family: familia || 'Inter', style: estilo || 'Medium' };
  parent.appendChild(t);
  t.characters = texto;
  t.fontSize = size;
  t.textAutoResize = 'WIDTH_AND_HEIGHT';
  const w = t.width;
  t.remove();
  return Math.ceil(w);
}

const ancho = medir(f, 'Conocer al equipo en Hotelga 2026  →', 36, 'Work Sans', 'Medium') + 96;
```

**Los emoji miden distinto de lo que uno calcula.** El "⚡" de los pills de créditos rompió el ancho tres veces. Si un símbolo es decorativo, sacarlo y usar un vector.

**Y una consecuencia directa:** cuando la flecha del CTA cae a una segunda línea, no es un problema de la flecha — es que el botón es más angosto que su texto. Medir y sumar padding.

---

## 6. Cuatro trampas de construcción con la API de Figma

**Agrega a §11.5.**

**Orden Z = orden de hijos.** El primero es el de abajo. Para que una tarjeta quede detrás de sus textos, hay que **crear la tarjeta antes** que los textos. Reordenar después con `appendChild` funciona pero es más frágil.

**No leer una propiedad de un nodo ya borrado en la misma iteración.** Este patrón revienta:

```js
for (const k of [...f.children]) {
  if (cond1(k.name)) k.remove();
  if (k.type === 'TEXT' && cond2(k.characters)) k.remove();   // ✗ k ya no existe
}
```

Usar `continue` después de cada `remove()`.

**Los nombres de capa se truncan.** Si el helper de texto nombra la capa con `chars.slice(0, 26)`, buscar por nombre falla en cuanto el texto es más largo. Buscar por **contenido** (`characters.indexOf(prefijo) === 0`) o guardar los ids al crear.

**Alturas medidas, no estimadas.** Para tarjetas que envuelven texto de largo variable: crear la tarjeta con altura provisional, crear los textos, leer `text.y + text.height`, y recién ahí hacer `resizeWithoutConstraints`. Estimar por cantidad de líneas produce títulos pisando subtítulos.

---

## 7. Borrar un frame borra su timeline

**Agrega a §11.5.** No hay papelera para eso más allá del Cmd+Z del momento.

En esta producción se perdió un slide completo, animado, con 110 pistas. Reconstruirlo llevó dos pasos.

> **Antes de experimentar sobre un frame animado, clonarlo.** Y si se borra un nodo suelto, se van sus pistas con él.

---

## 8. Continuidad del cromo en carrusel continuo

**Amplía §8.4.** El playbook dice que lo que cruza un corte va estático. Falta el requisito previo: **tiene que estar en el mismo lugar.**

Cuando el carrusel simula una ventana de software que atraviesa los slides, la geometría del cromo debe ser **idéntica al píxel** en todos:

| Elemento | Tiene que coincidir |
|---|---|
| Barra superior | misma altura en todos los slides |
| Header del módulo | misma `y` y misma altura |
| Franja inferior | misma `y` de arranque |
| Rail lateral | **solo en el primer slide** |

Una diferencia de 16px en la altura de la barra, o de 1px en la `y` del header, se lee como ventanas separadas en vez de una sola pantalla. Verificarlo por script antes de animar:

```js
const alturas = [...new Set(slides.map(s => altoDe(s, 'Barra superior')))];
// si alturas.length !== 1, la continuidad está rota
```

**El rail va solo en el primer slide.** Repetirlo en cada uno hace que se lean como ocho ventanas distintas, no como una pantalla larga.

### Aire inferior

Criterio validado en producción: **entre 190 y 200px** entre el fondo del contenido y el arranque de la franja, en frames de 1440×1800. Menos aprieta; más deja el slide desbalanceado con un hueco abajo.

Cuando Diseño recentra un slide a mano, **leer esas coordenadas y replicar el offset** en los demás en lugar de recalcular desde cero.

---

## 9. Fidelidad de interfaz: reglas aprendidas

**Agrega una sección nueva.** Cuando la pieza muestra el software, el criterio no es estético sino documental.

**Hay dos cromos distintos y no se mezclan.** El PMS es oscuro, con el rail de 12 módulos y la barra de contexto EMPRESA / ESTABLECIMIENTO / PUNTO DE VENTA. El módulo Pxsol IA es claro, con su propio header. Poner el cromo oscuro del PMS dentro del módulo Pxsol IA, o al revés, es el error más visible.

**Nada inventado.** Si no hay acceso al icono real, **es mejor no poner icono** que poner un cuadrado gris de relleno. Un placeholder inventado en una pieza que se vende como "así se ve el sistema" es peor que una omisión.

Cuando hay que dibujar iconos, respetar el lenguaje de la librería que usa el producto — en Pxsol es Lucide: grilla de 24px, trazo de 1,8px, extremos redondeados. Y aclarar al entregar que son equivalentes, no los archivos originales.

**Legibilidad sobre proporción, cuando chocan.** El rail del PMS mide 72px con etiquetas de 10,5px. A escala real, en un feed de celular, "Administración" no se lee. Se ensanchó a 190px con etiquetas de 20px. **Es una desviación deliberada y hay que declararla**, no disimularla.

**Zoom sobre la interfaz.** Un UI de escritorio a escala 1:1 dentro de un frame vertical es ilegible. Se trabaja con un zoom de aproximadamente 1,6× y se acepta que el lado derecho de la pantalla quede cortado — es lo que haría cualquiera al mostrar una app en vertical.

---

## 10. Correcciones de datos de producto

**Agrega a la documentación de marca.** Todo esto salió de leer el design system y las capturas reales, y contradice lo que se venía usando.

| Dato | Valor correcto | De dónde venía el error |
|---|---|---|
| Rojo del producto | **#D20A11** — el mismo de marca | `#E7000B` salía de un CSS inline viejo |
| Negro de texto | **#000017** | se usaba `#1A1A1A`, que es secundario |
| Nombre del modo supervisado | **Nivel de autonomía**: Consultivo · Supervisado · Autónomo | el brief y los guiones dicen "Modo Shadow", que no existe en el producto |
| Agente de experiencia del huésped | **Concierge** — "Experiencia del huésped" | pasó por "Reputación" y por "Experiencias" |
| Cantidad de agentes | **6 puestos + Pxsol IA** que orquesta | se decía 6 o 7 según la pieza |

**Los chibis son el sistema de avatares del producto.** El wizard "Crear agente" permite elegir peinado, color de pelo y remera, en el mismo estilo. Usarlos en las piezas no es una licencia de marketing: es fidelidad.

**Estructura real de una rutina**, para cualquier pieza que la muestre: nombre · agente · Por frecuencia o Por evento · qué debe hacer el agente · reglas de la ejecución · **dónde entregar el resultado (Pxsol IA / Email / WhatsApp)**. Ese último campo es el más vendedor y suele faltar en los briefs.

### El verde

El producto usa verde para los estados activos, y el verde es uno de los seis colores de agente que ofrece. La regla de marca dice que no hay verde en ningún lado.

**Cómo se resolvió:** se mantiene el verde **solo dentro de la interfaz simulada** — pills de estado y checks de confirmación — nunca como color de marca, de fondo, de título ni de botón.

**Y se construye pensando en que puede volver atrás:** cada elemento verde va como **un nodo con nombre propio** (`Pill estado`, `Dot estado`, `Pill estado fila`, `Dot fila`). Así, si se objeta, cambiarlo en las 16 piezas es un script de treinta segundos en lugar de una jornada.

> Patrón general: cuando una decisión de marca está sin cerrar, **aislarla en nodos nombrados** para no bloquear la producción.

---

## 11. Pipeline Claude Design → MP4

**Agrega una sección nueva.** No estaba en el playbook y hace falta cada vez que una pieza nace en Claude Design.

### Los exports son apps de React

Tanto el `.html` suelto como el "standalone" cargan React, ReactDOM y Babel desde unpkg. Abiertos localmente quedan en blanco, y **por eso falla también el export a video de Claude Design.**

**No sirve reemplazar las URLs por texto:** viven además dentro de strings escapados y se construyen en runtime. Hay que **interceptar los pedidos**:

```python
def cdn_handler(route, request):
    for key, fname in {"react-dom": "react-dom.production.min.js",
                       "babel": "babel.min.js",
                       "react": "react.production.min.js"}.items():   # react-dom ANTES de react
        if key in request.url:
            with open(os.path.join(VENDOR, fname), "rb") as fh:
                route.fulfill(status=200, content_type="application/javascript", body=fh.read())
                return
    route.abort()

page.route("**/unpkg.com/**", cdn_handler)
```

Las dependencias se bajan de npm (`react`, `react-dom`, `@babel/standalone`) y **hay que servir la carpeta por HTTP**, no por `file://`, o CORS bloquea todo.

### Tres trampas del render

**El margen del body.** El export no resetea el `margin: 8px` que el navegador le pone al `body`. Sobre fondos oscuros aparece una franja blanca arriba y a la izquierda. Se inyecta antes de capturar:

```python
page.add_style_tag(content="html,body{margin:0!important;padding:0!important;overflow:hidden!important}")
```

**`animations="disabled"` de Playwright.** Fuerza las animaciones a su estado final y pisa el control del reloj. Hay que usar `animations="allow"` y manejar el tiempo a mano:

```python
page.evaluate("() => document.getAnimations({subtree:true}).forEach(a => a.pause())")
# por cada frame:
page.evaluate("(ms) => document.getAnimations({subtree:true}).forEach(a => { ... a.currentTime = ms % dur })", ms)
```

**Supersampling.** Es la diferencia entre un chibi nítido y uno pastoso. El PNG embebido mide 1888×2258 y se dibuja a unos 390px: renderizar a escala 1 lo baja de golpe con el filtro rápido del navegador. Renderizando a `device_scale_factor=2` y bajando con lanczos, **la nitidez de la zona del chibi sube un 50%** medido con el laplaciano. Encoding con `-crf 8`.

### Límites de plataforma

| Destino | Qué acepta |
|---|---|
Google Display | imagen, GIF o HTML5 · **150 KB máximo** · nunca video |
| Google Demand Gen | video alojado en YouTube · **mínimo 10 segundos** |
| Meta feed | 4:5 · se consume en mudo |
| Meta Reels y Stories | 9:16 · el 35% inferior lo tapa la UI |

Un loop de 12 segundos **no entra en 150 KB** ni recortando color y fps. Para Display el entregable son **placas PNG**, extraídas del frame de cierre.

**Los tamaños se colapsan por ratio, no por medida.** 1200x1500, 1440x1800 y 960x1200 son todos 4:5: un solo build, tres exports. Ocho medidas pedidas suelen ser cuatro ratios reales.

---

## 12. Agregados al checklist del §14

Para sumar al final de la lista existente:

24. ¿El `baseValue` de cada pista es el **estado visible**? Abrir el frame en modo diseño: la placa tiene que verse completa.
25. Si un slide tiene dos estados superpuestos, ¿está declarado cuál queda visible en reposo?
26. ¿La geometría del cromo es idéntica al píxel entre todos los slides del carrusel?
27. ¿El rail lateral está solo en el primer slide?
28. ¿El aire inferior está entre 190 y 200px en todos los slides?
29. ¿Cada cápsula y cada botón se dimensionó **midiendo** su texto?
30. ¿Hay algún placeholder inventado — icono, dato, logo — en una pieza que muestra el software?
31. ¿Las decisiones de marca sin cerrar están aisladas en nodos con nombre propio?
32. ¿Se clonó el frame antes de experimentar sobre una animación existente?

---



<!-- ═══════════ DOCUMENTO 3 DE 5 · adenda-diseno-pxsol.md ═══════════ -->

# Adenda de diseño — Pxsol

**Origen:** sesión del Plan Enterprise (placas E1, carrusel de IG E2, slides horizontales E4), septiembre 2026.
Todo lo que está acá salió de una corrección real de Diseño o de un error que hubo que arreglar. No es teoría.

---

## 1. Tipografía

### La regla del H1
**Nada más grueso que Regular.** La jerarquía se itera entre **Light y Regular**, y el énfasis va en **itálica**.

- Titular base: **Light**
- Énfasis: **Regular Italic**, o Light Italic si el contraste ya lo da otro recurso
- Prohibido en H1: Medium, SemiBold, Bold, ExtraBold, Black
- Thin es demasiado: se probó y en cuerpo grande sobre foto pierde presencia. **Light es el piso.**

### Nunca bajar jerarquía con opacidad
Un texto en `#1A1A1A` al 42% sobre fondo claro es ilegible, y encima cambia según lo que haya detrás.
Para bajar jerarquía:
1. Cambiar el color a un gris de la paleta — `#55555C` sólido
2. O cambiar el recurso: encerrarlo en una **pill**, bajar el tamaño, cambiar el peso

La pill funciona especialmente bien en comparaciones "antes → ahora": el antes queda contenido y el ahora suelto, sin necesidad de deslavar nada.

### Tamaños de cuerpo por formato
| Formato | Bajada | Descripción en tarjeta |
|---|---|---|
| 4:5 feed (1440×1800) | 54 px | 28 px |
| 16:9 deck (1920×1080) | 32–35 px | 28 px |

21 px en tarjeta de deck es **muy chico**. 35 px es legible pero obliga a reestructurar: con tres tarjetas y ese cuerpo hay que pasar de tarjetas en fila a **tarjetas horizontales apiladas** (ícono y título en la misma línea).

### Caja de resalte vs itálica
La caja grafito es un recurso fuerte, pero **ocupa unos 100 px verticales** entre su alto y sus gaps. Cuando una pieza se siente amontonada, pasar el énfasis a itálica libera ese espacio y descomprime todo.

---

## 2. Fotos, recortes y máscaras

### Antes de elegir la máscara: verificar si el asset tiene alfa real
Ponerlo sobre un **campo de color saturado** (rojo funciona bien) y mirar si asoma.

- **Con alfa real** → alcanza un **fundido lineal** en el borde que da a otro contenido
- **Con fondo horneado** → hace falta **máscara radial**, porque el bloque de tono se nota en todos los bordes

Este chequeo evita un error que se repitió dos veces: insistir con máscaras cada vez más agresivas cuando el problema era otro.

### Siempre máscara alfa, nunca degradado de color
Un degradado que va a un color plano queda **atado al fondo que había cuando lo hiciste**. Si después cambia la foto de fondo o el color, reaparece el canto.

### Las máscaras anidadas no se multiplican
Dos máscaras lineales en contenedores anidados **no** dan un difuminado en dos direcciones. Si hay que apagar más de un eje, va **una sola máscara radial**.

Radial: `gradientTransform = [[1/(2·ru), 0, 0.5 − cu/(2·ru)], [0, 1/(2·rv), 0.5 − cv/(2·rv)]]`
con el centro en el núcleo de la escena y radios cortos para que el perímetro llegue a cero.

### Si algo se espeja o se mueve dentro de un contenedor con máscara
**Reanclarlo.** Al espejar, Figma mantiene la traslación en el borde opuesto, así que el objeto se corre y su canto cae donde la máscara ya tiene opacidad. Verificar que siga cubriendo **desde el punto exacto donde la máscara vale cero**.

### Nunca alinear el borde de una foto con el arranque del degradado que la tapa
Si los dos empiezan en el mismo píxel, la columna de antialiasing del canto queda a la vista: una línea de 1 px, pero de alto completo, que se ve.
**El fundido tiene que arrancar antes y llegar opaco al canto.**

Sólo importa cuando el velo **contrasta** con la foto. Velo blanco sobre foto clara no genera canto.

### Cuatro maneras de que un canto no exista
En orden de robustez:

1. **A sangre contra el borde del frame** — el canto coincide con el borde del canvas, así que no existe
2. **Dentro de una tarjeta con radio y sombra**, sangrando por dos bordes — el canto pasa a ser una decisión de diseño, no un defecto. Y no necesita máscara ni recorte
3. **Fuera de cuadro** — si el mal recorte está abajo, agrandar la foto y bajarla hasta que quede debajo del frame
4. **Máscara alfa** — la última opción, no la primera

> **La tarjeta es casi siempre la mejor respuesta.** Si la foto va en tarjeta, **no hace falta recorte**: se pide una foto compuesta normal y se acabó el problema de halos, de Photoroom y de máscaras.

### Cuando el sujeto está pegado al borde superior
Si la cabeza está en el 5% de arriba de la foto, **no se puede difuminar arriba sin borrar la cara.** La solución no es un mejor difuminado: es que la foto vaya **a sangre de arriba abajo**, y difuminar sólo el lado que da al texto.

### Tarjetas sobre fondo claro
Blanco al 96% sobre un fondo casi blanco **es invisible**. Para que se lea como tarjeta:
- Relleno **blanco pleno**
- Borde `#DBE2EC` de 2 px
- **Sombra doble**: una amplia al 13% que da la altura y una cerrada al 5% que define el canto

La sombra doble es el mismo recurso del CTA rojo, y funciona por lo mismo: una da elevación, la otra apoyo.

---

## 3. Prompts de generación

### Reglas transversales
- **Pantallas reales o ninguna.** Es la regla que no se negocia. Si la foto necesita pantalla, pedirla **apagada** y compositar la captura real encima
- Para que no se vea la pantalla: **celular al oído** o **tapa hacia la cámara**, nunca "pantalla apagada" a la vista, que queda como un rectángulo negro llamando la atención
- **Manos completas y conectadas**: `every hand and arm fully visible and anatomically connected, five fingers, wrist connected to the forearm`. Es donde más falla
- **Sin texto, sin cartelería, sin marcas**, siempre
- **Luz lateral desde la izquierda**, coherente con el sistema

### Firefly rechaza personas descriptas
Un prompt con edad, género y ocupación —"a woman in her forties, owner of a guesthouse"— se rechaza por generación de persona identificable. Salidas:
- **Recortar la cabeza** por encima del frame
- **Sólo manos y torso**
- **Caras parciales en tres cuartos**, sin describir a la persona

### Si va a recortarse en Photoroom
Pedir: `isolated subject on a plain flat mid-grey studio background, nothing else in frame, arms clearly separated from the torso with visible background between them, generous empty margin on all sides, no cast shadow on the background`

- **Gris medio**, no blanco ni negro: contrasta con ropa clara y oscura por igual
- **Sin sombra proyectada**: se recorta junto con el sujeto y aparece como mancha
- **Hueco de fondo entre los cuerpos** si son dos personas, o Photoroom los fusiona en un bloque
- **Camisas de tonos distintos** entre las dos personas, o en silueta se leen como una

### Si va dentro de una tarjeta
**No pedir fondo de estudio.** Pedir una foto compuesta, con su entorno y su luz. Y las caras pueden verse: dentro de la tarjeta funcionan.

### Verificar el recorte sobre fondo oscuro
El halo en el pelo y en los bordes **sólo se ve sobre oscuro**. Sobre blanco no se nota y después aparece en la pieza.

### Panorámicas
Pedirlas **ultra-anchas** y con **el tercio inferior despejado**, porque ahí entran los objetos que sangran desde abajo.
Bloquear lo que no se quiere: `no European domes, no basilicas, no Mediterranean coastline` si se busca paisaje latinoamericano.
Si se quiere atardecer y no anochecer: `golden hour, sun low and still visible, no artificial lights on, not blue, not night`.

---

## 4. Profundidad y globitos glass

### El globito
Círculo de vidrio: relleno con **degradado blanco** en diagonal, **borde blanco**, **background blur** y **sombra**. El logo centrado adentro ocupando entre el 56% y el 62% del diámetro, sin deformar.

### La profundidad son cuatro variables a la vez
No alcanza el tamaño. Cada plano cambia:

| | Lejos | Cerca |
|---|---|---|
| Opacidad del vidrio | 52% | 85% |
| Background blur | 12 px | 36 px |
| Sombra | 10% | 37% |
| Borde | proporcional al diámetro (≈1,3%) | ídem |

**Y lo más importante: cruzar el orden de capas.** Algunos globitos por delante del mockup y otros por detrás. Ese cruce es lo que da la sensación de órbita real; sin él son stickers de distinto tamaño.

### Sobre fondo claro el vidrio necesita cuerpo
Por debajo del 50% de opacidad **desaparece**. En sistema claro el piso es 52%.

### Superponer delante y detrás
El mismo principio sirve para cualquier recorte: si la persona está en una capa intermedia, una tarjeta puede pasarle por delante y otra por detrás. Eso rompe la sensación de collage plano.

---

## 5. Continuidad en carruseles

### Tres recursos, de menos a más frágil

**1. Halos con centro global.** Elipses con degradado radial dibujadas en cada slide pero posicionadas según la banda total: `x = centroGlobal − radio − índice × anchoSlide`. Atraviesan sin costura, son vectoriales y si cambia el orden de los slides se recalculan solas. **El más robusto.**

**2. Una foto repartida en tramos.** Un solo `imageTransform` por slide con `sx = 1/cantidadDeSlides` y `tx = índice × sx`. Continuidad literal.

**3. Objetos a caballo.** El objeto duplicado en las dos mitades, **con la misma coordenada global**. Hay que verificar al decimal que las dos mitades coincidan en `x` y en ancho: **un desfase de 1 px hace un escalón visible**.

### Una panorámica no siempre puede ser fondo a sangre
Si la foto es 8,3:1 y el slide 0,8:1, para llenarlo habría que recortarle el 62% del ancho y los tramos **dejarían de ser contiguos**.
La solución es usarla como **banda**, con altura `anchoTotal ÷ proporciónDeLaFoto`. Para 5760 px de banda y una foto 8,325:1 → **692 px de alto**, y calza exacta sin deformar.

### Objetos a caballo sólo en carruseles que se deslizan
En un deck se ve **un slide a la vez**, así que un objeto partido se lee como error. Ahí los objetos van **enteros dentro de su slide**, sangrando sólo por los bordes del frame.

### Si no hay objetos a caballo, alternar el costado
Una imagen por slide, alternando izquierda y derecha. Genera **ritmo en zigzag** al deslizar, deja cada imagen separada de las otras y equilibra cada slide. Es la salida cuando el straddle no aplica o amontona.

---

## 6. Formatos de Instagram

### El carrusel de feed es siempre vertical
**4:5.** Frame de **1440×1800**, exporta **1080×1350** al **0,75**.
El horizontal existe pero es el formato que se ve **más chico** en el feed, y con texto explicativo no se lee. El 16:9 se reserva para slides tipo deck.

### La portada se recorta a 1:1 en la grilla del perfil
De los 1800 px de alto **sólo se ven los 1440 centrales**, de y 180 a 1620. Todo lo que importe en el primer slide tiene que entrar ahí.

### Margen inferior mayor que el superior
En feed, **abajo aparece el pie del posteo** — cuenta, copy, comentarios. El CTA necesita más respiro que el logo. Proporción que funcionó: **115 arriba / 200 abajo** en 1800 de alto.

### Nexus: todo MP4 o todo foto
El gestor no mezcla tipos dentro de un carrusel. Si un slide es video, **todos** tienen que serlo.

### Los carruseles no tienen selector de portada
A diferencia de un Reel, Instagram toma **el primer frame del primer slide**. Si ese frame tiene todo en opacidad 0, en la grilla aparece un rectángulo vacío.
**La portada animada tiene que estar completa en el frame 0**: su animación es sólo vida —respiración, pulsos, empujón del "deslizar"—, nunca entrada desde cero.

---

## 7. Figma: trampas de scripting

### Releer después de cambiar el ancho de un texto
Al cambiar el ancho, **la altura nueva no está disponible en la misma ejecución**. Hay que partirlo en dos pasadas y **releer el nodo con `getNodeByIdAsync`** en la segunda. Es la misma trampa del `appendChild`, pero para texto.

### Identificar nodos por contenido, no por tamaño de fuente
Si una tarjeta se clonó, los tamaños pueden estar cruzados y la descripción puede terminar más grande que el nombre. Comparar **el texto con el nombre de la capa** es a prueba de eso.

### `sx` o `sy` mayor a 1 hace que Figma repita la imagen en mosaico
Si el recorte pide más ancho o alto del que tiene la imagen, se duplica. Verificar siempre `sx ≤ 1` y `sy ≤ 1`.

### Recorte sin deformar
`sy = sx × (anchoImagen / altoImagen) × (altoNodo / anchoNodo)`
Para cambiar el alto de un nodo con `CROP` **sin mover ni escalar el contenido**: mantener `sx`, `tx` y `ty`, y escalar sólo `sy` en la misma proporción del cambio de alto.

### Las secciones no son contenedores neutros
**Al exportar una sección, imprime su propio nombre y su padding.** Para exportar siempre un **frame**.
Y las secciones **adoptan y liberan hijos por geometría**: si una capa queda dentro de sus límites, se la come de nuevo.

### `Exportar frames a PDF` toma todos los frames de la página
No los seleccionados. Hay que **aislar en una página dedicada**.

### El PDF tiene un máximo de 14400 pt por lado
Figma exporta páginas más largas fuera de especificación y los visores las toleran, pero las librerías las rechazan. Para rearmar una página más larga hay que **forzar el MediaBox**.

### Autolayout y máscaras
- `layoutPositioning = 'ABSOLUTE'` antes de asignar x/y manual dentro de un autolayout
- `rescale()` sobre un autolayout lo pasa a **alto fijo**: después hay que devolverlo a `primaryAxisSizingMode = 'AUTO'` o el contenido queda recortado
- Una máscara hija **no afecta el fill del frame padre**: hay que pasar la imagen a un rectángulo hijo

---

## 8. Proceso

### Leer el estado actual antes de tocar cualquier cosa
Diseño corrige directamente en Figma y **esos ajustes son la fuente de verdad**. Reposicionar sin leer primero pisa ese trabajo, y si no se leyó, no se puede recuperar.

Esto aplica en particular a: posiciones movidas a mano, tamaños ajustados, recortes reencuadrados y el orden de capas.

### Marcar, no inventar
Tres cosas que hay que preguntar en vez de resolver solo:
- **Descripciones de features** que no están documentadas
- **Números de clientes** que todavía no ocurrieron — dejar la capa nombrada `NÚMEROS PROVISORIOS — reemplazar por datos reales`
- **Logos de terceros**: usar los assets oficiales, y distinguir entre plataformas con integración real y buscadores que sólo leen la web. Poner un logo implica una relación

### Un aviso por vez, y temprano
Si algo va a hacer rehacer trabajo —un formato equivocado, una copy que no pasa en un mercado, un dato sin aval— decirlo **antes de construir**, no después.

---



<!-- ═══════════ DOCUMENTO 4 DE 5 · adenda-imprenta-pxsol.md ═══════════ -->

# Adenda de imprenta — Pxsol

**Origen:** sesión de producción del Desayuno Bogotá, septiembre 2026. Roll ups de 86 × 200 cm, totebags de 37 × 40 cm, pipeline completo Figma → Illustrator → PDF de imprenta.
Todo lo que está acá salió de un problema real que hubo que resolver contra reloj. No es teoría.

---

## 1. Medidas: de Figma a milímetros

### La equivalencia
**Figma exporta a 1 px = 1 pt.** De ahí sale todo lo demás:

`1 mm = 2,834645669 px`

| Pieza | Milímetros | Píxeles Figma |
|---|---|---|
| Roll up | 860 × 2000 | 2437,795 × 5669,291 |
| Totebag | 370 × 400 | 1048,819 × 1133,858 |
| Folleto media carta | 140 × 215 | 419,528 × 632,126 |

Armando el frame con esos píxeles, **el PDF sale a la medida física exacta exportando a 1x**. Nunca a 2x ni 3x: eso duplica o triplica la medida del documento.

### La tolerancia de redondeo
Al abrir en Illustrator, una mesa de trabajo de 860 × 2000 puede leerse como **860,072 × 2000,25 mm**. Eso es redondeo del SVG, no un error de escala: son siete centésimas de milímetro.

**No lo fuerces a la medida exacta.** Si cambiás el tamaño de la mesa de trabajo, Illustrator reescala todo el contenido para ajustarlo y ahí sí introducís un error real. Cancelar y seguir.

### Verificar antes de trabajar
Primer paso siempre: Configuración de documento → unidades en milímetros, y doble clic en la mesa de trabajo para leer An y Alto. Si no coincide, frenar. Todo lo que hagas después va a estar mal dimensionado.

---

## 2. El handoff Figma → Illustrator

### PDF pierde cosas. SVG pierde otras. Hay que saber cuáles.

**Exportando PDF:** Illustrator lo importa envuelto en grupos de transparencia que no puede desarmar. En el panel de capas aparece como **"Ilustración no nativa"**. El contenido está, pero sobre él **no funciona Seleccionar → Igual → Color de relleno**, que es el método con el que se reasignan las tintas. Además se pierden elementos de forma impredecible.

**Exportando SVG** (con *Outline text* tildado): los trazados entran nativos y perfectos. Pero **Illustrator descarta todas las imágenes incrustadas**. Figma las mete en el SVG como base64 y el parser de Illustrator las tira.

**Conclusión: exportar SVG, y resolver las imágenes aparte.**

Lo bueno del SVG es que falla de forma predecible: se pierde exactamente una categoría, por una razón conocida. Con el PDF se perdían cosas al azar.

### La técnica del overlay
Para recuperar lo raster sin tener que posicionar nada a mano:

1. Crear un frame **del tamaño exacto de la pieza**, transparente (`fills = []`).
2. Clonar adentro **sólo los elementos raster**, cada uno en su posición absoluta relativa al frame original.
3. Fijar el tamaño de cada clon con `resizeWithoutConstraints` — al cambiar de contenedor los clones se reinflan a su tamaño original.
4. Exportar ese frame como **PDF**, no PNG.
5. En Illustrator: Archivo → Colocar, tildar **Incrustar**, y escribir en Transformar `X = 0, Y = 0` y el ancho y alto de la pieza.

Como el overlay mide lo mismo que el arte, **cae registrado al milímetro**. Una sola operación en vez de colocar y alinear elemento por elemento.

### Por qué PDF y no PNG para el overlay
Un PNG del tamaño de un roll up a 3x son 124 megapíxeles. **Illustrator no lo puede previsualizar y muestra un recuadro gris con una X en diagonal.** El PDF del mismo contenido pesa una fracción, conserva la transparencia y se coloca sin problema.

### Cómo saber de antemano qué se va a perder
En Figma, un logo o asset es vectorial si es un `FRAME` o `GROUP` con hijos `VECTOR`. Es raster si es un `RECTANGLE` (o cualquier nodo) con un relleno de tipo `IMAGE`.

Vale la pena **auditarlo antes de exportar**: recorrer la pieza, clasificar cada asset, y armar el overlay con los raster en la misma pasada.

### Lo ideal es separarlo desde el diseño
Si una pieza va a terminar en Illustrator, conviene desde el principio **agrupar lo raster en una capa propia**. Ahí el overlay sale solo y te ahorrás la auditoría.

---

## 3. Trampas de Figma que recién se ven al imprimir

### `resize` no escala los hijos; `rescale` sí
Para agrandar un frame con contenido —un mapa, un logo, un satélite— va **`rescale(factor)`**. Con `resizeWithoutConstraints` cambiás la caja y el contenido queda del tamaño viejo, recortado.

### El trazo nunca escala con el nodo
Ni con `resize` ni con `resizeWithoutConstraints`. **Siempre hay que reasignar `strokeWeight` a mano** después de cambiar el tamaño.

Caso real: un chibi de 342 px con trazo de 17,26 (5% del diámetro) reducido a 150 px conservó el trazo original, quedando en 11,5%. Se veía el doble de grueso y nadie entendía por qué.

La regla práctica: **el trazo es un porcentaje del diámetro, no un número absoluto.** Si el original está en 5%, al cambiar de tamaño hay que recalcularlo.

### Una máscara alfa puede estar bien configurada y no aplicarse
Pasó con la rampa de opacidad del mapa de fondo: rectángulo primero en el orden, `isMask = true`, `maskType = 'ALPHA'`, degradado con alfa variable. Todo correcto en el papel. **Figma no la aplicaba.** Probamos también cambiando el modo de fusión del contenido a normal y siguió sin funcionar.

**Solución: velo explícito.** Un rectángulo con degradado del color del fondo, opaco donde querés apagar y transparente donde querés que se vea, puesto encima del contenido.

Y esto es mejor para imprenta de todas formas: **un degradado de relleno es una transparencia simple** que Illustrator y cualquier RIP interpretan sin discusión. Una máscara alfa anidada es justo el tipo de construcción que se aplana raro al exportar.

### El velo y la densidad hacen trabajos distintos
Error frecuente: aclarar el mapa para que no pisara arriba, y después sumarle el velo. Quedaron dos frenos actuando juntos y el mapa se apagó por completo abajo.

**Una variable, un trabajo.** El tono del asset controla la densidad general; la altura del velo controla hasta dónde llega el apagado. No tocar los dos a la vez.

---

## 4. CMYK en Illustrator

### El rojo Pxsol hay que reasignarlo a mano. Siempre.
Al pasar el documento a CMYK, Illustrator convierte el rojo de marca a **C 9,33 · M 100 · Y 100 · K 2,25**. Ese 9,33 de cian es lo que lo ensucia y lo apaga al imprimir.

El valor correcto es:

**`C0 M100 Y100 K10`**

Cómo aplicarlo a todo de una vez:
1. Seleccionar un objeto rojo con la flecha negra.
2. **Seleccionar → Igual → Color de relleno.**
3. Con todo marcado, escribir los valores en el panel Color.
4. Repetir con **Seleccionar → Igual → Color de trazo** para los contornos rojos.

Los aros, bordes y marcos son **trazos, no rellenos**: si sólo hacés la pasada de relleno, quedan sin reasignar.

### Grises y negros: sólo K
Un gris de cuatro tintas en un plano grande es donde aparecen las manchas y los virajes de tono entre paneles. En dos metros se nota.

Pero **no zeroteés C, M e Y a mano**: el gris te queda más claro de lo que era. Usá **Edición → Editar colores → Convertir a escala de grises**, que calcula solo el K equivalente y mantiene la luminosidad.

Mismo método: seleccionar un objeto del tono, Seleccionar → Igual, convertir. Tono por tono.

### Negro rico para fondos oscuros grandes
`C40 M30 Y30 K100`. Sólo para planos; no para texto.

### Los degradados también
Un degradado suave en cuatro tintas sobre dos metros genera **bandeado** — franjas escalonadas visibles en los planos claros. Pasarlo a escala de grises para que quede en una sola tinta.

### Dos cosas que arruinan la selección
**El modo de aislamiento.** Si entraste a un grupo con doble clic, Seleccionar → Igual busca sólo dentro de ese grupo, no en todo el documento. **Escape** hasta que desaparezca el rótulo antes de seleccionar.

**El overlay de imágenes intercepta los clics.** Bloquealo en el panel Capas (clic en la columna al lado del ojo) o apagalo mientras trabajás. **Acordate de volver a prenderlo antes de exportar:** una capa oculta no se imprime.

---

## 5. Verificación con separaciones

Es el control más rápido que existe y evita descubrir el problema con la pieza impresa.

**Ventana → Previsualizar separaciones**, tildar *Previsualizar sobreimpresión*.

**Prueba 1 — apagar Cian.** Todo lo que sea rojo Pxsol tiene que quedar idéntico. Si algún rojo se aclara o cambia, quedó sin reasignar.

**Prueba 2 — dejar sólo Cian encendido.** La pieza tiene que quedar prácticamente en blanco. Lo único que debería verse son los elementos que llevan cian de verdad: íconos azules o violetas, logos de marca, fotos.

Si con sólo cian todavía ves textos, el mapa o los aros, esos tonos siguen en cuatro tintas.

**Al terminar: destildar Previsualizar sobreimpresión y prender las cuatro tintas.** Si exportás con esto activo, exportás lo que ves.

---

## 6. Exportación final

### Guardar el .ai primero
Archivo → Guardar como → Adobe Illustrator (.AI), con *Crear archivo compatible con PDF* tildado. Ése es el respaldo editable.

La opción "Usar mesas de trabajo" aparece en gris para .AI: es normal, sólo se habilita para PDF.

### Una mesa de trabajo por pieza
Si el documento tiene varias mesas, el PDF sale con **una página por mesa**. En la ventana de Guardar como, antes de las opciones del PDF, tildar **Usar mesas de trabajo**, marcar **Rango** y escribir el número.

Si destildás la opción por completo, Illustrator exporta **una sola página que abarca todo el contenido** — o sea todas las piezas juntas en una hoja gigante. No sirve.

### Ajustes del PDF
- **Ajuste preestablecido: `[PDF/X-4:2008]`.** El valor por defecto de Illustrator está pensado para volver a editar, no para imprimir: no incrusta perfiles ni controla transparencias.
- **Destildar "Conservar capacidades de edición de Illustrator".** Mete una copia completa del .ai dentro del PDF y duplica el peso sin aportarle nada a la imprenta.
- **Marcas y sangrados → Usar configuración de sangrado del documento.**

X-1a aplana las transparencias; X-4 las preserva y deja que el RIP resuelva. **Preguntarle a la imprenta cuál quiere** — en gran formato con transparencias, X-1a puede generar archivos enormes y a veces costuras visibles.

### Nombres de archivo
`PXSOL-RU1-BOGOTA-860x2000mm.pdf`

Con la medida física en el nombre, no con los píxeles de Figma. Sin guiones largos ni tildes: algunos sistemas de preprensa los transforman en caracteres raros.

### Verificación final en Acrobat
Abrir el PDF y confirmar **una sola página** y, en Propiedades del documento, **la medida correcta**.

---

## 7. Resolución: qué es suficiente

### El texto es el que pone el techo
Una silueta o un plano de color aguanta 50 dpi sin que nadie lo note. **Un texto chico rasterizado a 100 dpi se ve blando y lo detecta cualquiera.**

Caso real: un mapa con etiquetas de países no se podía usar a más de 505 mm de ancho sin que las pills se ablandaran. Sacándole las etiquetas, el mismo archivo servía a sangre en toda la pieza.

### Umbrales de gran formato
| dpi al tamaño final | Sirve para |
|---|---|
| 150+ | Cualquier cosa, incluido texto |
| 100–150 | Estándar de industria para roll ups y banners |
| 60–100 | Sólo siluetas, planos y texturas sin detalle |
| < 60 | No |

Un roll up se mira desde metro y medio. No hace falta 300 dpi.

### Cómo calcularlo
`dpi = píxeles del asset ÷ (ancho impreso en mm) × 25,4`

---

## 8. Roll ups: lo que condiciona el diseño

### La demasía inferior
Los roll up piden entre **5 y 15 cm extra abajo**, porque esa franja se enrolla dentro del cassette. **El número depende del herraje del proveedor.**

Es el dato que más rehacer genera si llega tarde. **Pedirlo al inicio del proyecto, no al final.**

### Las alturas de lectura mandan la jerarquía
En una pieza de 2 metros parada en el piso, medido en píxeles desde arriba sobre un frame de 5669:

| Zona | Altura desde el piso | Qué va |
|---|---|---|
| y 0 → 283 | 200–190 cm | Riel superior, nada crítico |
| y 283 → 3100 | 190–90 cm | **Zona noble.** Titular, contenido, todo lo que hay que leer |
| y 3100 → 3900 | 90–63 cm | Datos secundarios, números grandes |
| y 3900 → 5669 | 63–0 cm | Lo tapan las personas y las mesas. Fondo, textura, contacto |

**El último metro no existe para el contenido.** Eso significa que una pieza de 2 metros tiene, en la práctica, un metro útil.

### Cuerpos mínimos para cartelería
Regla práctica: **un centímetro de altura de letra por cada 3 metros de distancia de lectura.**

A 2–3 metros, medido sobre el impreso final:
- Nombre de producto: **24 mm o más**
- Bajada o descripción: **20 mm o más**
- Numerales destacados: 45 mm se leen desde el fondo del salón

Por debajo de 17 mm no levanta, por más que en pantalla se vea bien.

### El orbital tiene techo
Un anillo de satélites alrededor de un núcleo **no escala en cantidad**. Con satélites de 600 px de ancho en un frame de 2438:

- 7 satélites: entran cómodos
- 8: entran ajustados, achicando
- 9: se desborda 75 px del medio banner **antes de agrandar nada**

Cuando hay que sumar módulos y el anillo no da, las salidas son **consolidar varios en un satélite** o **cambiar a lista editorial**, que no tiene techo de ancho.

---

## 9. Totebags

### El tamaño de la bolsa no es el área imprimible
Una tote de 37 × 40 cm tiene, entre costuras laterales, dobladillo inferior y arranque de manijas, un **área útil real de unos 28 × 30 cm centrados**. Varía según el proveedor.

**Pedir el área de impresión antes de diseñar.** Un marco de trazo que llega al borde se lo come la costura.

### Grosor mínimo de trazo en serigrafía
Por debajo de **1 mm**, la trama de la malla tiende a cortar la línea y el trazo sale entrecortado o se pierde en tramos.

En un archivo de 370 mm de ancho armado a 1048,819 px, eso son **2,84 px**. Un trazo de 2,5 px queda en 0,88 mm: pasa raspando. Para serigrafía conviene **3,5 a 4 px**.

En DTG o transfer digital no aplica: ahí el trazo fino sale bien.

### No lleva sangrado
La tote no se recorta, se imprime sobre una bolsa ya confeccionada. Sangrado en cero.

---

## 10. Logos de terceros

### Nunca redibujar ni rearmar tipográficamente
Siempre el archivo oficial. Con marcas de GDS y entidades públicas es especialmente delicado.

### Verificar que el logo sea de la empresa que creés
Caso real: llegó un archivo de "Galileo" que era de **Galileo Hospitality Consultants**, una consultora, no del GDS Galileo. Son empresas distintas que comparten nombre. Ponerlo en un muro de partners afirma una relación comercial que no existe.

**Cada logo afirma una relación.** Vale el chequeo.

### Normalizar por área óptica, no por altura
Si igualás los logos por altura, uno apaisado como Travelport se ve enorme al lado de uno cuadrado como Worldspan, porque ocupa cuatro veces más superficie.

`escala = TAMAÑO_ÓPTICO ÷ √(ancho × alto)`, después acotado por un ancho y alto máximos.

Con ese criterio Travelport queda en 360 × 43 y Worldspan en 128 × 128, y a la vista pesan lo mismo.

**Ojo con los archivos que traen aire adentro.** Un logo centrado en un lienzo cuadrado con margen se mide con ese margen incluido y queda ópticamente más chico de lo que corresponde. Ahí hay que recortarle el aire o compensarlo a mano.

### El chip uniforme salva cualquier set desparejo
Logos de calidades, formatos y fondos distintos se unifican metiendo cada uno en una **tarjeta blanca idéntica** con borde `#DBE2EC` y radio. Hace tres cosas: iguala el peso visual, le da contenedor propio a los logos con mucho detalle, y separa cada marca de la textura del fondo.

### Logos en blanco
Un logo blanco sobre fondo claro desaparece. **Pedir la versión a color o en oscuro** — no resolverlo con un chip negro entre chips blancos, que canta.

---

## 11. Checklist antes de mandar a imprenta

- [ ] Mesa de trabajo en la medida física correcta
- [ ] Documento en CMYK
- [ ] Rojo Pxsol reasignado a `C0 M100 Y100 K10`, rellenos **y** trazos
- [ ] Grises y negros en tinta K única
- [ ] Degradados en una sola tinta
- [ ] Prueba de separaciones: apagar Cian, después dejar sólo Cian
- [ ] Previsualizar sobreimpresión **desactivado**
- [ ] Overlays de imágenes **visibles y desbloqueados**
- [ ] Tipo → Buscar fuentes: lista vacía
- [ ] Demasía cargada (roll ups) o en cero (totes)
- [ ] PDF/X-4, sin capacidades de edición de Illustrator
- [ ] Una página por pieza
- [ ] Verificado en Acrobat: páginas y medida

---



<!-- ═══════════ DOCUMENTO 5 DE 5 · COLORES_POR_PRODUCTO_-_Pxsol__Agosto_2026_.md ═══════════ -->

# Colores por producto — Pxsol

**Fuente:** Figma · `GRÁFICAS DE PRODUCTOS 2026` → página `💥 ICONOS DE PRODUCTOS` (chips de color al lado de cada ícono)
**Actualizado:** agosto 2026

---

## Tabla de referencia

| # | Producto | HEX | RGB |
|---|---|---|---|
| — | *sin identificar (chip superior)* | `#FFA100` | 255, 161, 0 |
| 1 | Motor de Reservas | `#F64545` | 246, 69, 69 |
| 2 | Channel Manager | `#FF7316` | 255, 115, 22 |
| 3 | CRM | `#F9D000` | 249, 208, 0 |
| 4 | PMS | `#67B09D` | 103, 176, 157 |
| 5 | Página Web | `#95C160` | 149, 193, 96 |
| 6 | App Conversaciones | `#236C5A` | 35, 108, 90 |
| 7 | Ads | `#3CAEE7` | 60, 174, 231 |
| 8 | Gestor de Reputación (GRO) | `#2C6ED8` | 44, 110, 216 |
| 9 | Pxsol B2B | `#1F315F` | 31, 49, 95 |
| 10 | POS (Punto de Venta) | `#C03676` | 192, 54, 118 |
| 11 | Agente IA | `#9A6DCE` | 154, 109, 206 |
| 12 | GDS | `#492598` | 73, 37, 152 |
| 13 | ERP | `#522C2C` | 82, 44, 44 |
| 14 | H+ | `#827F7F` | 130, 127, 127 |

---

## Notas

- **El chip `#FFA100`** está arriba de Motor de Reservas, con un ícono sin nombre en Figma (posiblemente **Widget Web**). Confirmar antes de usarlo.
- **Sin color asignado:** `Integraciones`, `Reportes` y `RMS` tienen ícono pero no chip de color en esa página.
- **Los íconos son monocromo `#F9F9F9`** sobre transparente. El color del producto va en el fondo / cápsula / acento, no en el ícono.
- **Para impresión:** estos valores son RGB. Convertir a CMYK con el perfil del proveedor (no usar conversión automática en naranjas, verdes ni violetas — se apagan bastante). Negro rico Pxsol: **C60 M40 Y40 K100**.

---

## Sistema de marca (referencia)

| Uso | HEX |
|---|---|
| Fondo | `#12131A` |
| Rojo institucional | `#D20A11` / `#C4001A` |
| Off-white | `#F7F8FA` / `#F9F9F9` |
| Negro grafito | `#1A1A1A` |
| Gris | `#8E92A3` |

**Tipografía:** Work Sans — 500 titulares, 400 cuerpo.

---
