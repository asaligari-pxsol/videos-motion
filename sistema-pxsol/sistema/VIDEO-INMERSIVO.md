# Video de producto inmersivo («tipo ClickUp») y reglas para videos con capturas

Aprobado por Diseño el 03/11/2026 con el video de adopción de Pxsol IA («está bueno el inmersivo!!»).
Código de referencia (repo de motion): `PxsolIAInmersivo.tsx` (y su versión
`PxsolIAInmersivoVertical.tsx`), composición `PxsolIA-Adopcion-16x9-Inmersivo`, 45 s, 4K con `--scale=2`.
Los videos del kit PMS Q4 (noviembre) usan el mismo lenguaje: `Inmersivo.tsx` y
`guionesInmersivos.tsx`.

> Este archivo nació en la rama `aprendizajes-03-11` (03/11) y se trajo a `master` el 02/12/2026 con lo
> aprendido después. Criterios generales de video (música, tiempo de lectura, entrega, kits): `VIDEOS.md`.

**Desde el 27/11/2026 es el lenguaje por defecto de todo video de producto** (devolución de Diseño al kit PMS:
«referencia de motion: videos de Notion o ClickUp»). Capturas a 4x, pantalla entera, sin música salvo pedido,
sin billetes. Ver `VIDEOS.md` §1.

## Reglas duras para cualquier video con pantallas (también las versiones con ventana)

1. **Ningún borde de toma corta texto a mitad de palabra.** Cada toma encuadra **bloques completos**: título +
   bajada, un campo con sus chips, una tabla entera o una fila completa. Las coordenadas se miden sobre la captura
   (layout 1920×1080) con una grilla de 100 px. Un borde de toma puede cortar una caja o un fondo, nunca una letra.
2. **Nunca dos pantallas distintas encimadas a la vista.** Al cambiar de página, la imagen baja a blanco o la
   tapa un velo; recién entonces saltan la captura y la cámara. Un fundido directo se usa sólo cuando es **la misma
   pantalla con otro estado** (campo vacío → escrito, pregunta → respuesta).
3. **La cámara no se mueve mientras dos capturas se funden.**
4. Las capturas se toman a **4x** (7680×4320) para poder acercar la cámara sin perder nitidez.
5. `clip-path: inset()` para revelar un tipeo **se calcula sobre la imagen escalada**, no sobre la ventana que la
   contiene. Si no, revela en el lugar equivocado y se pisa con otros elementos.
6. **Control antes de entregar:** hoja de contactos a 1 cuadro por segundo, **mirada entera**, y un recorte a
   resolución completa de un texto chico. Si algo se ve cortado, encimado o blando, no se entrega.
7. El titular no puede contradecir la pantalla real (por ejemplo, «Cada lunes» sobre una rutina que corre
   «todos los días»). Si pasa, avisar y proponer el cambio.
8. **Pantalla entera dentro del cuadro, la cámara adentro** (27/11: «en el 16:9 muchas pantallas están
   cortadas»). Las tarjetas con **recortes de pantalla** que dejan la ventana cortada no van. Para mostrar un
   módulo se lo resalta o se acerca la cámara, sin cortar la ventana (ya se había pedido el 05/10 con los videos
   del Motor).
9. **Cada texto respeta el tiempo de lectura humana** (regla de oro, 30/11): `VIDEOS.md` §3.

## El lenguaje inmersivo

| Recurso | Cómo |
|---|---|
| **La cámara vive en el PMS** | La captura real llena todo el cuadro, con su barra superior y el menú lateral. La cámara es un rectángulo del layout (alto = ancho × 9/16) que se interpola con `EASE_CAM`. Con un ancho de toma ≥ 1000 px el texto se lee grande en 4K. |
| **Entrada y salida como tarjeta** | Al principio, la pantalla crece de escala 0,78 a 1 (con sombra en capas y bordes redondeados) hasta llenar el cuadro. Al final, se achica y se va, y entra el cierre de marca. |
| **Velos con título = el puente** | Un velo claro (`#F7F7F8` al 93 % + un halo rosa ≤ 16 %) tapa la interfaz, que se adivina detrás, y entra el título grande al centro, palabra por palabra (Light, con el énfasis en italic). **Debajo del velo** cambian la captura y la cámara. **El título se va antes de que se levante el velo**, así nunca queda encimado sobre la interfaz. |
| **Pop-out** | Lo importante sale de la pantalla: un recorte **real** de la captura (la tarjeta de la rutina, la fila de la tabla) se eleva con escala de 1,05 a 1,1, sube 10 px y lleva `SHADOW_POP`, mientras el fondo se aclara con un blanco al 55 %. Los estados que están dentro del recorte acompañan la elevación. |
| **Dato propio** | El número clave (el total) sale como una tarjeta de marca con la cifra grande en rojo, sobre el fondo aclarado. |
| **Cursor real** | Una flecha negra con borde blanco viaja con `EASE_CAM` y hace clic (escala 0,86). Hace clic sólo en acciones con sentido: enviar, abrir la corrida, «Guardar». |
| **Señales** | El anillo rojo pulsa **sólo en las decisiones humanas**. Los estados («Activa», «Exitosa») se encienden con un aro verde y un pulso. Nada más late. |
| **Insertar una frase sin correr todo** | Se congela la base en un frame con el velo lleno y sin título, y se intercala el título nuevo. Después, la línea de tiempo sigue corrida (`EJE_DESDE` / `EJE_LEN`). |

**Variar la cámara entre videos** (13/11): el inmersivo y el camera path son la respuesta a «no te
acostumbres a hacer videos con dos columnas, mockup y texto a la izquierda». Ver `VIDEOS.md` §2.

## Copy

- La historia la cuenta **la pantalla real**. Los títulos son pocos (uno por escena) y en el orden de la acción.
- **Las frases del líder van textuales**: su frase eje, su cierre y el CTA que pidió. Por ejemplo, en Pxsol IA:
  «No hace falta aprender más sistemas, *sólo saber preguntar y decidir.*», el cierre «Los humanos, para los humanos.
  *Lo tedioso, para la IA.*» y el CTA de adopción «Pedile tu primera rutina a Pxsol IA.».
- Con clientes actuales, el CTA es de **uso**, no comercial («Hablá con tu asesor» no va).
- **Sin dinero en los videos** (27/11, video «Caja Diaria · cierre de turno»): el sobre con billetes
  generado se notaba falso («prefiero no mostrar dinero real en los videos»). Para Caja, objetos sin billetes
  (calculadora, ficha, taza).

## Sonido

- **03/11 (Pxsol IA):** cama suave, efectos afinados en la tonalidad y ~10 dB abajo, mezcla ≈ −21 LUFS.
- **27/11 manda sobre lo anterior:** los videos se entregan **MUDOS**: la música la pone Diseño al final.
  No se compone música salvo pedido explícito.
- **01/12 (kit PMS):** Diseño pasó el tema y pidió ponerlo «sin tanto volumen para que no moleste» y efectos «que
  no tengan estética IA, bien diseño de sonido». Receta en `sonido_pms_kit.py` (repo de motion)
  (cama a −23 LUFS, efectos de foley sintetizados: clic, aire, papel, apoyo, tick y un solo acento de fieltro al
  cierre, sin campanas). Criterios completos en `VIDEOS.md` §4.

## Render

`ID=<composición> TOTAL=<frames> bash scripts/render-adopcion.sh`: renderiza por tramos de 180 frames, y cada tramo
que ya existe se saltea, así que para re-renderizar una parte basta con borrar sus tramos. Después se unen con
ffmpeg concat **re-encodeado** en H.264 High, CRF 14, BT.709 etiquetado y faststart (ver `EXPORT-ADS-Y-COLOR.md`):
la unión por copia deja huecos de timestamp y el audio se desfasa. Si `taskkill` no encuentra Chrome, el script
sale con 128 aunque los tramos estén bien: mirar los ✓. Para los videos del kit PMS, `scripts/rellenar-pms.sh`
(ver `render-4k.md`).
