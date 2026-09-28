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

⚠️ **Estado de cada uno que no está completo:**

| Logo | Qué pasa |
|---|---|
| **ARCA** | llegó **sólo en blanco**; en `listos/` está pasado a `#1A1A1A`. Falta la versión oficial en color, si existe |
| **Meta** | el archivo «lockup» trae **sólo el símbolo** (∞), sin la palabra |
| **SII** | vector de **Wikimedia Commons**: sii.cl sólo publica un JPG de 163 px |
| **Siigo** | `Logo.svg` de siigo.com, que viene en blanco, **pasado a `#00A3FF`** (el azul medido del PNG oficial) |
| **Amex, Cabal** | aparecen en la 09.D y **no hay archivo** |
| `EXPEDIA.png`, `google maps.webp` | el PNG está **roto** y el webp mide 28 px: no se copiaron. Se usan los SVG |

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
