# Casos de éxito: PDF, ads y orgánicos (al 03/11/2026)

Receta aprobada con los casos **Ghilén** y **Alto Traful** (20/10: «quedaron realmente muy geniales»). Se publican en `pxsol.com/es/ebooksdehoteleria`. Sirve también para ebooks y brochures de cliente.

---

## 1 · Formato

- **A4 vertical, unas 7 hojas** (Ghilén V2 terminó en 11). En Figma: **1190×1684**, como los A4 de Embajadores.
- **Antes de afirmar un formato, revisar todos los ejemplos publicados**, no solo el que nombraron. Los PDF se bajan del JSON `window.EDH` de la página (cases/books) con curl y un User-Agent. Al 20/10, los 5 casos publicados eran A4 vertical de 6 a 7 hojas.
- Cada caso en la web necesita: brand, industry, product, imagen de portada webp, logo png, título, descripción y PDF.

## 2 · Estructura que funcionó (referencia: PDF de Bordeluz)

1. **Portada:** pill del producto, H1 Light grande con itálica, bajada, mockup protagonista y ficha de 4 datos.
2. **Punto de partida:** remarcado, 3 o 4 tarjetas con íconos Lucide y una banda grafito.
3. **Solución:** recorrido de medallones con fechas o semanas.
4. **Resultados:** numerales rojos Regular en tarjetas, lo que quedó funcionando y una captura real.
5. **Cita** sobre grafito con la foto en tarjeta.
6. **Ahorro o lo que viene.**
7. **Cierre:** CTA, botón rojo y logos de clientes.

Ghilén V2 sumó hojas de implementación, la suite (8 herramientas), antes y después con logos, resultados con anillos y barras, «el más nombrado» (mapa + pin + celular con chat de IA ilustrativo + ranking con competidores anonimizados), voz y por qué funcionó.

## 3 · Textos y datos

- **El texto final lo da Marketing** en la plantilla de la carpeta de Drive del proyecto, en el bloque **«Revisado»** arriba de todo (02/11). Antes de escribir, leer la plantilla por si ya está.
  - **Ese texto va COMPLETO y tal cual** (si no, se desaprueba). Se puede repartir en tarjetas, subtítulo y banda, pero ninguna frase se pierde ni se reescribe.
  - Los títulos se copian tal cual. Si no entra, se parte en más líneas, se achica la letra o el ancho, o se mueve el visual. Nunca se corta el texto.
  - El nombre del hotel como lo escribe Marketing (Ghilén, con tilde).
- **Nada de precios, costos ni comparaciones en USD**, ni en el caso ni en sus ads. Si hay números, que sean **los que respaldan el éxito**: visitas, menciones de IA, puntajes, CTR. (Se sacó USD 100 vs. USD 350 y el «70 % de ahorro».)
- **Los CSM no completan las plantillas** por carga de trabajo. Se arma con el PPT de la All Hands, las notas de Nexus, los mails del PPT y las webs oficiales, y se reemplaza cuando llega el documento del CSM.
- **Nunca inventar métricas ni citas.** Las citas salen textuales de mails reales o de «Voz del cliente» en Nexus. Las de llamadas salen de resúmenes de IA: validarlas.
- Lo que falta va con una etiqueta amarilla **«A CONFIRMAR · …»** en una capa «PENDIENTE · …» que se apaga al entregar. Las cuentas propias se marcan igual. Esto es solo en Figma durante el armado: en el PDF exportado no queda ninguna (y en una PPT nunca, ver `REGLAS-DE-ORO.md` §1.7).
- **Omitir lo que no suma al caso** (21/10): riesgo de baja, tickets, datos dudosos, anécdotas de errores. Los problemas operativos del cliente (claves, errores de su web) los manejan su CSM y soporte, no Marketing.
- Si un cliente deja de serlo, se saca de los logos del cierre (Radisson Blu → Del Bono Central, 02/11).

## 4 · Visual

- **Si se nombra una marca, va su logo o isotipo** en un chip (Pxsol, Google, Instagram, Linktree, CapCut). Los servicios genéricos llevan un ícono Lucide rojo. Logos de fuente oficial, guardados en `sistema-pxsol/marca/logos-terceros/originales/`. A los isotipos tipo app (CapCut) se les saca el cuadrado de fondo y el borde.
- **Logos de clientes del cierre:** PNG transparentes en tarjetas blancas (4 + 3). Los círculos recortados del PDF viejo se veían mal.
- **No repetir la misma pantalla en dos hojas:** buscar otra real (ej. `ghilenmar.com/mylinks` capturado con Playwright a 1170×2532).
- **Mokker:** Diseño pasa los celulares por Mokker. Se deja la pantalla sola, sin bisel, a 1170×2532, en un frame «PENDIENTE MOKKER · …» + PNG en la carpeta `mokker/` del proyecto.
  - **El celular del render va derecho, no inclinado** (02/11): hubo que girar el render −23° para enderezarlo.
  - Se rechazó el mockup «004/White» (el Nothing transparente). Usar un celular vectorial limpio (bisel grafito con la pantalla real) o el 005/Midnight.
- Capturas web: cerrar pop-ups y evitar zonas con errores de la web del cliente.
- Recortes: las **piedras de lago apiladas** (Alto Traful, «módulo a módulo») gustaron. El **casco de obra sobre una toalla** se rechazó por literal y raro.
- Fotos reales del hotel. Si la web del cliente tiene renders o fotos de IA, se piden las reales al CSM.

## 5 · Ads del caso (22/10)

- Mismo orden que los ads por tema del webinar CRM: **una columna por variante × 6 filas** (Google 1200×1500, 1200×1200, 1200×628; Meta 1440×1800 y 1440×2560; PMAX 960×1200). Nombre «FORMATO - CASO X · V1».
- Tres variantes por caso: **V1** clara, **V2 oscura** (grafito + halos azul petróleo y rojo apagado, logo «con blanco», CTA rojo) y **V3 clara cálida invertida** (imagen arriba, texto abajo).
- CTA «Leé el caso completo» (el botón rojo del cierre del PDF).
- **Ajustes de Diseño que valen para todo ad de este tipo:**
  - bajada mucho más grande (≈ 0,034 del ancho: 49 px en 1440×1800) y ancha (0,75 a 0,87 del ancho);
  - celular grande y al frente (0,43 a 0,63 del ancho), centro-izquierda pisando el navegador, no pegado al borde;
  - la tarjeta del dato al centro-abajo, pisando celular y web;
  - CTA pegado a la bajada; la pila termina al 89 % del alto (zona segura);
  - las guías de zona segura se borran antes de mostrar;
  - pills de módulos en columna recta en el margen, no escalonadas; sombra de los objetos debajo de su base.
- Cuando Diseño acomoda un formato, esa es la base y se replica en los otros (escalas: Story ×1,12, PMAX ×2/3, 628 ×0,5).
- **Imágenes para ChatGPT Ads:** 1440×1440 sin texto, exportadas a 1200. **Logo de Pxsol grande y visible** (≈ 26 % del lado, 02/11). Se arma también la vista de la tarjeta a tamaño real.
- Motion: loop de 12 s (entrada 0 a 2,3 s, vida de UI, salida inversa desde 10,25 s) en Meta 4:5, Story y Google 1:1.

## 6 · Orgánicos del caso (03/11)

- Feed 1080×1350 + story de resultados + story de voz del cliente. Diseño los audita antes de exportar.
- Lo que sumó Diseño: etiqueta roja «CASO DE ÉXITO» sobre el canto de la foto, globito con la cita corta del cliente con el isotipo de Google, halos radiales de 25 % como máximo, sello blanco «Cliente × Pxsol» en la story de voz.
- Motion en loop de 10 s; export MP4 1080 H.264 BT.709 30 fps + PNG sRGB.

## 7 · PDF liviano desde Figma

- Clones con `rescale(2)` (2380×3368) → `get_screenshot` → **reducción a 1,6x (1904×2694)** → JPEG 4:4:4 a q86, en páginas de 1190×1684 pt. Se borran los clones.
- 11 hojas pesaron **4,59 MB**. Con 2x no baja de 5 MB (q82 da 5,7).
- El PDF vectorial de Figma pesa 6 a 24 MB **por hoja**, porque rasteriza halos y sombras: no sirve.
- Antes de exportar: ninguna etiqueta «A CONFIRMAR» ni guía visible.

## 8 · Casos hechos

| Caso | Figma Q4 `wJbh0ttJpdRvcx6RTsTBr4`, página 🏆 CASOS DE ÉXITO `11114:2` | Fuentes |
|---|---|---|
| **Ghilén** (boutique hotel & spa, Mar de las Pampas · web + marketing) | Base = **V2** sección `11291:308` (11 hojas). Ads `11188:308`, orgánicos `11351:362`. PDF `Caso de éxito · Ghilén · Pxsol.pdf` (carpeta del proyecto) | Plantilla en la carpeta de Drive del proyecto (bloque «Revisado» de Marketing) |
| **Alto Traful** (Villa Traful · todo en Pxsol, facturación con Bejerman) | Sección `11114:4` (7 hojas, esperando a los CSM). Ads `11179:164` | Plantilla en la carpeta de Drive del proyecto |

- PPT de la All Hands Q3 y plantillas: en la carpeta de Drive del proyecto.
- Lo que hizo funcionar a Ghilén: se promocionó **antes de abrir** (4 encuentros semanales, web online en un mes, +500 visitas en 15 días, N.º 1 en menciones de IA en su zona).

## 9 · Casos de éxito dentro de otras piezas

- **En webinars:** buscarlos en Nexus (contratos + salud del hotel) y elegir los mejores (madurez, reservas en alza). Descartar los que están en baja o con riesgo de churn. Los números van «a confirmar con el comercial y el hotel» en el mensaje, nunca en la hoja. Si el invitado prefiere algo general, se reemplaza por claves sin caso (Uruguay, 18/11). La hoja de caso del invitado está en `WEBINARS.md` §4b.
- **En una PPT** el caso nunca lleva asteriscos ni «a confirmar»: va la mejor versión limpia.
