# Tokens de diseño

**Fuente única de verdad: Manual de Marca 2026 — Pxsol.** Reemplaza todos los valores provisorios anteriores.

Sistema de íconos y componentes: `DS Shadcn v1 - Pxsol` (así lo declara el propio manual, pág. 22).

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

**Corrección de un error previo:** en las primeras versiones de este proyecto se usó `#c41414`, tomado del `theme-color` del sitio web. **El rojo oficial es `#D20A11`.** El violeta y el magenta no existen en la paleta de Pxsol.

---

## Tipografía

**Work Sans** — familia única. Disponible como Google Font, o sea que en Remotion se carga con `@remotion/google-fonts/WorkSans`.

| Peso | Uso según el manual |
|---|---|
| Light | Texto base · Títulos +100pt |
| Regular | Botones |
| Medium | Resaltar partes del texto |
| SemiBold | Títulos |

⚠️ El manual lista 4 pesos y 5 usos, así que el mapeo exacto es ambiguo. La lectura más probable es que **los títulos muy grandes (+100pt) van en Light** — coherente con los conceptos "elegancia" y "minimalista". Confirmar con diseño.

**Relevante para el video:** los titulares de la intro son enormes (más de 100pt en 1080×1920). Según esta lectura van en **Light**, no en un peso pesado. La versión actual está en una condensada gruesa por defecto, que es lo contrario.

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
