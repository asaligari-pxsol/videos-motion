# Racimo.tech · reglas de trabajo y lo aprendido (oct a nov 2026)

Racimo es la **marca blanca** de Pxsol Group para resellers. La identidad base (logo, color, tipografía, zona segura) está en el manual de marca de Racimo (Figma, abajo). Este archivo suma lo que se aprendió trabajando el brochure, los ads, la web y los videos.

> **Regla dura:** nada de Racimo nombra ni muestra a Pxsol de cara al cliente. Ni logo, ni rojo, ni la palabra, ni capturas con su interfaz.

**Roles:** el equipo comercial de Racimo pide y valida contenido · Marketing aprueba · Diseño diseña.
**Figma:** RACIMO.TECH · GRÁFICAS `Wg0F3Vgqsq4tsyW60U0aSL`. **Web:** racimo-web.vercel.app (repo `racimo-web`). **PMS de Racimo:** https://pms.racimo.tech/apps/home/main.html.

---

## 1 · Marca blanca: qué ve cada uno

- **Lo que ve el huésped es SÓLO del hotel** (13/11): la web del hotel, su motor, su MyLinks, la Guest App de Huésped+, los mails al huésped. Nunca el logo de Racimo ni el del revendedor.
- **El logo de Racimo va sólo en lo interno** (PMS, gestor, Conversa, POS) y en la web de Racimo.
- Al copiar una pantalla externa de una referencia de Pxsol, **revisar esquinas, pies y botones**: el MyLinks de Pxsol trae el logo de la plataforma en un botón de la esquina (error del 13/11).
- «Marca blanca» = la tecnología a nombre del reseller. Es una de las 6 razones de «¿Qué nos hace distintos?».

## 2 · Tono y contenido (reunión con el equipo comercial de Racimo, 04/11)

- **Español neutro, sin voseo**: el mercado es latinoamericano. ⚠️ Esto pisa el «podés» que figuraba para Racimo en la tabla de registros del manual anterior: la regla del 04/11 es más nueva.
- **«Complementar», nunca «vinimos a competir».** Titular aprobado: «Tecnología que complementa / lo que ya vendes».
- **Nada de Mendoza** (ni «Mendoza, Argentina» ni nada que remita) en la web, el motor y los videos: Racimo es una marca independiente de Pxsol. ⚠️ Pisa la «identidad mendocina» del manual en todo lo que se publica.
- **Hoteles inventados** como ejemplos ilustrativos. El de siempre: **Hotel Los Álamos, Valle Escondido** (logo «LÁ», bosque y arena), en todos los videos y pantallas.
- **Planes: Lite y Full en TODOS los productos** (Channel: Lite = ex Professional, Full = ex Enterprise). Motor, Web y PMS tienen un solo plan. Nunca los nombres de Pxsol.
- Canales: «más de 500 OTAs y tour operadores». Channel **sin Tripadvisor ni Channex**.
- PMS: símbolo `$` (no «pesos»). «A la Nube» (Alanube) es un **proveedor de facturación electrónica** (CO, CR, PA, PE, DO), no un ERP.
- **Las uvas (productos):** sin Publicidad digital hasta que lo confirme Racimo · sin Marketing digital (MyLinks pasa a Sitio Web) · **con RMS** · Agencias se queda · lo que necesita el PMS de Pxsol queda con nota interna.
- Título de cada producto: «Qué incluye…» (no «Lo que le vendes a cada hotel»).
- **Publicidad digital** (reunión 11/11): sin «0 % de comisión»; el modelo es **fee fijo + comisión por reserva efectiva** («pagas comisión sólo por reservas realmente generadas, no por clics»). Un plan único: «El plan completo». **Nunca «Hotel Las Moras»** (existe): el hotel de ejemplo es Los Álamos.
- «Requiere el PMS de Racimo» **no va en la vista pública** (RMS, POS, Huésped+): se dice en la demo (11/11).
- Footer legal (términos y privacidad) quedó pendiente con Marketing: Racimo es marca blanca y no puede usar los de Pxsol (11/11). Racimo podrá editar textos simples desde el editor de Nexus cuando la web pase ahí.

## 3 · Gráfica de Racimo

### La retícula del manual (no la Trama de puntos de Pxsol)
Marketing (09/10) pidió menos gradientes y más **retícula** «para no parecerse a Pxsol y verse menos IA». Se aplicó en el brochure, en el carrusel y en las V2 de ads.
- Malla cuadrada verde al 8 % (líneas de 2 px) + círculo tangente inscripto violeta al 17 % por celda, trazo 1,5, **módulo 120** (96 en PMAX).
- Una **celda «señal»** con el círculo verde (como `.grid-signal` de la web).
- Círculo sólido sangrado por un borde en algunas hojas, alternando violeta y verde.
- Los resplandores (radial + blur) se **ocultan**, no se borran.
- Fuente: ASSETS `Acento/Retícula` `15:122`. Referencia web: `home.css` `.ret-bg`, `.bleed`.
- Es un elemento propio de Racimo: la prohibición de cuadrículas decorativas de `NO-MUY-IA.md` es para las gráficas de Pxsol.

### Continuidad entre hojas del brochure (aprobado 09/10)
Para que el PDF paginado se lea continuo, los elementos que cruzan de una hoja a la otra son **gemelos**: mismo x, y −1080 en la hoja siguiente. Si se toca uno, se actualizan los dos.

### El racimo como acento
El dibujo de la web (10 uvas 4/3/2/1, tallo, hoja llena y hoja de línea) escalado para que cada uva mida un módulo (120) y calce en las celdas. Uvas con trazo verde de 2 px y relleno del fondo. Cuando está el racimo, la señal se apaga.

### Órbitas de los héroes (web, 04/11)
- Un solo componente de tarjeta, **mismo ancho y alto en los 9 productos**, siempre delante de la uva, más logos oficiales en circulitos. En el celular quedan quietas en las esquinas.
- **Tarjetas legibles, nunca cortadas, todas del mismo tamaño**. Las tarjetas de texto «muy pobres» se reemplazaron.
- Las imágenes que orbitan la uva giran en todos los productos igual que en Channel.

## 4 · Pantallas y videos

- **Pantallas del PMS real de Racimo, anonimizadas:** `sistema-pxsol/pantallas/racimo-pms/` (con `INVENTARIO.md`) y `sistema-pxsol/herramientas/captura-pms-anonimizada/`. Para inventar datos de ejemplo sólo en el navegador (nunca escribir en el sistema): `datos-de-ejemplo.js`.
- **Racimo permite pantallas inventadas** cuando la captura real está vacía o pobre: HTML con la estética real y Hotel Los Álamos, renderizado a 2x o 3x. Fuente: `racimo-web/tools/pantallas-inventadas/`.
- **Capturas de clientes reales nunca** (la de CRM que mandó Racimo tenía nombres y teléfonos): se rehace con datos inventados.
- **Videos que corren solos**, con opción de saltear. El scroll interactivo confundía («parece que la página está trabada»). Velocidad: `VEL_VIDEO` en `assets/producto.js` (0,65 desde el 10/11).
- **Video de producto = interno ↔ lo que ve el cliente** («me encanta el video de Huésped+!!», 13/11): cada idea en dos tomas, la pantalla del sistema y el celular del huésped con la app del hotel. La historia cierra con el mismo huésped, el mismo pedido y el mismo mensaje en las dos tomas.
- Web: el video arranca con la web real del hotel, no con el gestor. Mostrar escritorio y celular. Motor: abre con el motor completo (fechas, huéspedes, cupón, Buscar).

## 5 · Logos de resellers (tira «Quiénes revenden»)

- Tira animada estilo Pxsol, sin decir qué compra cada cliente. Logos oficiales pasados a blanco en `assets/clientes/`.
- **Afuera** (tienen marca blanca): Marketing Hotelero, Grupo Lois, RoloviSoft. **Adentro (10/11):** TOTVS, Admintour, Hestia, SisHotel, Seven Suite, HSystem, Paxer, Innkeeper's, Foco, My Tool, SiH, Presik y Telecsa. **Faltan** Cisse, Winpax y Arespe: pedírselos a Racimo.
- **Receta para pasar un logo a blanco:** los directorios (RoomCloud) sirven sólo para identificar el logo. El original se baja del sitio oficial (el `<img>` con «logo», el svg del header o el raster embebido en un SVG). Modo **alpha** para logos blancos sobre transparente; modo **dist** para los de color (alfa = distancia al blanco × 1,9). Si es chico, LANCZOS hasta ~220 px de alto. Lo que no tiene fuente oficial se le pide a la marca.
- Al alargar la tira, alargar también la animación (38 s → 100 s).

## 6 · Técnico de racimo-web

- **Formulario:** nunca campo trampa de texto (lo llena el autocompletado de Chrome y el envío se descarta en silencio). Una línea de estado única bajo el botón. Probar con autocompletado. Va por FormSubmit al mail de resellers de Racimo. Regla general en `REGLAS-DE-ORO.md` §2.
- **Fuente Outfit:** los TTF del repo venían recortados a 114 caracteres, **sin tildes ni ñ** (04/11). Se reemplazaron por la Outfit completa de Google Fonts. **Antes de usar una fuente, chequear con fontTools que tenga áéíóúñ¿¡.**
- **Caché:** archivos de imagen nuevos con otro nombre (`-v2`) y CSS/JS con `?v=fecha`. Para probar, `?algo=n` o Ctrl+Shift+R, y verificar que el deploy de Vercel terminó antes de decir «probalo».
- El cartel del medio del video sale de `tools/video/escenas.json` → `ajustes.titular`, además de `real-videos.jsx`: cambiar los dos.
- Resaltar una frase larga en el celular: `display:inline` + `box-decoration-break:clone`.
- **Glitches en fundidos:** clave de React por toma (tramo + índice), nunca por `src`. Entre tomas del mismo objeto, la cámara de fin de una = la de inicio de la siguiente.

## 7 · Ads y orgánico (Channel Manager, 09/10)

- Ads: 6 versiones × 6 formatos (sección `2057:1537`). Orgánico: carrusel continuo, post y 3 stories (`2059:78`).
- Motion nativo de Figma de 12 s trasladado desde Meta a los demás formatos por rol de capa. Carrusel de 8 s con los chips sólo en fundido, para no romper la tira continua.
- Export: en la carpeta del proyecto, `RACIMO/ADS/V1…V6/` y `ORGÁNICO/…`, MP4 + PNG con el nombre del frame.
