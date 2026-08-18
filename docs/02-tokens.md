# Tokens de diseño

**Dos fuentes, con precedencia definida** (decisión, 18 ago 2026):

| Fuente | Qué manda | Dónde |
|---|---|---|
| **Design System** — `assets/claude-design/_ds/colors_and_type.css` | Todo lo que está **especificado con un número**: pesos, tamaños, radios, sombras, easings, duraciones, rampas de producto | Reverse-engineered del `.fig` oficial `PRODUCTOS.fig` (18 páginas, 531 frames) |
| **Manual de Marca 2026** | La **paleta de marca** y las reglas de uso escritas | PDF, pág. 16–24 |

**La regla de desempate: una especificación le gana a una deducción.** Cuando el manual deja algo ambiguo y el DS lo fija con un número, manda el DS. Cuando el manual prohíbe algo por escrito, manda el manual.

Sistema de íconos: **Lucide**, 24×24, stroke 1.5. En el repo vía `lucide-react` con versión fija — *no* el CDN de unpkg que usa el export.

---

## Paleta cromática

| Nombre | HEX | RGB | RAL | Rol |
|---|---|---|---|---|
| Blanco | `#F9F9F9` | 249 249 249 | 9016 Blanco Tráfico | **Pilar.** Fondo y estructura |
| Negro Grafito | `#1A1A1A` ⚠️ | 26 26 26 | 9011 Negro Grafito | **Pilar.** Texto y contraste |
| Rojo | `#D20A11` | 210 10 17 | 3020 Rojo Tráfico | **Acento.** Solo destacar |
| Celeste claro | `#E7F1FA` | 231 241 250 | — | Auxiliar. Fondos y divisores |

⚠️ **Inconsistencia en el manual (pág. 19):** el negro figura como `HEX A1A1A1` pero con `RGB 26 26 26` y `CMYK 0 0 0 90`. Son valores contradictorios — `A1A1A1` es un gris medio, `RGB 26 26 26` es `#1A1A1A`, casi negro. Como el nombre es "Negro Grafito" y el RAL 9011 es negro, **usamos `#1A1A1A`**. Conviene que diseño confirme y corrija el manual.

### Reglas de uso — TEXTUALES del manual

> **"Negro y blanco: Son los pilares del sistema visual. Se utilizan como fondo, estructura y contraste. Esta dupla es la que domina las composiciones."**

> **"Rojo: Se aplica con moderación y de manera estratégica para resaltar información clave, como palabras importantes, botones, llamados a la acción o detalles gráficos puntuales. NO USAR EL ROJO COMO COLOR DE FONDO O DOMINANTE EN PIEZAS COMPLETAS."**

> **"Celeste claro: recurso auxiliar en fondos, divisores o componentes secundarios. NO UTILIZAR EL CELESTE PARA TÍTULOS, TEXTOS, BOTONES O ÍCONOS FUNCIONALES."**

**Consecuencia directa para el video:** el gradiente rojo→violeta a pantalla completa del beat 7 viola la regla del rojo de forma explícita. No es una discusión de gusto: está prohibido por escrito.

**Corrección de un error previo:** en las primeras versiones de este proyecto se usó `#c41414`, tomado del `theme-color` del sitio web. **El rojo oficial es `#D20A11`.** El DS lo confirma con el mismo hex.

---

## Colores de producto

> **Decisión (18 ago 2026).** Este documento decía antes *"el violeta y el magenta no existen en la paleta de Pxsol"*. Estaba mal redactado: apuntaba a los **fondos saturados**, no a los acentos de producto. Los colores de producto salen del tablero "Productos" del `.fig` oficial y **son válidos**.

**La regla es de superficie, no de color** (la toma del DS: *"Product colors … used only on its own marketing page"*):

- **Superficie de MARCA** — intro, transiciones, fondo de convergencia, cierre → solo `#F9F9F9` · `#1A1A1A` · `#D20A11`
- **Superficie de PRODUCTO** — dentro del beat de ese producto → + el acento, y solo en chip, header de tarjeta e ícono

Cada módulo es una **rampa de tres paradas** más un gradiente 135° Oscuro→Base derivado:

| Módulo | Oscuro | Base | Claro | Token |
|---|---|---|---|---|
| Motor de Reservas | `#CB0101` | `#F64545` | `#F9DCDC` | `--prod-motor` |
| Channel Manager | `#A34100` | `#FF7316` | `#F7D0B6` | `--prod-channel` |
| **PMS** | `#327664` | `#67B09D` | `#D3DEDB` | `--prod-pms` |
| CRM & Email Marketing | `#7A6600` | `#EAC300` | `#F3E291` | `--prod-crm` |
| Pxsol Ads | `#0C73A6` | `#3CAEE7` | `#CBE4F1` | `--prod-ads` |
| Asistente Virtual IA 24/7 | `#08201A` | `#236C5A` | `#73B5A5` | `--prod-ia` |
| Página Web | `#5E882B` | `#95C160` | `#DFE6D6` | `--prod-web` |
| Huésped | `#113D83` | `#2C6ED8` | `#B7C9E6` | `--prod-huesped` |
| GDS | `#1D0C41` | `#492598` | `#9E88CD` | `--prod-gds` |
| POS Punto de Venta | `#6D183F` | `#C03676` | `#DBB3C6` | `--prod-pos` |
| ERP Control de Costos | `#2D1A1A` | `#6D4B4B` | `#B59B9B` | `--prod-erp` |
| ChatBot Hotelero | `#622BA1` | `#9A6DCE` | `#EAE4F1` | `--prod-chatbot` |
| Agentes IA | `#5A6100` | `#C3D100` | `#E8F07A` | `--prod-agentes` |
| RMS | `#470877` | `#8519D9` | `#C9A2E7` | `--prod-rms` |

Sin rampa oficial todavía — **solo base, no inventar oscuro/claro**: GRO `#2C6ED8` (comparte azul con Huésped, sin confirmar) · B2B `#827F7F` · Plataforma `#1F315F`.

**Uso de cada parada:** Base = chip de ícono, eyebrow, relleno del CTA focal. Oscuro = texto sobre tintes claros, ancla del gradiente. Claro = superficie de chip/wash.

⚠️ **El amarillo no es color de marca.** El DS es textual: *"Yellow `#F1C200` is NOT a brand color."* Es (a) el color del CRM, (b) el semántico de warning. Nunca como acento global.

---

## Motion

Del DS (`colors_and_type.css`, sección MOTION). **Un solo easing para todo el video.**

| Token | Valor | En Remotion |
|---|---|---|
| `--ease-pxs` | `cubic-bezier(.22,.61,.36,1)` | `Easing.bezier(0.22, 0.61, 0.36, 1)` |
| `--dur-hover` | 140ms | ~4 frames @30fps |
| `--dur-ui` | 200ms | **6 frames** |
| `--dur-reveal` | 500ms | **15 frames** |

Reveal: fade + `translateY(8px → 0)`. El README del DS aclara *"No big parallax"*.

**Fondo animado:** el `meshDrift` del DS reemplaza el ciclo de 20 s que estaba inventado en este proyecto —
`translate3d(0,0,0) scale(1.10)` → `translate3d(-4%,3%,0) scale(1.25)` → vuelta, ida y vuelta.

---

## Superficie de tarjeta — SÓLIDA

> **Decisión (18 ago 2026): el vidrio esmerilado se elimina.** Venía de la referencia de ClickUp, no de Pxsol. El README del DS: *"Pxsol intentionally avoids tech-bro gradients, **glassmorphism panels**, and cool blue/violet palettes."*

| | Valor |
|---|---|
| Superficie | **sólida**, `#FFFFFF` o `#F9F9F9`. Sin alpha |
| Radio | **26px** (`--radius-hero`) |
| Sombra | `--shadow-card` · `--shadow-elevated` · `--shadow-hero`, **tintadas con ink `#000017`** — nunca negro puro |
| Borde | hairline `#E4E4E7` **o** sombra, nunca los dos |

```css
--shadow-card:     0 1px 2px rgba(0,0,23,.05), 0 10px 30px rgba(0,0,23,.07);
--shadow-elevated: 0 22px 50px rgba(0,0,23,.18);
--shadow-hero:     0 30px 70px rgba(0,0,23,.50);
```

`backdrop-filter: blur(10px)` se permite **solo** en el marco alrededor de una captura de pantalla. Nunca en un panel de UI.

### Escala de radios del DS

`4 · 8 · 14 · 16 · 20 · 24 · 26 · 32 · 40 · 100 · 9999`
(el 28px que usaba este proyecto no existe en la escala — se corrige a **26**)

### Escala de espaciado

Grilla de 4px: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 140`

---

## Tipografía

**Dos familias, con roles separados.** El manual decía "familia única"; el DS usa dos y separa marketing de UI de producto.

| Familia | Rol | Carga |
|---|---|---|
| **Work Sans** | Titulares, display, todo el texto de marca del video | `@remotion/google-fonts/WorkSans` |
| **Inter** | UI *dentro* de las pantallas de producto: filas de tabla, labels, headers | `@remotion/google-fonts/Inter` |
| Geist Mono | Solo si aparece en una pantalla del DS. Self-hosted en `_ds/fonts/` | — |

### Los titulares van en SemiBold 600

> **Decisión (18 ago 2026).** Este documento afirmaba antes que los títulos +100pt van en **Light 300**. Era una *deducción* del manual, que lista 4 pesos y 5 usos sin mapeo explícito. **Se revierte.**
>
> El DS lo **especifica con número**: `--t-display-size: 119px` con `--t-display-weight: 600`. El README lo confirma: *"SemiBold 600 for the biggest hero numerals."* Una deducción pierde contra una especificación.
>
> Razón adicional, propia de este proyecto: el video se mira **a 3-4 metros, caminando**. Light pierde trazo a esa distancia — es exactamente el peso que no hay que usar en un cartel.

| Peso | Uso |
|---|---|
| Light (300) | Subtítulos. **Nunca** un titular |
| Regular (400) | Cuerpo de texto, botones |
| Medium (500) | H1–H2 del DS, resaltar partes del texto |
| **SemiBold (600)** | **Titulares de la intro (+100pt) y todo display** |

### Escala de tipografía del DS

| Rol | Tamaño | Peso | Line-height | Tracking |
|---|---|---|---|---|
| **display** | **119px** | **600** | 1.00 | **−0.04em** |
| h1 | 60px | 500 | 1.05 | −0.02em |
| h2 | 52px | 500 | 1.15 | −0.02em |
| h3 | 40px | 300 | 1.15 | −0.01em |
| h4 | 30px | 300 | 1.25 | −0.01em |
| h5 | 24px | 500 | 1.30 | −0.005em |
| h6 | 20px | 500 | 1.30 | 0 |
| lead | 18px | 400 | 1.55 | 0 |
| body | 16px | 400 | 1.50 | 0 |
| small | 14px | 400 | 1.45 | 0 |
| caption | 12px | 500 | 1.40 | 0.01em |
| overline | 11px | 600 | 1.40 | 0.10em |

**Para el video:** los titulares de la intro superan los 100pt en 1080×1920 → van en **600 con tracking −0.04em**, la fila `display` de la tabla escalada al alto del cuadro.

---

## Conceptos — norte de dirección de arte

El manual los define en la pág. 18:

> **Calidad · Elegancia · Aspiracional · Minimalista**

"Minimalista" es incompatible con gradientes saturados a pantalla completa. Cuando haya duda sobre una decisión visual, se resuelve contra estos cuatro.

## Espacios en blanco

> "En el sistema visual de Pxsol, el espacio en blanco **es un recurso gráfico esencial**. Es un componente visual intencional que estructura el contenido, mejora la legibilidad y transmite claridad."

O sea: el aire no es espacio sobrante, es un elemento de diseño. Los planos del video deben respirar.

---

## Logotipo

**Composición:** wordmark `PXSOL` en Negro Grafito, con la **X como un trazo angular rojo** que atraviesa la palabra. No es una tipografía con una letra pintada: la X es una forma gráfica propia.

✅ **Los vectores oficiales ya están en el repo** (18 ago 2026): `assets/claude-design/_ds/assets/pxsol-logo.svg` · `pxsol-logo-white.svg` · `pxsol-isotipo.svg` · `pxsol-isotipo-white.svg`. El README del DS es tajante: *"Never recreate the logo by hand (typeface + a drawn X) — it is wrong every time."* Fondo claro → `pxsol-logo.svg`; fondo oscuro → `-white`.

| | |
|---|---|
| Logotipo completo | 15x de ancho × 7x de alto |
| Isotipo (`PX`) | 8x × 7x |
| Área de seguridad | 2x en todo el perímetro |
| Reducción mínima digital | 200px (logotipo) · 70px (isotipo) |
| Reducción mínima impresa | 35mm · 30mm |

**Versiones válidas:** color (la de uso preferente), negro, blanco, monocromática.
Sobre fondos que no generan contraste suficiente → versión monocromática.

**Usos incorrectos, explícitos en el manual (pág. 16):**
cambio de tono del color · colores invertidos · fondos no contrastantes · cambios de posición · deformaciones · **exceso de efectos** · cambios de colores.

**Para el video:** "exceso de efectos" y "cambios de posición" limitan cómo se puede animar el logo. El reveal puede animar la *entrada* del logo (escala, opacidad, el trazo de la X dibujándose), pero el logo no se rota, no se deforma, no se le agrega glow ni sombra dura.

---

## Componentes de marca

Elementos propios que conviene usar en el video en lugar de inventar:

| Elemento | Descripción |
|---|---|
| **Viñeta `<`** | Flecha angular roja. Reemplaza al punto en listas. Recurso de continuidad en secuencias |
| **Píldora de título** | Contorno redondeado rojo con texto rojo adentro. Es el componente de titular de sección del manual |
| **X gigante de fondo** | El isotipo ampliado en gris muy claro como marca de agua. Aparece en varias páginas del manual |
| Botón primario | Relleno rojo. Acciones principales |
| Botón secundario | Complementario, jerarquía menor |

La **X gigante** es un activo de animación muy bueno: se puede usar como elemento de transición o de fondo, y es 100% de marca.

---

## Zonas seguras

El manual define zona segura para formato vertical (pág. 24):

> "Formato 1:1 y 3:5 (cuadrado y vertical medio): se define una zona segura interna cuadrada y centrada, que ocupa aproximadamente el **80% del ancho total**."

Referencias del manual: `1200×1500 → márgenes 145×325px` · `1440×2560 → márgenes 145×704px`

**Para 1080×1920:** margen horizontal **≥ 120px** (≈10-11%, siguiendo la proporción del manual).

Margen vertical: las referencias del manual son para redes sociales, donde la interfaz de la plataforma tapa arriba y abajo. En un televisor de stand no hay interfaz, así que el margen vertical puede ser menor — pero dejar **≥ 100px por overscan del televisor**.

**Corrección:** en instrucciones previas de este proyecto se indicó "50px de zona segura". Era muy poco. El mínimo horizontal es 120px.

---

## Taglines oficiales

Las que aparecen en el manual, aplicadas en piezas reales:

| Tagline | Dónde aparece |
|---|---|
| **"Software Hotelero all-in-one"** | Tarjetas personales, tote bag, tazas, lanyard. Es el descriptor que acompaña al logo |
| "Tu hotel, nuestra tecnología" | Roll-up institucional |
| "Sistema para hoteles All-in-one" | Presentaciones comerciales |

**Decisión (13 ago 2026):** "Tu hotel, un solo sistema" — la del guion original de Edición, usada en el beat 7 de la intro — **se elimina del proyecto.** No figuraba en el manual. En su lugar, tanto el beat 7 como el cierre final (1:40) usan **"Software Hotelero all-in-one"**, la tagline oficial de la marca (docs/03-beats.md).
