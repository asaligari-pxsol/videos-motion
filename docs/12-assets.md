# 12 · Registro de assets — de dónde sale cada cosa

**Para qué existe este archivo.** Cada vez que arranca una pieza nueva —un video de motion, un
screencast de producto, una placa— la primera media hora se va en buscar dónde está el logo, si
los íconos son archivos o un paquete, cuál de las tres carpetas de capturas es la buena. Esto es
ese mapa, y **dice también qué NO usar**, que suele ser la parte que falta.

Actualizado el **22 sep 2026**.

---

## La regla de las dos carpetas

| | Qué es | Quién la consume |
|---|---|---|
| **`public/`** | Lo que el video **efectivamente usa**. Todo lo de acá está cableado. | `staticFile()` de Remotion |
| **`assets/`** | El **depósito**: material crudo, kits de marca, capturas sin procesar, cosas que todavía no se cablearon. | nadie en runtime |

**Un archivo en `assets/` no está en el video.** Pasar de `assets/` a `public/` es trabajo:
recortar, convertir, medir. Ver §Capturas y §Logos de terceros.

---

## 1 · El logo de Pxsol

⚠️ **Hay dos versiones distintas en el repo y no son el mismo archivo.** Verificado por hash:

| Archivo | Hash | Veredicto |
|---|---|---|
| `assets/claude-design/_ds/.../assets/pxsol-logo.svg` | `90a6df…` | ✅ **el oficial** |
| `public/ds/pxsol-logo.svg` | `90a6df…` | ✅ copia del oficial, es el que usa el video |
| `assets/marca/PXSOL-logo-color.svg` | `680ee2…` | ⚠️ **distinto — no usar** |

**Manda el del design system.** `assets/marca/` es material viejo que quedó: trece archivos entre
PNG de "Logo 2 (5)", "Logo 3 (1)" y reducciones sin criterio. No se borró por las dudas, pero
**no es fuente**.

Las cuatro variantes oficiales, en `_ds/assets/` y copiadas a `public/ds/`:

```
pxsol-logo.svg          fondo claro
pxsol-logo-white.svg    fondo oscuro
pxsol-isotipo.svg       solo la X
pxsol-isotipo-white.svg
```

⚠️ **Nunca tipear «PXSOL» como texto.** El logotipo es `PXSOL` en Negro Grafito con **la X como
trazo angular rojo**: no es una tipografía con una letra de color, es una forma gráfica propia.
El README del DS es textual — *"Never recreate the logo by hand (typeface + a drawn X) — it is
wrong every time."* Se puede animar la **entrada** (escala, opacidad, el trazo de la X
dibujándose); no se rota, no se deforma, no se le agrega glow.

---

## 2 · Íconos

**No son archivos: es el paquete `lucide-react`**, con versión fija en `package.json`.
24×24, trazo 1.5, line-style.

⚠️ **No usar el CDN.** Los exports de Claude Design cargan lucide desde
`unpkg.com/lucide@latest`, que no sirve para render offline y además no es reproducible.

⚠️ **Si un ícono del producto no existe en Lucide, no se inventa.** Del playbook de motion:
*"es mejor no poner ícono que poner un cuadrado gris de relleno. Un placeholder inventado en una
pieza que se vende como «así se ve el sistema» es peor que una omisión."* Si hay que dibujarlo, se
respeta el lenguaje de Lucide y **se declara al entregar que son equivalentes**, no los originales.

**Íconos de producto de Pxsol** (los de la grilla de módulos): están dentro de
`assets/claude-design/assets/`, que trae el export.

---

## 3 · Tipografía

Las tres familias viven en `assets/claude-design/_ds/fonts/`:

| Archivo | Familia | Dónde va |
|---|---|---|
| `WorkSans-VariableFont_wght.ttf` | **Work Sans** | titulares, texto de marca — todo lo que es **del video** |
| `WorkSans-Italic-VariableFont_wght.ttf` | Work Sans Italic | el énfasis va acá, no en un peso más grueso |
| `GeistMonoVariable.woff2` | Geist Mono | sólo si aparece en una pantalla del DS |

**Inter** no está en `_ds/fonts/`: se carga por `@remotion/google-fonts/Inter` y vive
**únicamente dentro de las pantallas de producto**, porque es la UI del producto. Work Sans vive
afuera. Ese es el límite y no se cruza.

⚠️ **El peso del titular está sin cerrar.** Tres fuentes dan tres valores —Light/Regular, 500, y
SemiBold 600— y ninguna está marcada como superada. **Preguntar antes de maquetar un titular.**
Lo que sí está cerrado: cuerpo en 400, énfasis en itálica, y **nunca bajar jerarquía con
opacidad** (se baja con `#55555C` sólido o cambiando el recurso).

---

## 4 · Pantallas de producto — los `.dc`

`assets/claude-design/*.dc.html`, **doce archivos, de sólo lectura.** Son la fuente de verdad del
diseño: transcripciones de capturas reales recreadas en Claude Design.

```
00 Sistema · 01 PMS · 02 Motor de Reservas · 03 Channel Manager · 04 Agentes de IA
05 RMS · 06 CRM · 07 Huesped Plus · 08 Pagina Web y Publicidad · 09 ERP y POS · 10 GDS y B2B
11 Navegador PMS   ← entró el 22 sep 2026
```

### ⚠️ `11 Navegador PMS` no es como los otros once, y es el más útil para un screencast

Los once primeros son **catálogos de pantallas**: cada uno trae varias secciones rotuladas con
`data-screen-label` (`05.A`, `05.B`…). **El 11 no tiene ninguna**: es **una sola pieza**, el
**shell completo del PMS a 1920×1080** — el cromo oscuro real, con header negro, logo, buscador,
la barra de scope, Soporte, notificaciones y **el rail de módulos entero y desplegado**.

Es exactamente el "cromo oscuro del PMS" que el playbook de motion manda no mezclar con el cromo
claro de Pxsol IA. Para cualquier pieza que tenga que mostrar **dónde vive** un módulo, éste es
el archivo.

**Y trae los ítems de menú reales, con su ícono Lucide declarado.** Dentro de **Marketing**:

| id | Label | Ícono Lucide |
|---|---|---|
| `sitios` | Sitio Web *(grupo: Website Editor · Popups Web · Blog · SEO · Hotel Geo · **Gestión de QR y Links** · Biblioteca de Archivos · Traducciones)* | `globe` |
| **`rrss`** | **Redes Sociales** | **`share-2`** |
| **`mylinks`** | **MyLinks** | **`link`** |
| `analytics` | Panel de Analytics | `bar-chart-3` |

⚠️ **Esto corrige lo que decía antes este documento.** Los once primeros no tienen pantallas del
Gestor de Redes ni de MyLinks —y sigue siendo cierto—, pero **el 11 sí los nombra en el rail con
su ícono oficial**. O sea que el plano de "dónde se entra al módulo" **se puede hacer con material
real**; lo que falta es el **interior** de los dos módulos.

**Cómo se busca una pantalla adentro:** por `data-screen-label`.

```bash
grep -n "data-screen-label" "assets/claude-design/05 RMS.dc.html"
```

⚠️ **«No hay transpilada» ≠ «no hay fuente».** El inventario de este repo dio por inexistentes
fuentes que estaban **seis veces**. Antes de afirmar que una pantalla no tiene fuente, abrir el
`.dc` y buscar el `data-screen-label`.

⚠️ **Qué sigue faltando.** Verificado por barrido el 22 sep 2026: **ninguno de los doce trae
pantallas del interior del Gestor de Redes ni de MyLinks** — ni composer, ni calendario de
publicaciones, ni editor de enlaces. Lo que hay es la entrada del rail (en el 11) y una fila
«Organic Social» en la analítica de Ads (08.C), que es un canal de tráfico. Para las escenas 3 y
4 del video de la suite de marketing **hace falta material nuevo**.

---

## 5 · Capturas

**Tres carpetas, y sólo una está cableada.**

| Carpeta | Qué tiene | Estado |
|---|---|---|
| `public/webs/` | **6** capturas de webs de hotel | ✅ cableadas en el mosaico 08.A |
| `public/capturas/` | 3 de Agentes IA, **con blur** | ✅ cableadas |
| `assets/capturas/` | 7 crudas: 3 de Agentes sin blur + 4 de Diplomatic e Internacional | depósito |

**Las 6 de `public/webs/` — cuatro hoteles, dos paraguayos:**

```
diplomatic-home · diplomatic-habitaciones · internacional-home    1919×922, sin recortar
zielo-home · zielo-habitaciones · manantial-home                  1900×730, YA recortadas
```

⚠️ **No comparten lienzo**, y por eso cada una declara su nativo en `webPlanes.tsx`. Las tres
paraguayas llegaron como PNG de 1917×927 y se recortaron **una sola vez al entrar**:

```bash
npx remotion ffmpeg -i entrada.png -vf "crop=1900:730:0:0" -q:v 2 salida.jpg
```

**El spec para una captura de web nueva**, que sale de cómo está armado `webPlanes.tsx`:

- Chrome maximizado en pantalla 1920×1080, **captura del viewport visible, no full-page**, zoom
  del navegador al 100 %, modo claro.
- **El buscador de disponibilidad con su botón tiene que estar visible.** No se recortan los
  costados justamente porque el botón está pegado al borde derecho.
- **Nada importante abajo de y≈730**: ahí se recorta para sacar WhatsApp, reCAPTCHA y avatar de
  chat.
- `1900` de ancho saca el riel de la barra de scroll.
- **Hotel demo con datos ficticios** (regla dura #3). Las webs que hay son públicas y de hoteles
  clientes: la regla protege datos operativos, no la portada que el hotel publica.

---

## 6 · Logos de terceros

### Lo cableado

| Carpeta | Qué |
|---|---|
| `public/otas/` | booking · expedia · airbnb · despegar · roomcloud · roomfares — **PNG** |
| `public/pagos/` | visa · mastercard · mercado-pago — **SVG** |

Los tres de `public/pagos/` **ya salen de los kits oficiales nuevos**, verificado por hash contra
`VBM_bluRGB_2025.svg`, `ma_symbol.svg` y `MP_RGB_HANDSHAKE_color_horizontal.svg`.

### El depósito — `assets/Logos externos/`, 114 archivos

Kits de marca completos de **Mastercard** (EPS + SVG), **Visa 2025**, **Mercado Pago 2025**,
**PayPal** y **Stripe**, más `LOGOS OTAS 22-09/` con SVG de Airbnb, Despegar, Booking, **Expedia
actualizado**, Google Maps, Meta y **PayPal en SVG**.

⚠️ **Tener el archivo no alcanza para cablear un logo.** Hacen falta **las dos cosas**: que la
marca aparezca en el `.dc` y que haya archivo. Hoy hay un caso incompleto de cada lado:

| | ¿En el `.dc`? | ¿Hay archivo? |
|---|---|---|
| Amex, Cabal | **sí** | no → ícono genérico |
| PayPal, Stripe | **no** | **sí** → no se dibujan |

Poner PayPal o Stripe sin que exista la cuenta en el `.dc` es **inventar interfaz**, o sea la
regla dura #1. El camino es agregarlo en Claude Design y re-exportar.

### Cómo se igualan logos de marcas distintas

**Por TINTA, no por área de caja** — regla de método 3. Cada SVG oficial trae distinta cantidad
de aire adentro de su `viewBox`, y `objectFit: contain` lo respeta: con las tres cajas al mismo
tamaño, las manchas reales daban 181, 492 y 123 px². Lo resuelve `opticalBox()` en
`src/screens/shared/logoArea.ts`, con un `inkRatio` **medido sobre el render**.

⚠️ Si se cambia un archivo de logo, **hay que volver a medir su `inkRatio`**. No se deduce del
`viewBox`.

---

## 7 · Avatares y agentes

| Carpeta | Qué |
|---|---|
| `public/avatares-ia/` | **10 piezas** del chibi: base de piel, 8 peinados, remera |
| `public/agentes/` | **7 PNG**, uno por agente |

**Los chibis son el sistema de avatares del producto**, no una licencia de marketing: el wizard
«Crear agente» permite elegir peinado, color de pelo y remera en ese mismo estilo. Usarlos es
fidelidad.

⚠️ Al renderizarlos, **supersampling**: el PNG mide 1888×2258 y se dibuja a ~390 px. A escala 1 el
navegador lo baja con su filtro rápido y queda pastoso; a `device_scale_factor=2` bajando con
lanczos la nitidez sube ~50 % medida con el laplaciano.

---

## 8 · Color

**La paleta de marca manda**, y está en `src/tokens.ts` y `docs/02-tokens.md`:

| | HEX | Rol |
|---|---|---|
| Blanco | `#F9F9F9` | pilar |
| Negro Grafito | `#1A1A1A` | pilar |
| Rojo | `#D20A11` | **acento únicamente** |
| Celeste | `#E7F1FA` | fondos y divisores, nunca texto ni íconos |

⚠️ **Dos correcciones que circulan mal**: el rojo del producto es **`#D20A11`**, el mismo de
marca (`#E7000B` salía de un CSS inline viejo), y el negro de texto es **`#000017`**, no `#1A1A1A`
—que es el secundario—.

**Los 14 colores de producto** están en `src/tokens.ts` como `productRamps` y en
`docs/05-productos.md`. Los íconos de producto son monocromo `#F9F9F9`: **el color va en el fondo,
la cápsula o el acento, nunca en el ícono**.

**Regla de superficie:** un acento de producto sólo aparece dentro del beat de ese producto. Y el
color es información sólo si el elemento **nombra** el módulo; si no lo nombra, es decoración.

**El verde** no es color de marca. Se admite **sólo dentro de la interfaz simulada** —pills de
estado, checks— y conviene que cada elemento verde vaya como **nodo con nombre propio**, para
poder revertirlo con un script si se objeta.

---

## 9 · Qué falta, a hoy

| Falta | Para qué | Estado |
|---|---|---|
| **Interior** del Gestor de Redes: composer, calendario, estados | escena 3 del video (17 s) | ⏳ el export del 22/09 trae la entrada del rail, no las pantallas |
| **Interior** de MyLinks: editor de enlaces y vista pública | escena 4 (11 s) | ⏳ ídem |
| Logos de **Amex** y **Cabal** | 09.D, hoy con ícono genérico | sin archivo |
| OTAs regionales de Paraguay | mosaico de canales | sin definir cuáles |
| Cuenta de PayPal/Stripe en el `.dc` | para poder usar sus logos | no existe en el producto |

## Logos de terceros para FITPAR · 28 sep 2026

Pedido: *"terminemos de meter los logos de todo"*. Cuatro planos, en
`src/world/nodes/logoBoards.tsx`. El video pasa de 4500 a **4950 frames (2:45)** para
pagarlos sin tocar holds aprobados.

| Plano | Dónde | Archivos |
|---|---|---|
| Grilla de 10 OTAs (reemplaza la columna de 4) | Channel Manager, `logos` | `public/otas/tarjetas/` — las tarjetas de Diseño, `Downloads/LOGOS OTAS/HOY/`, 732×432 |
| Pasarelas de pago · Locales / Internacionales | Motor, `pagos`, después de 02.G | `public/logos/pagos/` |
| Publicidad y metabuscadores | Web, `ads`, después de 08.D | `public/logos/metabuscadores/` |
| Facturación electrónica | ERP, `fiscal`, después de 09.D | `public/logos/fiscal/` |

`public/logos/` se genera con `scripts/prep-logos.py`: rasteriza los SVG con Edge
headless a 2400 px, **recorta a la tinta** y mide el `ink` de cada uno en
`public/logos/logos.json`. Si cambia un archivo, se corre de nuevo y se copian los
números a `logoBoards.tsx`.

**Respaldo de PayPal y Stripe:** el blog de Pxsol dice que la pasarela es compatible con
*"Mercado Pago, Payway, Stripe, PayPal y WebPay"* según el país
(pxsol.com/blog/pasarela-de-pagos-en-el-motor-de-reserva-hotelero). Van en un tablero de
marca, no en la 09.D, que sigue sin tocarse.

**Pendientes de material:**
- ~~SII y Siigo en baja resolución~~ — resuelto el 28 sep con vectores (`assets/Logos externos/fiscal/`)
- **ARCA** llegó sólo en blanco; se pasó a `#1A1A1A`. Reemplazar por la versión oficial en color si existe
- **Meta**: el archivo `Meta_lockup_positive…` trae sólo el símbolo, sin la palabra
- `google maps.webp` (28 px) y `EXPEDIA.png` (corrupto) no se usan
