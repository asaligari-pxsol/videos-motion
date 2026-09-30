# Aprendizajes · videos de producto con pantallas del PMS

Todo lo que se aprendió haciendo los 5 videos comerciales del PMS (23/09/2026), más lo que venía
de los videos de Hotelga y FITPAR. **Lo que dice «aprobado» se aprobó; lo que dice
«corregido» lo marcó ella y no se repite.**

Leer junto con `../sistema-pxsol/CLAUDE.md`, `../sistema-pxsol/sistema/tokens.md` y
`../sistema-pxsol/PROYECTOS.md`.

---

## 1 · Las reglas que no se negocian

1. **Si existe la pantalla real, se usa la pantalla real.** Nada de mockups inventados, íconos
   de reemplazo ni logos dibujados. El catálogo está en `../sistema-pxsol/pantallas/INVENTARIO.md`.
2. **Los tokens de `sistema-pxsol/sistema/tokens.md` ganan** sobre cualquier gusto propio.
   Rojo `#D20A11` sólo acento. Sin glassmorphism. Sombra **o** hairline, nunca las dos. Nada de
   decoración inventada (líneas, subrayados, puntos).
3. **Titulares con palabras: Work Sans Light 300 o Regular 400. Nunca SemiBold ni Bold** —
   Marketing los rechaza. El énfasis va en **itálica**. SemiBold 600 sólo para numerales grandes.
4. **El movimiento sostenido es de luz, no de posición.** Los elementos entran, quedan
   absolutamente quietos y se van. Nada flota en bucle.
5. **Modo interfaz:** en un video de software, los efectos son consecuencia de eventos (un clic
   abre un panel), no de reloj.
6. **Nunca dos efectos en el mismo instante:** transición de la UI → cámara → cursor.
7. **Si una medición no reproduce un defecto, no se cambia la imagen para taparlo.** Se dice con
   los números y se espera.

---

## 2 · La técnica (aprobada: «el motion de la pantalla está perfecto»)

La referencia es el video de Cloudbeds que se eligió: **un solo plano continuo, una cámara
virtual que recorre la ventana del PMS y sigue a la acción.**

### Capturas del PMS real, manejado con clics

- `scripts/cap.mjs` abre `11 Navegador PMS.dc.html` en Chrome headless y lo maneja con clics de
  verdad por el protocolo de DevTools. Saca **PNG a 2x (3840×2160)** por estado y un JSON con el
  rectángulo de cada botón clickeado → el cursor del video va exacto al elemento.
- Los escenarios (qué se clickea, qué se escribe, cuándo se saca la foto) están en
  `scripts/escenarios.mjs`. Para una pantalla nueva: agregar un escenario, no maquetar.
- El `11` es un PMS navegable con 25 pantallas: se entra por el rail y el flyout como un usuario
  (`rail("Reservas")`, `fly("Plano de Ocupación")`), las celdas del plano con `celda(fila, día)`.

### Cámara

- Cada paso del guion tiene un **encuadre** en px de UI (1920×1080). La cámara se mueve **sólo al
  empezar un paso** (36 frames, ease-in-out) y después queda quieta.
- **Corregido — el «amague»:** interpolar centro y zoom por separado hace que la imagen vaya un
  poco hacia arriba o al costado antes de acomodarse. Se interpola el **rectángulo visible en
  línea recta** entre dos transformaciones ya resueltas: cada punto de la pantalla se mueve en un
  solo sentido.
- **Límite de ventana continuo:** si la ventana es más grande que el cuadro, su borde no entra;
  si es más chica, no se sale. Un límite de un solo lado **saltaba ~400 px en un frame** al
  cruzar zoom 1×.
- Zoom máximo 2× (las capturas son 2x: más, pierde nitidez).

### Transiciones de la UI

- Cambio de estado = fundido de 9 frames entre dos capturas casi idénticas (se lee como la UI
  actualizándose).
- Los drawers **entran deslizando** desde la derecha (`trans: { panel: rect }`).

### Subtítulos

- **Aprobado:** caja de resalte grafito `#1A1A1A`, texto blanco Work Sans, abajo, que se dibuja
  de izquierda a derecha con `clip-path` (nunca animando el ancho: recompagina la línea).
- **Corregido:** el subtítulo **nunca tapa un aviso** (toast). Los toasts del PMS van pegados
  abajo: en ese paso, `sinLimite: true` para que la cámara los suba por encima del subtítulo.
- El subtítulo es también el texto de la locución: `scripts/guion.ts` genera `docs/LOCUCION.md` y
  un `.srt` por video con los tiempos.

### Placas

- **Intro:** logo, kicker gris, titular Light + énfasis en itálica.
- **Cierre (corregido dos veces, aprobado):** logo Pxsol **grande arriba**, frase al centro,
  resalte «Hablá con tu asesor comercial.» abajo — **los tres agrupados y centrados** en el
  cuadro. Repartidos a los bordes, el logo quedaba lejos del texto.

### Formatos

- 16:9 (1920×1080) y 1:1 (1080×1080) con **composición propia**, no recorte: cada paso puede tener
  `camSq` con un encuadre pensado para el cuadrado.
- Márgenes de seguridad ≥ 6 % y banda de abajo reservada al subtítulo.

---

## 3 · Piezas complementarias

Cuando el brief pide «medios de pago», «movimientos de dinero», «logos de ARCA/SII…»: piezas
hechas **con material real** (`src/piezas.tsx`) que entran al costado de la interfaz
(`lado: "izq" | "der"`), quedan quietas y se van. Íconos **Lucide** (la librería del propio PMS),
logos oficiales, datos sacados de la misma captura.

---

## 4 · Fotos de situaciones (aprobado: «muy finos»)

- Pxsol casi no tiene fotos reales de personas. **Diseño las genera con IA y las recorta en
  Photoroom.** Prompts de ejemplo: `docs/PROMPTS-FOTOS.md`. Pedir: en acción y sin mirar a
  cámara, manos ocupadas (revisar dedos), luz cálida desde el mismo lado en toda la serie, ropa
  sobria sin rojo, sin logos ni pantallas legibles.
- **Una foto por paso, en el paso donde la pantalla resuelve esa situación** — criterio:
  «que el hotelero entienda mejor». No se agregan pasos (`foto` en un paso existente), así los
  tiempos y la locución no cambian.
- **Siempre en tarjeta** (radio 26, sombra ink), nunca a sangre. 4:5 para una persona, 3:2 para
  manos. Con el recorte alineado, **la persona rompe el borde superior** de la tarjeta.
- La ventana del PMS se **recorta en el borde natural del bloque** que muestra el paso, con
  esquinas redondeadas. Nunca foto encima de la interfaz ni texto cortado al medio.
- Diseño prefiere **no** poner personas si no las piden: «puede quedar muy stock de IA».

---

## 5 · Pantallas que faltan

Si falta una pantalla **chica** (por importancia y detalle), se autorizó **recrearla dentro
del cromo real** (`scripts/recreadas/pantallas.mjs`: se inyecta en el panel de contenido) con los
patrones y datos del PMS, y **se declara al entregar** para que producto la confirme. Así se
hicieron Web Check-in y Ajustes automáticos (producto las aprobó). No vale para pantallas que sí
existen.

---

## 6 · Render y entrega

- **Render por tramos de 600 frames**, resumible (`bash scripts/render.sh <compId…>`). Un render
  entero de una sola corrida se pierde completo si el sistema lo mata.
- La unión de tramos se **re-codifica** con `setpts=N/30/TB`: con `-c copy` quedan huecos de
  ~50 ms por tramo (el audio mudo de cada tramo es más largo que el video) y se ven como
  micro-pausas.
- Si un cambio toca sólo el final, borrar sólo el último tramo y re-renderizar.
- **Medir antes de entregar:** `python scripts/medir.py <video.mp4>` → «picos aislados: ninguno».
  Así se encontró el salto de la cámara, que a ojo pasaba.
- **Nombres:** `PXSOL PMS <Video>-16x9.mp4` / `-1x1.mp4`. Versión con fotos:
  `PXSOL PMS + situaciones y personas <Video>-…`.
- Se entregan **sin audio**; voz y música las pone Edición sobre la locución y los `.srt`.
- Decir **«N videos, cada uno en 16:9 y 1:1»**, no contar archivos.

---

## 7 · Proceso con Diseño

- Mostrar **un video terminado temprano** y corregir sobre ése antes de hacer los demás.
- **Toda corrección se aplica a todos los videos de la serie.**
- Revisar con stills antes de renderizar: `node scripts/stills.mjs <compId> pasos` saca uno por
  paso; `python scripts/hoja.py salida.png "patrón"` arma la hoja de contacto.
- Cero datos reales de clientes: el hotel demo es «Hotel Internacional» con huéspedes ficticios.
  ⚠️ En la pantalla `limpieza` del `11` se lee el nombre de una persona real: no usarla legible.

---

## 8 · Videos de producto desde Jams (30/09/2026)

El CRM (producto del mes) y 7 cortos (Motor de Reservas, Channel Manager, RMS, Huésped+, Pxsol
IA, Página Web + Hotel Ads, ERP + Punto de Venta), **hechos y enviados a revisión en un día**.
Aprobado: «están buenísimos… motions fluidos, sistema de diseño respetado, pantallas
actualizadas… vamos cada vez más rápido». Lo que sigue es la receta de ese día.

### Material
- El PMS real se muestra con **Jams** (jam.dev) o **grabaciones de pantalla** que pasa Diseño.
  `node scripts/jam.mjs <url>` baja el manifest; `ffmpeg -i <m3u8> -c copy jams/<id>/video.mp4`
  el video (1488×720, los errores «Invalid NAL unit» no importan); `ffmpeg -vf fps=1` los
  cuadros. Se registran en `docs/JAMS.md`. `jams/` no va a git: tiene datos reales.
- **Antes de pedir nada, mirar el `11`:** ya navega 48 pantallas (`builtScreens`), casi todos
  los productos. Los menús del rail del `11` coinciden con los del PMS real.
- Pedir un Jam por producto, **abriendo los «Nuevo…» y «Editar»** y dejando el formulario
  quieto un par de segundos. Si algo no aparece en el PMS real (Conciliaciones, GDS + B2B), no
  existe: no se muestra ni se nombra.

### Recrear dentro del cromo del `11`
- Autorización (30/09): «con la información que ya tenés podés recrear todo lo que
  falta con la misma estética». Se recrea **transcribiendo** los cuadros del Jam (estructura,
  textos, orden, estilo) dentro del panel de contenido del `11`; lo que ningún Jam muestra (un
  chat abierto, un kanban con datos) se diseña coherente con el resto de la app. **Todo se
  declara al entregar** (`docs/ENTREGA-PRODUCTOS.md`).
- **Escala:** medidas del Jam ×1.29 = px de UI (1920×1080).
- **Pero no inventar de más** (30/09): cuando el video está hecho y revisado, no se
  amplía por iniciativa propia; lo que falte entra como corrección después de la revisión.

### Datos
- Ficticios y **coherentes entre pantallas** (la misma oportunidad en el kanban, el calendario y
  el forecast; montos que suman). Hotel «Hotel Internacional», dominio `hoteldemo.com.ar`,
  huéspedes del `11`, equipo inventado (Lucía Méndez, Martín Ríos…).
- Empresas con nombre **claramente ficticio** («Energías del Valle Azul», no «Banco Andino») y
  mails `@example.com`. Nunca nombres, mails, teléfonos, CUIT, dominios ni fotos de los Jams.
- El inicio del `.dc` saludaba «¡Buen día, Malen!» y hay una agente real con ese nombre: el
  parche `base` lo cambia a «Lucía». Revisar saludos, avatares e iniciales.
- Nada «Próximamente», ni «Auditor IA», ni badges «INT», ni «GPT» (va «Uso de IA»), ni
  proveedores internos (Corvus, SES).

### Locución: no prometer
Se sacaron «sin comisión», «mejor precio garantizado», «sin sobreventa» e «incluso con IA»
(no se veía en pantalla). Regla: si la pantalla no lo muestra o producto no lo confirmó, no se
dice.

### Infraestructura nueva
- `scripts/escenarios/<producto>.mjs`: cada producto con su archivo; `cap.mjs` los suma solo.
- Op `["js", "<modulo>.mjs", "<export>", arg]`: el export es una función que devuelve JS a
  evaluar, o un string de HTML que va al panel de contenido.
- `src/productos/<producto>.ts` (un `Video` por archivo) + `src/productos/index.ts` +
  helpers en `src/productos/comun.ts` (`intro(kicker, título, énfasis, anim)`, `cierre`, `FLY`).
- `render.sh` nombra `PXSOL <id>-16x9-4K.mp4` los de producto (y `PXSOL PMS …` los 5 del PMS);
  `npx tsx scripts/guion.ts` regenera `docs/LOCUCION.md` y un `.srt` por video.
- Kit para cajones y avisos de módulo: `scripts/recreadas/kit-modulo.mjs`.

### Trabajo en paralelo
- Se reparte por bloques (4 del CRM, 4 de cortos) y **cada bloque sólo toca sus archivos**;
  los compartidos (`cap.mjs`, `videos.ts`, `index.ts`) los toca una sola persona.
- Cada bloque revisa **cada PNG** contra su cuadro del Jam antes de entregar.

### Armado y revisión
- **Mismo flyout en todo el video** (la captura con el menú completo, p. ej. con «Grupos y
  Eventos · NUEVO»), para que el menú no cambie entre apariciones.
- **Portada: sólo estados claros.** Una pantalla oscura recortada (el chat) quedó cortada y
  vacía en la animación: se cambió por Segmentos.
- Revisar stills de cada paso (hojas de contacto de 16-24 cuadros) antes de renderizar. En
  pasos con caja de respuesta abajo, `sinLimite` + cámara que baje más allá de 1080 para que el
  subtítulo no la tape.
- Largo: el del producto del mes puede ir a ~4:20 si recorre todo; los cortos, 1:20-1:55.
- Fotos de la serie (IA, sin personas) **dentro** del sitio del hotel: aprobadas («me encantó»).

### Formato y render
- Los videos de producto van **sólo en 16:9, 4K** (30/09). Sin versión cuadrada.
- Sin carga, un tramo de 600 frames en 4K tarda ~2 min (~7 min por minuto de video).
- El render de fondo lo corta el sistema por memoria cuando la sesión está ociosa: **primer
  plano con `timeout 590`**, por tandas, y pedir cerrar Figma y Chrome (≈4 GB).
- `medir.py` marca como pico el **corte** tras un clic (pasar de paso en un formulario, elegir
  una opción): se mira el cuadro y, si es el cambio buscado, está bien.
- Una corrección en la portada = borrar sólo el tramo `00000.mp4` y volver a correr
  `render.sh`: re-renderiza ese tramo y re-une (3 minutos).
