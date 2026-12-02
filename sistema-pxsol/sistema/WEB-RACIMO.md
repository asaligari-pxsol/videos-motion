# Web de Racimo (racimo-web): cómo se arma una página de producto

**Racimo es la marca blanca de Pxsol para resellers.** Su marca, tono y reglas generales están en
`RACIMO.md`. Acá va lo aprendido con la **web**, entre el 21/10 y el 24/11/2026.

⚠️ **Nada del sistema de la web de Pxsol** (`WEB-PXSOL.md`, `LANDINGS.md`, menú v2) se usa en Racimo.
Ni las palabras del menú de Pxsol (Productos, Soluciones, Precios, Recursos, Nosotros). Separarse por
completo (05/11).

---

## 1 · Dónde vive

- **Sitio:** https://racimo-web.vercel.app/ («Tecnología hotelera para resellers»).
- **Repo:** `racimo-web` en GitHub (de Marketing; Diseño colabora desde el 21/10).
- **Vercel está conectado al repo.** Cada push a una rama da una vista previa protegida. **Merge a `main` = publicar:** sólo con el OK de Diseño y Marketing.
- Rama de trabajo: `paginas-de-producto`, PR #1.
- **Figma:** RACIMO.TECH · GRÁFICAS `Wg0F3Vgqsq4tsyW60U0aSL`.
- **Videos:** 11 videos de producto en 4K (carpeta de Drive del proyecto, «RACIMO PMS 4K VIDEOS») y su fuente HTML de Claude Design en la carpeta del proyecto (`RACIMO pantallas`). Hay video de RMS, pero la web no tiene RMS.
- **UGC:** no se graba, es un **avatar de IA que hace Edición**, uno por producto. Al 21/10 sólo existía el de Channel Manager (50 s). La sección UGC queda oculta hasta que llega el video.

## 2 · La receta aprobada de página de producto (Channel Manager, 21/10)

Devoluciones: «me encantó, está increíble, AMEEE» y «es cine». Se repite en cada producto:

- **Símbolo:** cada producto es **una uva del racimo** de la home.
  - Hero: la uva del producto delante del racimo tenue, con su hueco punteado; al cargar sale de ese hueco. Alrededor, los objetos del producto (en Channel, las tarjetas de las OTAs).
  - 🚫 Nunca una uva sola con tallo y hoja: «parece una manzana».
- **Transición desde la home:** la uva crece y la página arranca adentro de ella (desde el 29/10, un aro verde con interior grafito, no la pantalla llena de verde).
- **Video atado al scroll** (el gesto que sorprende), con el HTML de Claude Design y no con el MP4, porque el HTML es función del tiempo y hacia atrás es idéntico; el MP4 se traba al rebobinar.
  - sección sticky a 100svh, progreso de Lenis → tiempo con amortiguación;
  - **mesetas de lectura** en las placas y al final de cada escena;
  - pasos arriba (una barra en celular) y **«Saltear el video»**;
  - inercia con tope de velocidad;
  - en celular, el formato vertical; con «reducir movimiento», reproducción normal.
  - Condición: **sin saltos ni glitches al subir o bajar**. Probar con rueda, trackpad y touch.
- **Racimo chico al final** («Se combina con»): las uvas de los productos que complementan, con link a su página. Va en todas.
- **Embudo primero:** «Consultá el precio y ponele tu markup» en el hero y en la navegación, secciones que responden dudas del reseller y **formulario al final** con el producto ya marcado.
- **Cada producto con su propia composición.** No puede parecer hecho con la misma plantilla. Comparten tokens, la rejilla, la navegación y el pie.
- **Textos:** de la ficha de Nexus del producto, reescritos para el reseller y **sin nombrar a Pxsol**.

## 3 · Reglas de Marketing y Diseño para toda la web

- **Sin precios en ningún lado** (21/10): si entra un hotel y ve el precio del reseller, queda raro. En su lugar, CTA «Consultá el precio y ponele tu markup».
- **Nada «porque sí»:** todo facilita el embudo. Informar, dar confianza y **vender**. El motion nunca traba la lectura; precio y CTA siempre a mano.
- **Las uvas tienen que tener «cara de botón»** (21/10): cursor de mano, al pasar se elevan con el nombre y «Ver →», un latido que las recorre de a una y el texto «Tocá una uva». Cada uva tiene su link de texto en el catálogo. En celular manda la lista.
- **Los colores del manual de Racimo no se cambian** (#00F068, #121212, #6C63FF): se usan mejor (29/10).
  - Verde lleno sólo en botones y acentos chicos. Lo grande va en grafito con borde o texto verde.
  - Uva plana: sin brillo 3D ni sombra interna.
- **Nunca «30 días» de prueba** (Racimo, 21/10): la prueba es gratis y sin plazo. «Prueba gratis en cuentas nuevas».
- **Planes con nombres propios** (Lite / Full), nunca los de Pxsol (04/11).
- **«Huésped+», no «GuestApp»** (Racimo, 13/11): Guest App es UNA de sus apps.
- **«Publicidad digital», no «Google Ads»** (29/10): Google + Meta + ChatGPT. En los globitos del hero, logos oficiales a color; ChatGPT destacado con «Nuevo» en violeta.
- **Hoteles inventados y datos de demo** en videos y pantallas. Si una captura trae nombres o teléfonos reales, se rehace.
- **Receta de video que gustó (Huésped+, 13/11):** cada idea en par «adentro del sistema ↔ lo que ve el huésped en el celular».

## 4 · Menú propio (05/11: «me encanta ese menú»)

- Cápsula de vidrio flotante con un hilo de luz verde a violeta; una pastilla sigue al mouse; CTA con flecha en un círculo.
- «El racimo» despliega un panel con el racimo de la home en miniatura y las 10 uvas en 3 grupos (para que el hotel venda · para que opere · para que el huésped vuelva). Al pasar por un producto se enciende su uva, y al revés. La página actual queda «estás aquí».
- Siguen «Cómo ganas · Formas de revender · Quiénes revenden» y el botón «Consulta el precio» (así, en tuteo, en el commit del 05/11; el CTA del 21/10 decía «Consultá…»: confirmar el registro de Racimo).
- En celular, una hoja propia con el racimo chico.

## 5 · Formulario

- Hoy va al **mail de resellers de Racimo** por **FormSubmit** (provisorio). FormSubmit no entrega hasta que alguien de Racimo **confirma el mail de activación** del primer envío (puede caer en spam).
- Cuando la web se conecte a Nexus, pasa al formulario de Nexus con los mismos campos y las reglas de `LANDINGS.md` §6.
- **El caso del 13/11:** el formulario «no hacía nada» con todo completo. Causa: el **honeypot** oculto que llenaba el autocompletado de Chrome. Implementación de referencia de los estados: `racimo-web/assets/consulta.js`.

## 6 · Cómo se trabaja el código

- **Las 9 páginas de producto se generan** con `python tools/paginas/generar.py`. **Todo arreglo va en el generador**, no en los HTML (un arreglo hecho a mano se perdió al regenerar, 29/10). La home y Channel están hechas a mano.
- Videos: `tools/video/build.sh` / `build-rc.sh` precompilan el JSX de Claude Design con React local (~52 KB por video). Sin la barra del editor.
- En fundidos de tomas con la misma pantalla, cada toma lleva su propia `key` (si no, glitch).
- Video de Sitio web: compilar SIEMPRE en `video/web` (no `sitio-web`): `bash tools/video/build-real.sh WEB web`. Para ver cuadros, ventana del tamaño del lienzo (2560×1048 / 1080×1920) (11/11).
- Si en el puerto 8765 quedan servidores de otra copia, servir el clon en 8766 (11/11).
- QA antes de revisión: links internos, consola sin errores, botones de 46 px o más, celular sin scroll horizontal, textos de 12 px o más.
