# Sistema de diseño de la WEB de Pxsol (pxsol.com)

**Para toda landing o página web de Pxsol hoteles.** Pedido de Marketing y Diseño, 05/11/2026: «unificar todas las páginas con el sistema de la página de Pxsol». Para lo que va en una página web, **este documento manda sobre `tokens.md`**: los tokens siguen rigiendo para piezas, brochures, ads y video.

**Cómo se armó:** se midieron con Chrome los estilos computados de 19 páginas (home, precios y 17 productos), el 05/11/2026.
- Datos crudos: `sistema-pxsol/referencias/web-pxsol-2026-11-05/medicion-estilos.json`.
- Capturas de página entera: `sistema-pxsol/referencias/web-pxsol-2026-11-05/capturas/`.
- Script de medición: `sistema-pxsol/herramientas/medir-web-pxsol.py`. Conviene volver a correrlo si la web cambia.

Las páginas de referencia, porque son las más consistentes: **PMS, Channel Manager, Motor de reservas, CRM, POS, GDS y ERP**.
Hay dos que se apartan y **no hay que copiarlas**: *App Conversaciones* y *Redes sociales*, que tienen titulares en Light con itálica. Son anteriores a este sistema.

**Vale desde el primer borrador para TODA landing**, también las de campaña y las de webinar, incluida VR (19/11: la landing de webinar VR salió con el H1 en Light). Jerarquía fija: H1 500, bajada 20/30 en 400, H2 600 con resalte de color sin itálica, H3 400 con la clave en 600. Los colores son los de cada marca.

---

## 1 · Tipografía

**Work Sans** en todo. Inter, sólo dentro de las interfaces simuladas. **No se usa itálica en títulos. El énfasis va con COLOR.**

| Rol | Peso | Tamaño / interlínea | Tracking | Color | Dato medido |
|---|---|---|---|---|---|
| **H1 del hero** | **500** | **52 / 53–62 px** | −1,04 px (−2 %) | #212529 en claro, blanco en oscuro | 12 de 18 páginas |
| Bajada del H1 | 400 | 30 / 32 px | normal | #212529 | PMS |
| **H2 de sección** | **600** | **46 / 52 px** | −0,92 px (−2 %) | #212529 · #060707 · #000017 | 108 de 170 |
| H3 de tarjeta | 400 con la **palabra clave en 600** | 19 px | normal | #212529 | tarjetas de Funcionalidades |
| H3 de bloque | 500–600 | 24 / 34 px | normal | | |
| Cuerpo | 400 | **16 / 24 px** | | **#4A4F57** | 424 de 450 párrafos |
| Cuerpo de tarjeta | 400 | 14 / 22,7 px | | #4A4F57 | |

- **Acento en los títulos:** la palabra clave va **en el color del producto**, con **el mismo peso** y sin itálica. Ejemplos: «Funcionalidades del **PMS**», «¿Qué es un **Channel Manager**?», «¿Por qué usar Pxsol **CRM** en tu hotel?».
- En celular, el H1 baja a 38/44 y el H2 a 32/38.
- ⚠️ Esto **reemplaza**, en web, la regla de «titulares Light o Regular con itálica» (`tokens.md` §2). Esa regla sigue vigente para placas, brochures, ads y video.

## 2 · Color de cada producto EN LA WEB (medido)

⚠️ **No son los mismos que las rampas del DS de `tokens.md`.** En una página web se usa el de esta tabla.

| Producto | Acento en la web | Ícono de tarjeta (fondo) |
|---|---|---|
| PMS | **#4AB29C** | #BFE4DA |
| Channel Manager | **#C00001** | |
| Motor de reservas | **#C00001** | |
| CRM & Email | **#F1C200** (#E7C200 en texto chico) | |
| POS | **#C03675** | |
| Agentes IA · GDS | **#492598** | rgba(134,84,244,.12) |
| Página web | **#89C350** | |
| Pxsol Ads | **#00B1ED** | |
| Huésped+ · B2B | **#4D76B1** | |
| RMS | no se midió: usar el del DS **#8519D9** | |
| Rojo Pxsol (logo, avisos) | #D20A11 / #C00001 | |

- **Channel Manager:** rojo en los H2 y naranja (#FF7316, DS) en su ícono cuando aparece en una rueda o hub de productos.
- **Pxsol Ads:** el resalte del H1 y de los H2 es #00B1ED (unificado el 05/11; el #0C73A6 era de una regla vieja).
- **Una página = un acento.** Se usa el color de su producto en el título, en los íconos y en los detalles. No se mezclan colores de otros productos, salvo cuando se nombra a otro producto (por ejemplo, el chip de «Channel Manager» en un testimonio).
- **Un producto nunca le presta su color a otro.** Cuando aparecen varios (la rueda o el hub de Ads, 05/11), cada uno lleva el suyo en su ícono y su etiqueta, y la tarjeta queda blanca.

## 3 · Superficies y fondos

- **Fondo de la página:** **#F7F8F8**. Las secciones claras van **sin fondo propio**, directo sobre ese gris.
- **Bloques oscuros** («Suite completa…», «Optimiza tu hotel…», «Conocé a tus huéspedes…»):
  - fondo **#08080C / #0B0B12 / #000017**, o un degradé de #01011D a #0D0F3A;
  - **margen de 20 px a los costados** y **radio de 26 px**, con 60 a 125 px de padding.
- **Banda de prueba** («Prueba Pxsol PMS»): degradé de #F7F7F7 a #E7F1FA, a sangre.
- **Banner de CTA claro:** degradé de rgba(231,241,250,.5) a rgba(221,126,133,.35) a rgba(210,10,1,…), con radio de 20 px y 20 px de margen.
- **No se usa:** halos de colores sueltos, lavanda inventada, beige, verdes o celestes de relleno, glass ni texturas.
- **Tampoco medias lunas de color** (16/10, el criterio: «nada que ver con el diseño de Pxsol»), aunque `tokens.md` las habilite para piezas. En su lugar, **órbitas punteadas sutiles y quietas**, con logos y puntos de sincronización.
- ⚠️ El 16/10 se había pedido «fondo continuo» con halos celestes y rojos que cruzaran de una sección a otra. **Quedó reemplazado el 05/11** por el gris liso #F7F8F8 y los bloques oscuros. Lo que sigue valiendo de ese pedido: que la página se lea como **una sola pieza fluida**, no como slides sueltas.

## 4 · Componentes

**Tarjeta (el componente más usado):**
- blanca, con **radio de 20 px**, sin borde;
- sombra: `0 1px 2px rgba(1,14,61,.04), 0 14px 32px -18px rgba(1,14,61,.18)`;
- padding de 26 / 24 / 28 px y 22 px de separación entre tarjetas.
- Variante con borde: `1px solid #E6ECEA` y radio de 18 a 20 px.

**Ícono de tarjeta:** cuadrado de **38 px con radio de 11 px**, fondo en el tono claro del producto e ícono de trazo en el color del producto. Va arriba a la izquierda de la tarjeta.

**Botón principal (CTA):** píldora de **56 px**, con **radio de 100 px** y fondo **#0B0B12**.
- Texto blanco de **16 px en peso 500**, con padding de 15 × 30 px.
- El texto va en minúscula y con flecha: «Probar ahora →».
- **No** va en mayúsculas ni en rojo. El rojo queda sólo para el submit de un formulario o la marca.
- Secundario: blanco o con borde. Sobre un fondo oscuro, se invierte: fondo blanco y texto #0B0B12.

**Píldora de producto:** de 40 a 44 px de alto, con el color del producto al 10 a 20 % de fondo.

**Tarjeta con degradé a #E7F1FA** (`.hab-card`): es **sólo de Ads**. No se usa en otras páginas.

**Énfasis sobre fondo oscuro:** en un color claro con contraste, liso. Nunca un degradé oscuro (Channel, 17/11) ni un degradé de dos colores sobre una palabra corta.

**Mockup de navegador:** siempre con los tres puntos de color (#FF5F57, #FEBC2E, #28C840), la URL en una píldora y un borde. Si los puntos quedan claritos, «no se nota que es un navegador» (17/11).

**Epígrafe del hero:** píldora con medallón e ícono del producto, más el nombre largo del producto («+ Property Management System», «+ Sin Overbooking», «+ Plataforma de Comunicación»).

**Pestañas dentro de bloques oscuros:** lista vertical de botones con radio de 8 px; el activo lleva borde del color del producto. A la derecha va la pantalla real del producto.

**Prueba social:** avatares + «+1800 alojamientos sumando **huéspedes felices**» (con el remate en rojo) + logos de clientes en movimiento.

**Preguntas frecuentes:** medido el 05/11, acordeón con filas blancas de radio 12 y «+» en el color del producto. **Desde el 17/11, en las páginas de producto renovadas va un solo componente compacto en tarjetas de 2 columnas**, sin la columna gigante «Preguntas frecuentes» (el criterio: «que no haya que scrollear tantísimo»). Ver `WEB-PAGINAS-PRODUCTO.md` §6.

## 5 · Medidas

- **Contenedor:** 1240 px máximo, con 28 px de padding a los costados. El hero en tarjeta usa 1296 px; ver `LANDINGS.md`.
- **Padding de sección:** **74 px** arriba y abajo en las secciones claras, y de 96 a 108 px en los bloques oscuros.
- **Cabeza de sección:** H2 **centrado** y bajada de 16 a 18 px centrada, con un ancho máximo de unos 760 px.

## 6 · La estructura de una página de producto (plantilla)

Este es el orden que repiten PMS, Channel Manager, Motor, CRM y POS:

1. **Menú v2 + hero:** claro u oscuro, con epígrafe, H1 en 500, bajada, «Probar ahora →» y el producto (mockup o pantalla real).
2. **Prueba social:** «+1800 alojamientos…» con los logos.
3. **Bloque oscuro** con pestañas, pantalla real y KPIs (en el PMS: «Suite completa de gestión hotelera»).
4. **«Funcionalidades (claves) del {Producto}»:** grilla de 3 × 2 tarjetas con ícono.
5. **«¿Qué es un {Producto}?»:** cabeza centrada más un diagrama, con tarjetas a los dos lados unidas por líneas punteadas a una tarjeta central, o texto con imagen.
6. **Bloque oscuro «Optimiza…»:** pasos o un carrusel.
7. **«¿Por qué usar Pxsol {Producto}?»:** 3 tarjetas con foto.
8. **Integraciones:** logos en pastilla + «Ver integraciones».
9. **Banda de prueba:** «Prueba Pxsol {Producto}».
10. **Testimonios:** «Más de 1800 alojamientos **sumando huéspedes felices**».
11. **Preguntas frecuentes.**
12. **«También podría interesarte»:** notas del blog.
13. **Formulario de prueba gratis:** «PRUEBA GRATIS POR 14 DÍAS».
14. **Footer global real.**

Una landing de campaña no necesita las 14 secciones. Toma **las que le sirven, en este mismo orden y con estos mismos componentes**.
