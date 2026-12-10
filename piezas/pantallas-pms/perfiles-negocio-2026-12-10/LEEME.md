# Perfiles de negocio (Google + ChatGPT) · pantallas reales del PMS, anonimizadas

**Qué es:** la app Perfiles de negocio del PMS nuevo (Marketing › Perfiles de negocio). Junta en un solo lugar la ficha de Google Business Profile y la ficha del hotel en ChatGPT, armadas con los datos que el hotel ya cargó en Pxsol. Incluye también el pedido a Pxsol IA para responder las reseñas. Se capturó el 10/12/2026 de la cuenta demo, sin guardar, publicar ni activar nada.

**Para qué se usa:** sirve para cualquier placa, mail, carrusel, landing o video de la campaña «Mejora Perfiles de negocio», que lanza el 17/12/2026, y para futuras piezas que muestren esta app.

**Las dos últimas (11 y 12)** muestran «lo que se ve afuera»: la ficha del mismo hotel inventado en Google Maps. Cuentan la historia completa: el hotel corrige o responde dentro del PMS, y eso se ve en Google.

> **Regla: no se inventa nada del PMS.** No se maquetan pantallas nuevas, no se agregan botones ni estados, y los textos de la interfaz no se cambian. Si hace falta otra vista, se captura de nuevo (ver abajo).

## Archivos

| Archivo | Pantalla | Tamaño |
|---|---|---|
| `01-resumen.png` | Resumen: puntaje de Google (45, Mejorable) y de ChatGPT (66), con próximos pasos y datos del hotel en Pxsol | 3136×2332 |
| `02-google-tu-ficha.png` | Google › Tu ficha: ficha conectada y comparación «Pxsol vs. Google» campo por campo («Usar dato de Pxsol», «Mantener Google» o «Corregir en Pxsol»), más fotos, servicios y publicaciones | 3136×4196 |
| `03-google-resenas.png` | Google › Reseñas: 326 reseñas, 3 sin responder y promedio 4,7 | 3136×1837 |
| `04-google-responder-vacio.png` | Modal «Responder a Mariana López», vacío | 932×845 |
| `05-google-responder-sugerida-con-ia.png` | El mismo modal, con la respuesta sugerida por IA | 932×845 |
| `06-google-rendimiento.png` | Google › Rendimiento: vistas en Maps y en la búsqueda, acciones y las búsquedas con las que encontraron al hotel | 3136×3920 |
| `07-chatgpt.png` | ChatGPT: estado del reclamo en 5 pasos, ficha lista para copiar en Business Hub, coincidencia con Google y visibilidad en ChatGPT | 3136×6305 |
| `08-pxsol-ia-vacio.png` | Panel de Pxsol IA vacío («Hola, Laura · ¿Por dónde empezamos?») | 881×1401 |
| `09-pxsol-ia-prompt.png` | Pxsol IA con el pedido escrito, sin enviar | 881×1401 |
| `10-pxsol-ia-respuesta.png` | Respuesta de Pxsol IA: la rutina en borrador, sin activar, con tres ejemplos de respuesta | 881×1971 |
| `11-maps-resenas-sin-responder.png` | Google Maps (inventado): reseñas del hotel, sin respuesta del propietario | 1224×2892 |
| `12-maps-resenas-con-respuesta.png` | Lo mismo, con la respuesta del propietario publicada («Hace 1 minuto») | 1224×3267 |

**Densidad por grupo:**
- **01 a 07:** 2x de una vista de 1536 px de ancho.
- **08 a 10:** el panel lateral de Pxsol IA, 440 px a 2x.
- **11 y 12:** el panel de Maps, de 408 px a 3x.

Todos los archivos son RGB con perfil sRGB incrustado.

**El pedido de las tomas 09 y 10:** «Quiero que respondas todas las reseñas de Google en el tono del hotel. Armame la rutina y mostrame cómo quedaría, pero todavía no la actives ni publiques nada.»

## Anonimizado

- **El hotel:** «Hostería Alto Lago», hostería boutique de 26 habitaciones frente al lago Lácar, en San Martín de los Andes (Neuquén). Usuario «Laura Gómez», con el avatar como círculo liso.
- **Los datos del hotel en Pxsol:** Av. Costanera 1450, +54 2972 41-5530 y hosteriaaltolago.reservadirecto.com.
- **La ficha de Google tiene datos viejos a propósito:** «Hostería Alto Lago SMA», 02972 42-7781, hosteriaaltolago.com.ar y la categoría bed_and_breakfast. Así se entiende el «No coincide».
- **Las reseñas son inventadas:**
  - Mariana López, 5★, «Volvimos por segunda vez…».
  - Julián Ortiz, 3★, sobre el desayuno.
  - Sofía Herrera, 2★, sobre el ruido.
- **Lo demás inventado:** las búsquedas de Rendimiento, la publicación («¡Abrimos la temporada de verano!…»), el logo y la portada (ilustración neutra de lago y montañas).
- **Lo que no se tocó:** los números de rendimiento de los gráficos, que son de la demo.
- **Lo que se recortó de la respuesta de Pxsol IA:** los párrafos que hablaban de la cuenta de prueba conectada.

No queda ningún dato real.

## Tipografía y color

Son los del PMS, sin tocar: **Public Sans**, el rojo de acción de los botones, los semáforos del puntaje (verde, ámbar y rojo) y el violeta de ChatGPT. Las fichas de Maps usan la estética de Google Maps (Roboto, azul de enlaces y estrellas amarillas). No se recolorean.

## En motion

- Las pantallas entran enteras o recortadas, nunca encimadas.
- Ningún borde de toma corta texto.
- Las capturas largas (02, 06 y 07) se recorren con paneo vertical o se recortan por bloque, sin achicarlas hasta que el texto no se lea.
- La historia «adentro → afuera» va en este orden: 02 o 05 (se corrige o se responde en el PMS) → 12 (se ve en Google).

Las reglas completas están en `sistema-pxsol/sistema/`.

## Qué NO se puede hacer

- Deformar, recolorear, borrar o agregar elementos de la interfaz.
- Mostrar «Usar dato de Pxsol», «Publicar respuesta» u otra acción como si ya estuviera hecha, si la pantalla no lo muestra.
- Usar capturas crudas sin anonimizar.
- Agrandar los PNG por encima de su tamaño: si hace falta más, se recaptura más grande.
- Mezclar estas pantallas con las del PMS viejo en la misma pieza.

## Cómo se regenera

Con la captura nítida del PMS (clonar la pantalla en una capa fija a 2x y sacarla en tomas que después se unen) y el anonimizado aplicado sobre el clon, nunca sobre la página real. La sesión del PMS la abre la persona en Chrome. Nada se guarda ni se publica: los botones de acción no se tocan.

Los renders de Maps (11 y 12) salen de una página HTML propia que imita la ficha de Google Maps. Se renderizan a 3x con Playwright: `#antes` muestra la versión sin respuesta.

Aprobado por Aldana el 10/12/2026.
