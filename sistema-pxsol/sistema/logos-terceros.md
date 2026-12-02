# Logos de terceros en video — la receta

Sale del video de FITPAR (28 sep 2026, `pxsol-hotelga-tv`, rama `fitpar-2026`), donde entraron
cuatro planos de logos: **10 OTAs, pasarelas de pago, publicidad y metabuscadores, y
facturación electrónica**. Se aprobó y fue a revisión en 4K ese mismo día.

Los archivos están en `sistema-pxsol/marca/logos-terceros/` y su inventario en `sistema-pxsol/marca/INVENTARIO.md`.

---

## 1 · Cuándo un logo de tercero puede aparecer

Hacen falta **las dos cosas**: que haya archivo oficial **y** que la afirmación tenga respaldo.

| Caso | Dónde va |
|---|---|
| La marca aparece en una pantalla real (`.dc`) | **Dentro de la pantalla**, en su lugar. Ej.: Mercado Pago, Visa y Master en la 09.D |
| La marca no aparece en ningún `.dc`, pero hay respaldo público | **Tablero de marca**, afuera de las pantallas. Ej.: PayPal y Stripe |
| No hay respaldo | **No va.** Poner un logo es afirmar una integración |

**Nunca se agrega una fila a una pantalla transpilada para meter un logo:** eso es inventar
interfaz. El tablero de marca no imita una pantalla del producto, así que no lo es.

El respaldo de PayPal y Stripe es el blog de Pxsol: *«compatible con Mercado Pago, Payway,
Stripe, PayPal y WebPay»* según el país
(pxsol.com/blog/pasarela-de-pagos-en-el-motor-de-reserva-hotelero).

**Pagos (19/10/2026):** **Wompi** quedó respaldado por decisión de Diseño y por un artefacto
previo de Comercial. **Izipay y Fiserv** van sólo como «próximamente». Los logos se bajan **siempre de la
fuente oficial** y se guardan en el repo (`originales/` + `listos/`, con el origen en
`sistema-pxsol/marca/INVENTARIO.md`): antes de pedir un logo, se busca ahí.

**Clientes:** una fila de «clientes que confían en Pxsol» sólo lleva clientes activos.
**Radisson no va más** (dejó de ser cliente el 02/11/2026): su reemplazo es **Del Bono Central**
(San Juan, 5★); también hay logos de Casino Magic y Quinto Centenario (en la carpeta de
logos de clientes del proyecto). Antes de sumar un logo de cliente, confirmar en Nexus que siga
activo (`nexus_search_companies`, `clienteEstado: cliente`). El de Radisson sigue en carpetas
viejas (landing de temporada, Hotel Ads, Conversa): no tomarlo de ahí. Las landings ya
publicadas las corrige quien las sube (Marketing): no ofrecer revisarlas.

---

> **Regla fija (oct 2026):** si el copy nombra una marca, la gráfica la apoya con su logo o
> isotipo; si nombra países, con banderitas en círculo. Ver `MIRADA-SIMBOLICA.md`.

## 1b · Logos que conviven en un mismo fondo

**Regla de Diseño (27/10/2026, placas del panel de Pxsol en Colombia Travel Expo):** los
logos que comparten fondo van **todos full color o todos monocromáticos del mismo color**.

- Logos blancos sobre color → el de Pxsol también va **todo blanco** (variante «blanco 100»,
  Q4 `1147:237`), nunca «con blanco» con la X roja (03/11, co-branding Despegar 0 %).
- Pxsol solo sobre una placa clara: en tinta con la X roja, sin chip, aunque al lado haya un
  chip aparte con logos de otro modo.
- No meter el logo en un chip para «emparejar».
- **En tablas o tarjetas con varios proveedores:** sólo el isotipo o sólo el logo, nunca el
  logotipo completo amontonado (19/10). Webpay, Visa, Izipay y Fiserv no tienen isotipo: va su
  logo.
- **Co-branding:** los dos logos separados sólo por aire, sin línea en el medio (02/12, ver
  `NO-MUY-IA.md`).
  - **Pxsol + Siigo** (25/11): logos sin «+», Siigo un poco más grande que Pxsol y **alineados
    por línea de base**.
- **Logo de la plataforma que el hotelero conoce** (YouTube, Facebook, Instagram), no el de la
  empresa dueña (Google, Meta) (Hotel Ads, 04/11). Isotipos con su color oficial
  tomados de `simple-icons@13.21.0` cuando no hay kit oficial a mano.
- **Logo de un cliente en una pieza:** no achicarlo a un avatar de 72 px, porque no se lee. Va
  en un sello blanco grande (≈ 240 px), junto al de Pxsol (03/11).

## 1c · Logos conseguidos para webinars (nov 2026)

- **Autocore:** único logo publicado = PNG de 90 px; el SVG de su web está roto. Reconstruido el
  17/11 en `sistema-pxsol/marca/logos-terceros/originales/autocore-reconstruido.svg` (+ `-2400px.png`).
  Reemplazar si mandan el vector.
- **BeRevvy** (así se escribe): logo oficial de berevvy.com recortado a transparente, versión
  clara y oscura, sin el tagline en piezas (27/11). Está en la carpeta `logos/` del proyecto del
  webinar Tendencias 2027 Argentina: falta pasarlo al repo.
- **Mediterráneo Suites:** logo de su web recortado a transparente (azul y crema), misma carpeta.
  Falta pasarlo al repo.
- **CIHTU:** sacado del Instagram oficial, PNG transparente 450 px (`uy27-logo-cihtu.png`, en los
  archivos del proyecto). Falta pasarlo al repo.
- **YOY Revenue × PAR:** se usa el YOY celeste y blanco de yoyrevenue.com (el de la carpeta de
  Marketing es rosa y de 295 px) y el PAR blanco.
- **RevMates** se escribe así, no REVMATES.
- **Despegar sobre claro:** el PNG violeta dentro de `Despegar.com_logo-raster-en-svg.svg`
  (`DESPEGAR.svg` es blanco).
- **Linktree** (simple-icons, `#43E55E`) y **CapCut** (Wikimedia, sin el cuadrado blanco): en
  `originales/`.
- **YouTube:** no hay logo oficial en el repo; va en texto, nunca dibujado.

---

## 2 · Preparar el archivo: recortar a la tinta y medir

`python sistema-pxsol/herramientas/prep-logos.py` (Windows, con Edge instalado):

1. **Rasteriza los SVG con Edge headless a 2400 px de ancho.** No hay cairo en la máquina y
   Edge siempre está.
2. **Recorta a la tinta**: saca todo el aire transparente. Así la caja del archivo es la caja de
   la mancha, y se pueden igualar.
3. **Mide el `ink`**, o sea qué fracción de la caja tiene tinta (píxeles opacos y no blancos).
   Los resultados van a `listos/logos.json`.

⚠️ **Tres trampas que aparecieron en los archivos que llegaron:**

- **SVG que por dentro es un PNG.** `google maps.svg`, `Meta_lockup…svg` y
  `PayPal-Logo-Black-RGB 1.svg` traen un `<image>` en base64, no vectores. Buscar `<image` antes
  de confiar en un SVG. Para PayPal se usó el PNG del kit oficial.
- **Logo sólo en blanco.** ARCA llegó así y sobre la tarjeta blanca desaparecía. Se pasó a Negro
  Grafito `#1A1A1A`, que es la versión monocroma y la única variante válida sin kit.
- **Logo chico.** SII (163×59) y Siigo (297×187) se veían blandos a 4K. **No se agrandan:** se
  busca el vector. SII salió de Wikimedia Commons, que tiene el mismo lockup. Siigo salió del
  `Logo.svg` de siigo.com, que viene en blanco y se pasó a su azul `#00A3FF`, medido sobre el PNG
  original. **Antes de usar un vector de otra fuente, compararlo contra el logo que pasaron.**
- **Monocromo que pierde la forma.** Al pasar un logo a un solo color, **conservar la opacidad de
  cada relleno del original**. El Despegar blanco oficial tiene la D completa al 30 % y la mitad
  izquierda al 100 %: si se pisa todo con blanco opaco, la D queda toda blanca (08/10).
  En Expedia, la flecha va **calada** en el color de fondo (si no, queda un cuadrado).
- **SVG de un sitio de terceros con código.** El SVG de pricetravel.com traía un `<script>` de
  rastreo (27/10). Se saca antes de sumarlo a `listos/`.

Piso de resolución: **≥1200 px de lado largo**, o SVG. En un video 4K, un logo ocupa hasta
~600 px de cuadro.

---

## 3 · Igualar por tinta, no por caja

Con cajas del mismo tamaño, un isotipo compacto (Mastercard, 84 % de tinta) se ve cuatro veces
más pesado que un wordmark fino (TRA, 20 %). Lo que el ojo compara es la **mancha**, así que cada
logo recibe una caja tal que `área × ink` sea igual para todos:

```ts
const h = Math.min(Math.sqrt(inkArea / ink / aspect), maxH);
const w = h * aspect;
```

`maxH` evita que un isotipo compacto se vaya de alto. `inkArea` se elige por tablero, de modo
que la fila más ancha entre en el padding, **y se verifica midiendo la tinta sobre un still**,
no a ojo (en el tablero de metabuscadores, la primera versión se salía 6 px por lado).

---

## 4 · El tablero

- **Tarjeta sólida** del sistema (radio 26, sombra tintada), 840×470 → zoom 2,00 en 1920×1080,
  igual que el resto de las piezas.
- **Título en Work Sans 400 a 28 px.** Rótulos de grupo en Inter 600 16 px, mayúsculas,
  `letter-spacing .05em`, `#777`.
- **Logos centrados.** Recostados a la izquierda dejan media tarjeta vacía.
- ⚠️ **Los grupos se separan con aire, NUNCA con un filete.** Las líneas divisorias están
  prohibidas (regla de «sin decoración inventada»). Fue el primer error de la primera versión.
- **Estático** durante todo el hold, como cualquier plano de logos.
- Sin rótulo de país cuando no hay fuente para todos (TRA no la tiene).

**Grilla de OTAs:** se usaron las **tarjetas que armó Diseño** (`tarjetas-ota/`, 732×432 con la
sombra horneada) en 5×2. La tarjeta visible ocupa x 66–666 e y 36–336 del PNG; la grilla se arma
con la parte visible y el PNG desborda su celda. A zoom 2 cada tarjeta mide 300 px de cuadro
(600 en 4K), contra 732 nativos: no hay interpolación.

---

## 5 · Lo que cuesta en el recorrido

Cada tablero nuevo son ~14 frames de vuelo más 110-134 de hold. En `pxsol-hotelga-tv` la
duración tiene que ser **múltiplo de 450** para que el loop cierre, así que se pasó de 4500 a
**4950** en vez de recortar holds aprobados. Al cambiar la duración también se corre el arranque
de la convergencia final (`CONVERGE_FROM`).

---

## 6 · Google y Meta: siempre las versiones actuales

**Decisión de Diseño, 8 oct 2026.** Se usan **los logos actualizados de Google** y los sellos
**Google Partner** y **Meta Business Partner** vigentes. El wordmark viejo
(`originales/google-2015-wordmark.svg`) **no entra a ninguna pieza** y queda fuera del repo.

⚠️ **Los archivos actualizados todavía no están en `sistema-pxsol/marca/logos-terceros/`.** Antes de una pieza
que los lleve, pedírselos a Diseño (o buscarlos en el Figma donde ya se usaron) y sumarlos con su
fila en `sistema-pxsol/marca/INVENTARIO.md`. No se reemplazan por el de 2015 ni por uno descargado sin comparar.
