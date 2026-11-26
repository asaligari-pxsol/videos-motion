# Inventario de marca

Qué hay en `/marca/` y —sobre todo— **qué falta**.

⚠️ **Nunca se genera ni se dibuja un logo de Pxsol ni un ícono de reemplazo.** Si el archivo no
está, la entrada correcta es **«falta, pedírselo a Diseño»**. Un placeholder inventado en una
pieza que muestra el producto es peor que una omisión.

Verificado archivo por archivo el **22 sep 2026**.

---

## ✅ Logo — completo · `/marca/logos/`

Los cuatro oficiales, del design system:

| Archivo | Uso |
|---|---|
| `pxsol-logo.svg` | logotipo completo, **fondo claro** |
| `pxsol-logo-white.svg` | logotipo completo, **fondo oscuro** |
| `pxsol-isotipo.svg` | sólo la X, fondo claro |
| `pxsol-isotipo-white.svg` | sólo la X, fondo oscuro |
| `logotipo-px-blanco-rojo-2.svg` | logotipo PXSOL blanco con X roja `#C00001`, el que carga el PMS real (bajado de nexus el 08/10/2026) |
| `pxsol-isotipo-px-blanco-rojo.svg` | **isotipo PX** del encabezado del PMS: P blanca + X roja, armado con los paths P y X del logotipo anterior (sin redibujar) |

**Reglas:**
- El logotipo es `PXSOL` en Negro Grafito con **la X como trazo angular rojo**. No es una
  tipografía con una letra de color: **la X es una forma gráfica propia**.
- **Nunca tipearlo como texto.** *"Never recreate the logo by hand (typeface + a drawn X) — it is
  wrong every time."*
- Se puede animar la **entrada** (escala, opacidad, el trazo de la X dibujándose). **No se rota,
  no se deforma, no se le agrega glow.**
- Prohibidos: cambio de tono, colores invertidos, fondos no contrastantes, deformaciones, exceso
  de efectos.

⚠️ **Existe una versión distinta circulando.** En `pxsol-hotelga-tv/assets/marca/` hay un
`PXSOL-logo-color.svg` cuyo hash **no coincide** con el oficial, más doce PNG sueltos («Logo 2
(5).png», reducciones sin criterio). **No son fuente.** Manda el de acá.

⚠️ **`11 Navegador PMS.dc.html` carga el logo por URL remota**
(`nexus.getpxsol.com/api/marketing-asset/logotipo-px-blanco-rojo-2.svg`). Para render offline hay
que apuntarlo a `/marca/logos/pxsol-logo-white.svg`.

---

## ⚠️ Íconos — parciales · `/marca/iconos/`

### Lo que hay: 11 íconos **de producto**

```
ads · b2b · channel-manager · conversaciones · crm · erp · gds
gestor-de-reputacion · motor-de-reservas · punto-de-venta · web
```

SVG monocromo. **El color del producto va en el fondo, la cápsula o el acento — nunca en el
ícono.**

### Lo que falta

| Falta | Nota |
|---|---|
| Ícono de **PMS** | no está en el set, y es el módulo central |
| Ícono de **RMS** | no está |
| Ícono de **Huésped+** | no está |
| Ícono de **Agentes de IA / Pxsol IA** | no está |
| Ícono de **Redes Sociales** y **MyLinks** | no están como archivo — **pero sí está resuelto**: ver abajo |

**Pedírselos a Diseño.** Salen del Figma `GRÁFICAS DE PRODUCTOS 2026` → página
`💥 ICONOS DE PRODUCTOS`.

### Íconos de interfaz: **no son archivos**

El producto usa **Lucide**. En código va el paquete `lucide-react` con versión fija —**no** el
CDN `unpkg.com/lucide@latest`, que no sirve para render offline y no es reproducible.
Especificación: grilla 24×24, trazo 1,5-1,8, extremos redondeados.

**`11 Navegador PMS.dc.html` declara el ícono Lucide de cada ítem del rail**, así que para
cualquier módulo del menú el ícono correcto **no hay que inventarlo ni pedirlo**: está ahí.
Ejemplos del grupo Marketing: `globe` (Sitio Web) · **`share-2` (Redes Sociales)** ·
**`link` (MyLinks)** · `bar-chart-3` (Panel de Analytics).

---

## ✅ Tipografías — completas · `/marca/tipografias/`

| Archivo | Familia | Uso |
|---|---|---|
| `WorkSans-VariableFont_wght.ttf` | **Work Sans** variable | titulares y texto de marca — todo lo que es **del video/pieza** |
| `WorkSans-Italic-VariableFont_wght.ttf` | Work Sans Italic variable | **el énfasis va acá**, no en un peso más grueso |
| `GeistMonoVariable.woff2` | Geist Mono variable | sólo si aparece en una pantalla del DS |

**Inter no está acá y es correcto**: vive **únicamente dentro** de las pantallas de producto,
porque es la UI del producto, y se carga por `@remotion/google-fonts/Inter` o equivalente.
**Work Sans vive afuera.** Ese límite no se cruza.

**Roboto** aparece en mockups viejos. **No se autoría con ella.**

⚠️ **El peso del titular tiene un conflicto abierto** — ver `/sistema/tokens.md` §6.1.

---

## ✅ Logos de terceros — `/marca/logos-terceros/` (28 sep 2026)

Los que entraron al video de FITPAR. **La receta —cuándo puede ir un logo, cómo se prepara y
cómo se iguala— está en `/sistema/logos-terceros.md`.**

| Carpeta | Qué hay |
|---|---|
| `tarjetas-ota/` | Las **10 tarjetas de OTA** de Diseño, PNG 732×432 con sombra: Booking, Expedia, Airbnb, Despegar, Agoda, Almundo, Hotelbeds, Hyperguest, Tripadvisor, trivago |
| `listos/` | PNG **recortados a la tinta** (≥1600 px, salvo Factura-Lista 775) + `logos.json` con aspecto e `ink`. **Pagos:** Mercado Pago, Visa, Mastercard, PayPal, Stripe · **Metabuscadores:** Google Maps, Meta, Tripadvisor, trivago · **Fiscal:** ARCA, SII, Siigo, TRA, Factura-Lista |
| `originales/` | Lo que llegó, tal cual, más los vectores conseguidos para SII y Siigo. `listos/` se regenera con `python herramientas/prep-logos.py` |
| `listos/gds/` · `listos/canales/` | **16/10/2026**: Galileo by Travelport (fondo blanco pasado a transparente, 402 px: sólo para tamaños chicos) y RoomBeast Chile (3515 px) |

⚠️ **Estado de cada uno que no está completo:**

| Logo | Qué pasa |
|---|---|
| **ARCA** | llegó **sólo en blanco**; en `listos/` está pasado a `#1A1A1A`. Falta la versión oficial en color, si existe |
| **Meta** | el archivo «lockup» trae **sólo el símbolo** (∞), sin la palabra |
| **SII** | vector de **Wikimedia Commons**: sii.cl sólo publica un JPG de 163 px |
| **Siigo** | `Logo.svg` de siigo.com, que viene en blanco, **pasado a `#00A3FF`** (el azul medido del PNG oficial) |
| **Autocore** | Pagos para hoteles (Bogotá, autocore.pro). Su único logo publicado es un PNG de 90 px (`autocore-oficial-90px.png`); el SVG de su web está roto (`…ROTO-no-usar.svg`). **`autocore-reconstruido.svg` / `-2400px.png`**: calcado del oficial el 17/11/2026 (hexágono #0072F0, filete blanco, «auto / core» en Poppins SemiBold). Reemplazar si llega el vector oficial |
| **Amex, Cabal** | aparecen en la 09.D y **no hay archivo** |
| `EXPEDIA-2560-raster-en-svg.svg` | llegó como `EXPEDIA.png` pero es un **SVG con una imagen adentro** (por eso «no abría»). Se copió el 16/10 con nombre claro; para trabajar se usa `EXPEDIA.svg` |
| `google-maps-28px.webp`, `sii-oficial-163px.jpg`, `siigo-oficial-300px.webp` | copiados el 16/10 sólo como respaldo: **demasiado chicos**, no se usan |
| `*-raster-en-svg.svg` (Airbnb sobre gradiente, Despegar.com, PayPal negro) | SVG que por dentro son PNG: respaldo, no vector |

### Nuevos del 16/10/2026 (carpeta `Downloads\LOGOS OTAS` de Diseño)

| Archivo | Qué es | Estado |
|---|---|---|
| `originales/travelport-logo.svg` | **Travelport**, vector limpio (195×24) | ✅ listo para usar |
| `originales/galileo-by-travelport.png` → `listos/gds/` | **Galileo by Travelport**, 402×125 | ⚠️ chico: sirve en chips, no a 4K |
| `originales/roombeast-chile.png` → `listos/canales/` | **RoomBeast** (Chile) | ✅ 3646 px |
| `referencias/racimo/cm-canales-de-venta-racimo-1920x1000.png` | captura de Canales de venta en **Racimo** (no es un logo) | referencia |

### Descargados de las fuentes oficiales (16/10/2026)

| Marca | Archivo en `listos/` | De dónde sale | Estado |
|---|---|---|---|
| **Hostelworld** | `canales/hostelworld.svg` (+ lockup e ícono en `originales/`) | CDN oficial de hostelworld.com (`sc.hwstatic.com/wds/logos/brand/`) | ✅ vector oficial |
| **Sabre** | `gds/sabre.png` (2460×536, transparente) | sabre.com (`/app/uploads/2025/10/sabre_logo_black.png`) | ✅ oficial, negro |
| **Amadeus** | `gds/amadeus.svg` | Wikimedia Commons «Amadeus Organization logo 2024» (CC0, tomado de amadeus.com). Comparado contra el PNG oficial de amadeus.com (`originales/amadeus-oficial-208px.png`, muy chico): **coinciden** | ✅ vector |
| **VRBO** | `canales/vrbo.svg` | Wikimedia Commons «Vrbo.svg» (CC BY-SA 4.0). vrbo.com bloquea las descargas automáticas (error 429) | ⚠️ vector de Commons: **confirmar contra vrbo.com** antes de una pieza pública |
| **Travelport** | `gds/travelport.svg` | travelport.com (`/travelport-logo.svg`, idéntico al de la carpeta de Diseño) | ✅ vector oficial |

### Canales sumados (27/10/2026, kit Channel Q4)

| Marca | Archivo en `listos/` | De dónde sale | Estado |
|---|---|---|---|
| **PriceTravel** | `canales/pricetravel.svg` | pricetravel.com (`/assets/img/pt-color-full.svg`). El SVG oficial **traía un `<script>` de rastreo adentro: se sacó** (también en `originales/`) | ✅ vector oficial |
| **Amichi** | `canales/amichi.png` (626×116, transparente) | amichi.com.ar: el logo del pie (`footer_logo.png`, blanco + celeste) con el blanco pasado al azul `#0A1D61` del logo del encabezado (`logo-2026.jpg`, guardado en `originales/`) | ⚠️ raster oficial recoloreado; sin vector. Pedir el vector si hace falta grande |
| **Almundo** | `canales/almundo.svg` | copia de `originales/almundo.svg` | ✅ vector |

**Sin logo, y con motivo:**
- **Pegasus**: `pegs.com` hoy **redirige a Cendyn** (la marca Pegasus se integró a Cendyn). No se reemplaza por el logo de Cendyn sin confirmarlo con Producto.
- **Worldspan**: la marca es de **Travelport** desde 2007 y ya no tiene sitio propio (`worldspan.com` no responde). No hay logo oficial vigente.

Ambos figuran en la Ficha de Producto de Channel (GDS Xenia, 14/10): **preguntar a Producto** si se siguen nombrando así.

### Pagos · descargados de las fuentes oficiales (19/10/2026)

PNG en `listos/pagos/` rasterizados a 2400 px con Edge, recortados a la tinta y medidos (`ink` en
`listos/logos.json`), igual que el resto. Ya están en `SRC` de `herramientas/prep-logos.py`.

| Marca | Archivo en `listos/` | De dónde sale | Estado |
|---|---|---|---|
| **Wompi** | `pagos/wompi.png` (2400×562) | CDN oficial de wompi.com (`public-assets.wompi.com/brand_wompi/logos/logo-primary.svg`) → `originales/wompi-oficial.svg` | ✅ vector oficial. La versión principal es **grafito `#2C2A29`**, no tiene color; la `logo-secondary.svg` del mismo CDN es la blanca |
| **Payway** | `pagos/payway.png` (2400×400) | payway.com.ar (`/sites/default/files/2026-07/Logo-footer-blanco.svg`) → `originales/payway-oficial-blanco.svg` | ⚠️ vector oficial **sólo en blanco** (`#f5f7f9`): en `listos/` se pasó al azul **`#0069B5`**, medido en la pieza oficial «Normativa No impresión de comprobantes» (PDF de payway.com.ar/piezas-comunicacion, `originales/payway-pieza-oficial-normativa.pdf`); sus trazados, extraídos sin redibujar, quedan en `originales/payway-azul-extraido-de-pieza-oficial.svg` y coinciden con el SVG del sitio. El `/themes/payway_bootstrap/logo.svg` del header es el **logo viejo de Prisma**: no usar |
| **Webpay** | `pagos/webpay.png` (2370×765) | Brandbook de Transbank, Recursos (`publico.transbank.cl/documents/20129/51630602/logo-webpay.zip`, también en transbankdevelopers.cl/brand-assets) → `originales/webpay-oficial.svg` (SVG «Fondo Blanco 800 px») | ✅ vector oficial, lockup con «transbank» |
| **Webpay Plus** | `pagos/webpay-plus.png` (2368×564) | Ídem (`…/logo-webpay-plus.zip`) → `originales/webpay-plus-oficial.svg` | ✅ vector oficial. Es el producto de e-commerce; el blog de Pxsol dice «WebPay» a secas |
| **Izipay** | `pagos/izipay.png` (2390×763) | Portal oficial de developers (`developers.izipay.pe/logo/light.svg`) → `originales/izipay-oficial.svg` | ✅ vector oficial. `www.izipay.pe` bloquea las descargas automáticas (403) |
| **Fiserv** | `pagos/fiserv.png` (2400×1205) | fiserv.com (`/content/dam/fiserv-ent/final-files/digital-graphics/fiserv-com-graphics/fiserv-logo-orange-ff6600.svg`) → `originales/fiserv-oficial.svg` | ✅ vector oficial, naranja `#FF6600` |

Ninguno es raster-en-svg. Respaldo para mostrarlos: Payway y WebPay figuran en el blog de Pxsol
(ver `sistema/logos-terceros.md` §1); **Wompi, Izipay y Fiserv necesitan su respaldo** antes de ir
a una pieza.

---

## Fotografía — no hay archivos

No hay banco de imágenes en este repo. Lo que dice el DS sobre el estilo, para cuando haga falta
pedirlas:

- **Fotografía real**, cálida y natural: recepcionistas de hotel, huéspedes con smartphone,
  exteriores de hotel con paletas de atardecer frío.
- **Siempre en hoteles reales**, nunca stock de oficina lifestyle.
- **Las fotos van dentro de tarjetas**, nunca a sangre.
- **Los screenshots de app** van rectos, a resolución completa, sobre blanco — **nunca inclinados**
  en iso o perspectiva.

**Capturas de webs de hotel reales:** hay 6 en `pxsol-hotelga-tv/public/webs/` (Diplomatic,
Internacional Mendoza, Zielo Asunción, Parque Hotel Manantial Encarnación). No se copiaron acá
porque son material de un proyecto, no del sistema.

---

## Resumen

| | Estado |
|---|---|
| Logo | ✅ completo, 4 variantes |
| Tipografías | ✅ completas, 3 archivos |
| Íconos de producto | ⚠️ **11 de ~15** — faltan PMS, RMS, Huésped+, Agentes IA |
| Íconos de interfaz | ✅ resueltos por Lucide + el rail de `11 Navegador PMS` |
| Fotografía | ❌ no hay banco; sólo el criterio |

### Isotipos de pagos (19/10/2026) · `listos/isotipos/`

Pedido: en tablas y tarjetas con muchos proveedores, usar **sólo el isotipo** (o sólo el logo), nunca el logotipo completo amontonado.

| Isotipo | De dónde sale |
|---|---|
| `mercado-pago-isotipo.png` | recorte del símbolo (apretón de manos) de `listos/pagos/mercado-pago.png` |
| `paypal-isotipo.png` | recorte de la «P» doble de `listos/pagos/paypal.png` |
| `payway-isotipo.png` | recorte de la «W» de `listos/pagos/payway.png` |
| `wompi-isotipo.png` | recorte del símbolo de `listos/pagos/wompi.png` |
| `stripe-isotipo.png` | ícono oficial de Stripe (favicon de su CDN, `images.stripeassets.com/.../favicon.svg`, guardado en `originales/stripe-icono-oficial-favicon.svg`), rasterizado a 1024 px |

**Sin isotipo:** Webpay, Visa, Izipay y Fiserv sólo tienen logotipo, así que se usa el logo.
