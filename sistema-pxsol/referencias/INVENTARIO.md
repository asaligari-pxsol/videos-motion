# Referencias

Videos y links que sirven de referencia, con **notas sobre qué mirar en cada uno**.

---

## Cloudbeds — «Hotel PMS Streamline Operations & Increase Revenue»

**Archivo** (en la máquina de Diseño, no versionado; pedírselo): `Hotel PMS Streamline Operations & Increase Revenue -
Cloudbeds (1080p, h264).mp4` · 1920×1080 · 25 fps · **2:26** · 16,9 MB
**No se versiona acá**: es material de un tercero. Queda referenciado por ruta.

**Quién la eligió:** Diseño, 22/09/2026, como *"cómo quiere que se vea el nuestro"*.

**Qué lo define**, mirado frame a frame (3 s, 22 s, 84 s, 138 s):

- **Una sola ventana de app** flotando sobre un fondo degradado suave —azul claro arriba, verde
  amarillento abajo— con una grilla muy tenue. Esquinas redondeadas y sombra.
- **La ventana se sale del cuadro por los costados**: no se ve entera. Es un zoom sobre la UI del
  orden de **1,3-1,6×**, que es exactamente lo que pide el playbook §9.
- ~~La ventana nunca se mueve.~~ **Corregido el 23/09 — sí se mueve**: ver «Cómo se mueven las
  pantallas» abajo.
- **Cursor visible** que navega de verdad: hover sobre ítems del menú lateral, clics que abren
  paneles y cambian de sección.
- **La UI es real**, no recreada.
- **Subtítulos quemados** abajo, centrados, caja oscura translúcida, texto blanco.
- **Voz en off** que narra en primera persona de producto.
- **Sin motion graphics abstracto**: no hay tipografía cinética, ni formas conectando módulos, ni
  placas. Es screencast dirigido de punta a punta.

### Cómo se mueven las pantallas — análisis del 23/09/2026

**Marketing la mandó el 23/09 como referencia de *cómo quiere que se muevan las pantallas*.** Mirado a
1 fps entero (146 hojas) y a 4 fps en dos tramos (13-21 s y 48-56 s):

- **Un solo plano continuo.** La detección de escena da **un corte a los 3 s** (placa → UI) y el
  cierre a los 143 s. Todo lo demás es **una cámara virtual** recorriendo la misma ventana.
- **La cámara sigue a la acción.** Cuando se abre el menú lateral, empuja hacia arriba a la
  izquierda; cuando se abre el drawer de la reserva, se desplaza a la derecha y acerca; cuando el
  cursor va a los íconos de arriba, sube. **El movimiento es consecuencia de un evento de UI**, que
  es el modo interfaz del playbook.
- **Dos alturas de cámara:** plano general (la ventana entera con aire a los costados) y plano
  cercano del orden de **1,5-2×**, con la ventana cortada por los bordes.
- **Movimiento corto, hold largo.** Cada reencuadre dura **~1-1,5 s** con aceleración y frenado
  suaves; después la cámara **se queda quieta varios segundos** y lo único que se mueve es el
  cursor y la UI que responde (hover, clic, dropdown, drawer que entra).
- **La UI hace cosas de verdad:** arrastrar una reserva en el calendario, abrir un drawer, elegir
  un medio de pago en un dropdown. Hasta se ve un **skeleton de carga** (≈52 s).
- **Hay motion blur** en los reencuadres más rápidos.
- **Subtítulos** siempre abajo, fijos, independientes de la cámara.

**Cómo se traduce a Pxsol:** es la misma lógica de cámara de `pxsol-hotelga-tv` (holds estáticos,
fluidez en los vuelos, easing asimétrico), pero **sobre una sola ventana** y con cursor.

⚠️ **Ojo con la etiqueta.** Si un brief pide *"100 % motion graphics"* y se pasa esta referencia,
**son dos técnicas distintas y dos costos distintos**. Conviene cerrar cuál rige antes de
producir.

---

## Referencia

`https://youtu.be/dJl7sbLrdyM`

Pasada junto al pedido de los videos de la suite de marketing, como ejemplo del *"tipo de video
explicativo"* buscado. **Sin analizar todavía** — no la abrí.

---

## Páginas de producto oficiales

Las nombra el brief de la suite de marketing como fuente de funciones, identidad y estilo:

- `https://www.pxsol.com/es-ar/producto/redes-sociales-hoteles`
- `https://www.pxsol.com/es-ar/producto/pagina-web-hoteles`

**Sin revisar todavía.**

---

## ClickUp 4.0

Referencia de estilo de animación del video del televisor de Hotelga (`pxsol-hotelga-tv`):
59,4 s, 1920×1080, 28 cortes. Se tomó **el estilo de animación** —ritmo, transiciones,
tratamiento de tarjetas, grano, perspectiva 3D— y **nada de su paleta**.

De ahí salieron las cuatro técnicas firma: tarjeta sólida con sombra en capas · código de color
por producto · mosaico que colapsa en mazo y termina en logo · vórtice radial.

---

## Cómo agregar una referencia

1. Si es un archivo de un tercero, **no** se versiona: se anota su ruta.
2. Mirarla de verdad —extraer frames si es video— y anotar **qué la define**, no qué parece.
3. Anotar explícitamente **quién la eligió y para qué**, porque una referencia sin dueño se
   malinterpreta.
4. Si contradice un brief, decirlo acá.

## Racimo · Canales de venta (16/10/2026)
`referencias/racimo/cm-canales-de-venta-racimo-1920x1000.png` — captura de la pantalla Canales de venta en Racimo (lista de OTAs con logos y estado). Se pasó junto con los logos de OTAs. Sirve de referencia de cómo se ven los logos de canal dentro del producto.
