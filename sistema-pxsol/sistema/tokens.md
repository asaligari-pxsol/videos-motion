# Tokens de diseño — Pxsol

**Rigen sobre cualquier decisión estética propia.** Si algo acá contradice un gusto, gana esto.

Derivado el **22 sep 2026** de tres fuentes, y cada valor dice de cuál sale:

| Sigla | Fuente | Autoridad |
|---|---|---|
| **DS** | `sistema-pxsol/pantallas/_ds/…/colors_and_type.css` y su `README.md` | **la más dura** — es el sistema cargado en el producto |
| **MD** | `PLAYBOOKS-PXSOL-2026-compilado.md` | playbooks de motion, diseño e imprenta |
| **00** | `sistema-pxsol/pantallas/00 Sistema.dc.html` | el design system transcrito, con sus decisiones abiertas |

**Estado de los conflictos** (§6): **2 cerrados** por Diseño el 22/09/2026 —el peso del titular y
la nomenclatura de producto—, **5 abiertos** (6.6 y 6.7 sumados el 02/12/2026). Los abiertos están anotados con sus fuentes, no
decididos por cuenta propia.

---

## 1 · Color

### Marca

| Token | Hex | Rol | Fuente |
|---|---|---|---|
| `--pxs-red` | **`#D20A11`** | **acento únicamente** | DS · MD · 00 |
| `--pxs-red-600` | `#B3090F` | hover del rojo | DS |
| `--pxs-red-100` | `#FCE2E3` | fondo suave de error | DS |
| `--pxs-ink` | **`#000017`** | **negro de texto** | DS · MD |
| `--pxs-ink-900` | `#1A1A1A` | negro grafito — **secundario**, no el de texto | DS · MD |
| `--pxs-ink-body` | `#2B2B33` | cuerpo | DS |
| `--pxs-ink-350` | `#555555` | **bajar jerarquía** (en vez de opacidad) | DS · MD |
| `--pxs-ink-400` | `#999999` | texto terciario | DS |
| `--pxs-paper` | `#FFFFFF` | fondo de página | DS |
| `--pxs-paper-2` | `#F9F9F9` | alterno cálido | DS |
| `--pxs-paper-3` | `#F6F7FB` | alterno frío (web) | DS |
| `--pxs-stroke` | `#E4E4E7` | hairline | DS |

⚠️ **`#E7000B` no es el rojo de Pxsol.** Salía de un CSS inline viejo. El correcto es `#D20A11`
(MD §10 del addendum).

### Semánticos

| Token | Hex | Fuente |
|---|---|---|
| `--pxs-success` / `-bg` / `-700` | `#1F8A5B` / `#E4F4EC` / `#176A46` | DS |
| `--pxs-danger` | = `--pxs-red` | DS |
| `--pxs-warning` / `-bg` | `#F1C200` / `rgba(241,194,0,.15)` | DS |
| `--pxs-info` / `-bg` | `#2A6FDB` / `#D6EFFF` | DS |

⚠️ **El amarillo `#F1C200` NO es color de marca.** El README del DS es textual: es tres cosas
distintas —color de producto del CRM, el warning semántico, y un acento decorativo menor sobre
fondo oscuro—. **Nunca como acento global de marca ni decoración por defecto.**

⚠️ **El verde**: la regla de marca dice que no hay verde. Se admite **sólo dentro de la interfaz
simulada** —pills de estado, checks de confirmación—, nunca como color de marca, fondo, título ni
botón (MD §10). **Y conviene que cada elemento verde vaya como nodo con nombre propio**, para
poder revertirlo con un script si se objeta.

### Colores de producto — rampas oficiales del DS

Cada producto tiene **oscuro → base → claro** y un gradiente. El token genérico
`--prod-accent` apunta al del producto de la página.

| Producto | Oscuro | **Base** | Token |
|---|---|---|---|
| Motor de Reservas | `#CB0101` | **`#F64545`** | `--prod-motor` |
| Channel Manager | `#A34100` | **`#FF7316`** | `--prod-channel` |
| PMS | `#327664` | **`#67B09D`** | `--prod-pms` |
| CRM | `#7A6600` | **`#EAC300`** | `--prod-crm` |
| Ads | `#0C73A6` | **`#3CAEE7`** | `--prod-ads` |
| App Conversaciones | `#08201A` | **`#236C5A`** | `--prod-ia` |
| Página Web | `#5E882B` | **`#95C160`** | `--prod-web` |
| Huésped+ | `#113D83` | **`#2C6ED8`** | `--prod-huesped` |
| GDS | `#1D0C41` | **`#492598`** | `--prod-gds` |
| POS | `#6D183F` | **`#C03676`** | `--prod-pos` |
| ERP | `#2D1A1A` | **`#6D4B4B`** | `--prod-erp` |
| 🚫 ChatBot / Widget web | `#622BA1` | **`#9A6DCE`** | `--prod-chatbot` |
| **Agentes IA** | `#5A6100` | **`#C3D100`** | `--prod-agentes` |
| **RMS** | `#470877` | **`#8519D9`** | `--prod-rms` |

**Sin rampa oficial — sólo base, no inventar oscuro/claro:** `--prod-gro` `#2C6ED8` *(comparte
azul con Huésped, sin confirmar)* · 🚫 `--prod-b2b` `#827F7F` · 🚫 `--prod-plataforma` `#1F315F`.

### 🚫 Tres colores BLOQUEADOS para piezas públicas

**Decisión de Diseño, 22 sep 2026.** Se mantiene la **nomenclatura del DS** —es la que usa este
documento— pero estos tres **no se usan en ninguna pieza que salga a público** hasta que se
confirmen contra el **tablero oficial de productos** (Figma `GRÁFICAS DE PRODUCTOS 2026` →
`💥 ICONOS DE PRODUCTOS`):

| Hex | El DS lo llama | El MD lo llama | Por qué está bloqueado |
|---|---|---|---|
| **`#9A6DCE`** | ChatBot Hotelero / Widget web | **Agente IA** | ⚠️ **el más peligroso.** Una pieza de Agentes que tome este color del MD sale con el color del ChatBot. Según el DS, Agentes IA es `#C3D100` |
| **`#827F7F`** | B2B | **H+** | dos productos distintos reclaman el mismo gris |
| **`#1F315F`** | Plataforma *(el propio DS anota «confirmar nombre»)* | **Pxsol B2B** | ni el DS está seguro de a qué producto pertenece |

**Qué significa «bloqueado»:** no se usan como acento, fondo, cápsula ni chip en nada que se
publique o se envíe a un cliente. Si una pieza necesita representar alguno de esos tres
productos, **preguntar antes**. Para trabajo interno o pruebas se pueden usar, dejando anotado
que están sin confirmar.

⚠️ **Y aislarlos en nodos con nombre propio**, que es el patrón del playbook para decisiones de
marca sin cerrar: así cambiarlos después es un script de treinta segundos y no una jornada.

**Regla de superficie (DS).** Las superficies de marca —blog, nav global, footer, páginas
genéricas— **nunca** usan colores de producto: quedan en ink / rojo / sky. Un color de producto
vive **sólo en la página de ese producto**.

**Regla semántica (MD).** Dentro de una misma pieza pueden convivir varios acentos **si el color
identifica al módulo que el elemento nombra**. Si el elemento no nombra un módulo, el color es
decoración y vuelve a mandar la regla de superficie.

**Numerales grandes: tipográficos** (Work Sans en rojo, como el «+8%» del brochure de Agentes
IA). **Nunca un número armado con el vector de la X del logo**: «se ve de marca barata»
(09/10/2026).

**Los íconos de producto son monocromo `#F9F9F9`**: el color va en el fondo, la cápsula o el
acento, **nunca en el ícono** (MD).

### Fondos y profundidad

- `--grad-navy` = `radial-gradient(120% 130% at 80% -10%, #1C1F54 0%, #07091F 48%, #000017 100%)`
  — secciones oscuras de alto impacto.
  ⚠️ **En piezas, el navy y los glows azul/violeta NO van** (09/10/2026, brochure
  Embajadores: «no tiene nada que ver con Pxsol»; no aparece en ninguna pieza publicada). Queda
  como token del DS, no como recurso de gráficas.
- **Washes de gráficas**: rosa `#FFAEAE` arriba-izquierda + celeste `#CCE7FF` abajo-derecha,
  muy difusos, **muriendo antes del centro** (`--grad-wash-graficas`). **Opacidad: 25 % como
  máximo** (24/11/2026, «no más de 25 %», «que no se rompan cuando vayan a ads»). El
  60-70 % que figuraba acá quedó superado.
  - **Halos celeste + rojo Pxsol** (01/12/2026, ads de remarketing): en gráficas
    generales los halos son el celeste pálido de siempre y el **rojo Pxsol** con el relleno al
    **20 %**, nunca por encima del 25 %. Nunca beige ni arena. Al clonar un ad viejo con halo
    beige (por ejemplo Alto Traful `11179:231`), cambiarlo antes de seguir. En los banners de
    firma del 19/11 se usó `#D20A11` al 9 % desde una esquina («sutil, para que no quede tan
    solo celeste»). ⚠️ La nota del 01/12 dice `#D90000`: ver §6.6.
  - **Receta aprobada en ads y carruseles** (27/10): base `#FFFFFF`, `#F9F9F9` o `#F6F7FB`, **un
    solo halo por pieza** que cambia de lugar y de color, y algunas placas limpias. En un
    carrusel, el halo cae justo sobre el corte entre dos placas, así se reparte y da
    continuidad. Para diferenciar variantes se cambia la composición, no el color de fondo.
  - **Nada de fondos fuera del manual**: crema, beige, arena, celeste plano de un solo tono,
    degradés inventados (27/10, 30/10 en video, 24/11). El arena del CRM o de temporada puede
    **mecharse** como toque, sin que se vaya de las manos. En prompts a Claude Design escribir
    «nada de beige, arena ni crema».
- **«Sutil» = claro** (06/11/2026, banner VR de Hoteleros de Chile). Si piden algo
  «sutil» (banner, módulo, aviso): tarjeta blanca con un degradé apenas teñido del color de la
  marca (VR: `#FFFFFF → #E8F1EE`), borde fino del color al ~45 %, sombra suave teñida, el color
  sólo como acento (pill, botón, logo) y textos neutros. Nunca un bloque oscuro. Si va pegado a
  otra pieza, continúa su fondo para que no se note el corte.
- **Fondo oscuro, sólo si se pide.** Las versiones oscuras en ads, carruseles, mails e
  institucionales no convencen (27/10; las variantes oscuras de las placas de RRHH se sacaron el
  06/11). Cuando va oscuro: **grafito `#1A1A1A`, nunca plano** («no me gusta negro puro»,
  03/11), con halos en degradé radial petróleo `#21455A` y rojo apagado `#8C0F1A`, parada
  central **≤ 25 %** que se va a 0. Los halos al 55 % y 40 % de la V2 oscura de los ads quedan
  por encima de ese tope: no copiarlos. Sobre grafito, bodies y bajada en **blanco puro**, no
  gris claro (05/11).
  ⚠️ **Sin luna** — nunca el redondel rojo detrás del contenido. El rojo queda sólo en el pill de
  CTA y el isotipo.
- **Medias lunas decorativas** en color de producto al **18-20 %**, detrás del screenshot del
  hero: **media luna orientada, nunca un círculo completo, nunca un degradé, nunca amarillo fijo**.
  ⚠️ **En web y landings, no** (16/10: «nada que ver con el diseño de Pxsol»). Ahí van
  órbitas punteadas sutiles y quietas. Ver `WEB-PXSOL.md` §3 y §6.7 de este archivo.
- **Glows**: único uso sancionado — blobs difusos detrás de secciones navy, info-blue
  `rgba(42,111,219,.45)` + violeta `rgba(124,19,205,.32)`, `blur(60-70px)`.

---

## 2 · Tipografía

**Familia: Work Sans** para todo lo que es de marca. **Inter** sólo para UI **dentro** de las
pantallas de producto. **Geist Mono** sólo si aparece en una pantalla del DS. Roboto aparece en
mockups viejos: **no se autoría con ella**.

Los archivos están en `sistema-pxsol/marca/tipografias/`.

### Escala del DS

| Token | px | | Token | px |
|---|---|---|---|---|
| `--t-display-size` | **119** | | `--t-h5-size` | 24 |
| `--t-h1-size` | 60 | | `--t-h6-size` | 20 |
| `--t-h2-size` | 52 | | `--t-lead-size` | 18 |
| `--t-h3-size` | 40 | | `--t-body-size` | **16** |
| `--t-h4-size` | 30 | | `--t-small-size` | 14 |
| | | | `--t-caption-size` | 12 |
| | | | `--t-overline-size` | 11 |

**Tracking:** `-0.020em` en H1/H2, `-0.040em` en display.

### Pesos — ✅ **cerrado por Diseño, 22 sep 2026**

**La regla depende de si el titular tiene palabras o es un número.**

| Caso | Peso | |
|---|---|---|
| **Titular con palabras** | **Light 300 o Regular 400** | **nunca SemiBold** |
| **Numeral grande de display** | **SemiBold 600** | el `--t-display-weight: 600` del DS queda **reservado exclusivamente a esto** |
| Cuerpo | Regular 400 | `--t-body-weight: 400` |
| Énfasis | **itálica** | nunca subiendo el peso |

**Descartados, y no vuelven a entrar:**

- ❌ **El peso 500** de la tabla «Sistema de marca» del MD (*"Work Sans — 500 titulares"*).
- ❌ **El «SemiBold 600 para títulos grandes»** del prompt inicial de este repo — **sólo aplica a
  numerales**, no a títulos con palabras.

**Por qué:** no es sólo estético. **Los pesos gruesos en titular se rechazan en revisión**, así que usarlos
garantiza una vuelta de corrección aunque el manual los habilite. Es una regla de ahorrarse el
ida y vuelta, y por eso gana sobre la especificación.

Si una pieza parece pedir más peso, la salida es **cambiar el recurso** —tamaño, color, pill,
itálica—, no el peso.

**Actualizaciones posteriores (por formato):**

| Formato | Regla | Fecha |
|---|---|---|
| **Gráficas** (ebooks, brochures, placas, ads, RRSS, PPT) | Titulares **y numerales grandes en Light**; pastillas, botones, etiquetas y destacados en **Regular como máximo**. Nada de Medium, SemiBold ni Bold. **Reemplaza el «numeral SemiBold 600» de la tabla de arriba para gráficas** | 20/11/2026 |
| **Promos** (descuento, precio, evento) | La oferta va en Bold. Ver `GRAFICAS-PROMO.md` | 30/11/2026 |
| **Web y landings** | Sistema de pxsol.com: H1 500, H2 600 con acento de color; no Light con itálica. Ver `WEB-PXSOL.md` y `WEBINARS.md` §5 | 05/11/2026 |
| **Vertical Pxsol IA** | Énfasis en SemiBold, nunca itálica. Ver `PXSOL-IA.md` | 05/11/2026 |
| **Video** (capa de video de cualquier pieza animada) | Predeterminado: titulares SemiBold 600 con tracking −0,03 em, bajadas Regular, píldoras Medium. Light con itálica solo para detalles, en casos puntuales. Ver `MANUAL-VIDEO.md` R5 | 06/11/2026 |

- **Nunca bajar jerarquía con opacidad.** Un texto al 42 % es ilegible y cambia según lo que haya
  detrás. Se baja con **`#555555` sólido** o cambiando el recurso: pill, tamaño (MD).

⚠️ **Una excepción con causa física, y sólo una:** los titulares del video del televisor de stand
(`pxsol-hotelga-tv`) van en 600 porque se miran **a 3-4 metros** y el Light pierde trazo a esa
distancia. Está medido y documentado allá. Para todo lo que se mira de cerca —redes, video
comercial, placas, landing— rige la tabla de arriba.

### Cuerpo por formato (MD)

| Formato | Bajada | Descripción en tarjeta |
|---|---|---|
| 4:5 feed · 1440×1800 | **54 px** | 28 px ⚠️ ver abajo |
| 16:9 deck · 1920×1080 | **32-35 px** | 28 px |

**Bodies de redes: 41 px como mínimo en 1440×1800** (05/11/2026: «mínimo 41
px los bodies»). Se usa 42 para bajadas de paso y textos de tarjeta, 46 a 48 para títulos de
paso o tarjeta, 42 a 46 para la bajada principal y CTA a 30 px en un botón de 92. Vale para
placas, stories y plantillas de redes, y por proporción en otros formatos. **Supera los 28 px
de tarjeta de la tabla** en redes. Con textos grandes, el layout se reacomoda (menos pasos por
fila, tarjetas más altas), sin pisar el margen de 120 px.

21 px en tarjeta de deck es **muy chico**. Con 35 px y tres tarjetas hay que pasar de tarjetas en
fila a **tarjetas horizontales apiladas**.

---

## 3 · Forma

### Radios (DS)

`--radius-xs` 4 · `--radius-sm` 8 · `--radius-card` 14 · `--radius-md` 16 · `--radius-lg` 20 ·
`--radius-article` 24 · **`--radius-hero` 26** · `--radius-impact` 32 · `--radius-xl` 40 ·
`--radius-pill` 100 · `--radius-full` 9999

**Radios por elemento (README del DS):** tarjeta exterior 20 · fotos 40 · screenshots de app 16 ·
botones 50 (pill).

### Sombras (DS)

```
--shadow-card      0 1px 2px rgba(0,0,23,.05), 0 10px 30px rgba(0,0,23,.07)
--shadow-elevated  0 22px 50px rgba(0,0,23,.18)
--shadow-hero      0 30px 70px rgba(0,0,23,.50)
--shadow-screenshot 0 3.2px 6.5px 0 rgba(0,0,0,.20)
```

**Siempre tintadas con ink `#000017`, nunca negro puro.**

⚠️ **Hairline O sombra, nunca las dos.** Y las tarjetas **no llevan borde izquierdo de color**.

**Tarjeta sobre fondo claro** (MD): blanco al 96 % sobre casi blanco **es invisible**. Va relleno
blanco pleno + borde `#DBE2EC` de 2 px + **sombra doble**: una amplia al 13 % que da altura y una
cerrada al 5 % que define el canto.

### Profundidad (09/10/2026)

El criterio: pensar más en la profundidad y en cómo simularla. Las piezas planas (tarjetas iguales en fila, fondos vacíos) se ven pobres.

- **Sombras en capas** (contacto chica + media + ambiente grande con spread negativo), no una
  sola. Bajo cada tarjeta, sombra de piso: elipse desenfocada.
- **Superposición:** medallones o íconos que muerden el borde de la tarjeta, mitad afuera.
- **Elevación progresiva:** lo más importante, más alto y con más sombra.
- Tarjetas claras con degradé blanco → `#F1F1F5` y borde interior blanco (luz cenital).
- Para agrupar: superficies con cuerpo (bandeja hundida con sombra interna), no llaves ni
  brackets de línea finita con el texto flotando al medio.
- **Nada se rota** (16/10): la profundidad se resuelve con escala, sombra, superposición y
  desenfoque. Ver `NO-MUY-IA.md`.
- Reseñas o tarjetas en profundidad (20/10, aprobado): la principal adelante y legible; las
  demás más chicas, con blur de 3 a 7 y opacidad 0,45 a 0,7, cortadas por el borde.

### Espaciado (DS)

`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32

---

## 4 · Motion

Del playbook (MD). Detalle completo en `PLAYBOOKS-PXSOL-2026-compilado.md` §1-§11.

- **El movimiento sostenido es lumínico, no posicional.** Los elementos entran, se quedan
  **absolutamente quietos**, y se van. Lo que cambia es la luz.
- **Dos modos**: *pauta* (efectos decorativos en momentos fijos) e **interfaz** (efectos como
  **consecuencia de eventos** — el barrido ocurre porque el cursor entró en hover). Un video de
  producto es siempre **interfaz**.
- **Tres actos** sobre 12 s: entrada 0→2,3 · vida 2,3→10,1 · cierre 10,1→12. **A los 2,3 s ya
  está todo leído, incluido el CTA.** Se comprime la vida, **nunca la entrada**.
- **Duraciones de loop**: pauta 12 s · difusión 10 s · carrusel 8 s.
- **El loop cierra sin salto sólo si el estado en `t = duración` es idéntico al de `t = 0`.**
  Salida en orden inverso. **Todas las escalas terminan en 1.**
- **Nunca dos efectos en el mismo instante.**
- **Easing del DS**: `cubic-bezier(0.22, 0.61, 0.36, 1)`. Micro-respuesta 140 ms · transición de
  UI 200 ms · entrada de elemento 500 ms.

### Mostrar software — «fidelidad de interfaz» (MD §9 del addendum)

**El criterio no es estético sino documental.**

- **Nada inventado.** Sin el ícono real, **mejor no poner ícono** que un cuadrado gris.
- **Los dos cromos no se mezclan**: el PMS es oscuro con su rail; Pxsol IA es claro con su header.
- **Legibilidad sobre proporción** cuando chocan — y **la desviación se declara**.
- **Zoom ~1,6×** sobre la UI, aceptando que el lado derecho quede cortado.

---

## 4b · Motion para **web** — landings y piezas interactivas

⚠️ **Esta sección es una extensión, no una cita.** El playbook está escrito para **piezas de
duración fija** —loops de 8, 10 y 12 s— y una landing no tiene loop: tiene **scroll, hover y
estados**. Lo que sigue separa en tres bloques **lo que se deduce con fundamento** del playbook,
**lo que se decidió acá** y **lo que sigue sin cubrir**.

### 4b.1 · Lo que se traslada tal cual

**La filosofía no cambia:** el movimiento sostenido es **lumínico, no posicional**. En web eso
significa que **un hover cambia luz y sombra, no posición** — con la única excepción del CTA, que
tiene su desplazamiento especificado abajo.

**Estados del CTA** — del playbook §6, aplicable a web sin traducción. *"La sombra es la
protagonista: al levantarse se abre, al hacer clic se hunde."*

| Estado | `translateY` | `scale` | sombra `radius` |
|---|---|---|---|
| Reposo | 0 | 1 | 26 |
| **Hover** | **−6 px** | **1,022** | **48** |
| **Press** | −1 px | 0,982 | **10** |
| Release | −6 px | 1,022 | 48 |
| Vuelta a reposo | 0 | 1 | 26 |

**Easing y duraciones** — del DS:

| | Valor | Uso |
|---|---|---|
| Easing | `cubic-bezier(0.22, 0.61, 0.36, 1)` | **todo**, no es una opción entre varias |
| `--dur-hover` | **140 ms** | micro-respuesta: un hover, un chip |
| `--dur-ui` | **200 ms** | transición de UI: un badge, un contador |
| `--dur-reveal` | **500 ms** | entrada de un elemento |

**Reveals**: fade + `translateY(8px → 0)`. **Nada de parallax grande** (playbook §8).

**Orden de entrada escalonada** (playbook §4), para revelar un bloque: panel → logo → eyebrow →
objeto protagonista → titular L1 → titular L2 → resalte → bajada → CTA. **Entre líneas de un
mismo bloque, 0,14 s.** Datos en lista 80-90 ms · azulejos en grilla 90 ms · tarjetas anchas
apiladas 160 ms.

**En composiciones centradas no hay entradas laterales**: todo vertical y escala.

**Afordancia de gesto** (playbook §8.2): un elemento **sí puede desplazarse si el desplazamiento
es la acción que se le pide al usuario** — el chevron que empuja 16 px con glow simultáneo. Es la
excepción que habilita las micro-señales de "seguí leyendo" o "abrí esto".

**Nunca dos efectos en el mismo instante.**

### 4b.2 · Lo que se decide acá, y por qué

Estas **no** salen del playbook: son consecuencia de llevarlo a web. Quedan marcadas para que se
puedan discutir.

1. **Sólo se animan `transform` y `opacity`.** Cualquier otra propiedad —`top`, `width`,
   `box-shadow`, `filter`— fuerza layout o paint en cada cuadro. La sombra del CTA se resuelve con
   capas superpuestas que cambian de opacidad, no animando `box-shadow`.
2. **`prefers-reduced-motion: reduce` desactiva todo el motion decorativo.** Los reveals pasan a
   `opacity` sin desplazamiento, los shimmer y glows no corren, y **el contenido queda en su
   estado final desde el primer cuadro**. No es opcional: es accesibilidad.
3. **El reveal por scroll ocurre una sola vez.** Si se repite al volver a subir, la página se
   siente inestable y pelea con la lectura. Coherente con *"los elementos entran, se quedan
   absolutamente quietos"*.
4. **Umbral de disparo: cuando el 20 % del bloque entró en viewport.** Con menos, el reveal
   arranca fuera de vista y se pierde; con más, el usuario ve el hueco antes de que aparezca.
5. **En touch no hay hover.** Los estados de hover no se emulan con `:active` ni se disparan al
   tocar: en touch el elemento va directo de reposo a press.
6. **El foco de teclado no usa el estilo de hover.** Lleva anillo propio, visible, con el rojo de
   marca — y eso **no** contradice la regla de *"rojo sólo como acento"*, porque un anillo de foco
   es un detalle funcional, no una superficie.
7. **Nada de pin.** *(Landing de temporada, 15/10/2026.)* Fijar una sección mientras corre una
   animación se sintió **«trabado»**: la rueda gira y la página no avanza, y Lenis da un salto al
   entrar y salir. Lo que se cuenta con scroll ocurre **mientras la página avanza**, repartido en
   el recorrido natural de la sección.
8. **El progreso por scroll nunca retrocede.** Lo que «cae» con el scroll cae una vez: se toma el
   progreso máximo alcanzado y se interpola hacia él (~0,9 s); volver a subir no lo deshace.
   Es la forma web del punto 3.
9. **Objetos con física, no con reloj.** Los recortes reaccionan a la **velocidad del scroll**
   (Lenis `velocity`) y al **cursor** —se quedan atrás, se inclinan, vuelven—, con topes
   (≤ 24 px, ≤ 8°) y una profundidad por objeto. Sin interacción quedan **quietos**. Es la única
   lectura posicional admitida para objetos, porque es consecuencia de un evento.
10. **Stack probado:** Lenis 1.1.13 (`lerp 0.1`) + GSAP 3.12.5 (ScrollTrigger, CustomEase con el
    easing del DS), **en archivos locales** dentro del proyecto. Implementación de referencia:
    el `landing-netlify/index.html` de la landing de temporada. Por qué cada efecto tiene sentido:
    `MIRADA-SIMBOLICA.md`.

### 4b.3 · ⚠️ Lo que NO está cubierto — hace falta decisión de Diseño

Ninguna de estas se puede deducir del playbook sin inventar. **Si un trabajo toca una,
preguntar.**

| Hueco | Por qué importa |
|---|---|
| **Header sticky** | ¿se achica al scrollear? ¿cambia de fondo? El playbook prohíbe animar fondos, pero un header que se compacta es estándar en landings |
| **Indicador de progreso de scroll** | ¿existe? ¿dónde? |
| **Transiciones entre páginas** | navegación completa, no cubierta en ningún lado |
| **Estados de carga / skeletons** | qué se muestra mientras algo llega |
| **Hover en elementos que no son el CTA** | tarjetas, links de texto, filas de tabla, imágenes de galería. Sólo está definido el CTA |
| **Carruseles y sliders en web** | el playbook cubre carruseles **de placas** para redes, que es otra cosa |
| **Videos embebidos en la landing** | autoplay, loop, controles, si se mutean |
| **Duración total de la entrada del hero** | en un loop *"a los 2,3 s ya está todo leído"*; en web no hay `t = 0` global |
| **Formularios** | validación, error, éxito — nada especificado |

## 5 · PROHIBICIONES

**Marca y estética**

1. **Glassmorphism.** El README del DS: *"Pxsol intentionally avoids tech-bro gradients,
   **glassmorphism panels**, and cool blue/violet palettes."* Única excepción: el marco
   translúcido que encuadra un screenshot dentro del hero.
2. **Degradés saturados a pantalla completa**, de cualquier color.
3. **El rojo como fondo o color dominante.** Va en detalles: un trazo, un subrayado, una viñeta,
   un botón, una palabra.
4. **Paletas «tech-bro»**: azul/violeta frío como sistema.
5. **El celeste** nunca en títulos, textos, botones ni íconos funcionales. Sólo fondos y
   divisores.
6. **El amarillo como acento de marca.** Es color del CRM y warning semántico, nada más.
7. **Emoji en copy.** Nunca. La iconografía es siempre Lucide.
8. **Redibujar el logo** (tipografía + una X dibujada). *"It is wrong every time."*
9. **Tipear «PXSOL» como texto.** La X es una forma gráfica propia.
10. **Rotar, deformar o agregarle glow al logo.**
10b. **El PX blanco sobre placa roja** (27/10/2026: no gusta), aunque venga del
    ícono del aviso «Nueva reserva directa». Va el isotipo PX oficial
    (`sistema-pxsol/marca/logos/pxsol-isotipo-px-blanco-rojo.svg`) sobre placa grafito (`#2A2A2E → #1A1A1A`).
    Las piezas viejas que lo tienen no se tocan sin pedido.
11. **Decoración inventada**: líneas divisorias bajo el texto, subrayados decorativos, barras,
    puntos ornamentales. Si un plano se siente vacío → tipografía más grande o mejor movimiento,
    **nunca** más decoración.
12. **Bajar jerarquía con opacidad.**
13. **Borde de color a la izquierda de una tarjeta.**
14. **Hairline y sombra a la vez.**
15. **Círculo completo** como forma decorativa: va media luna orientada. Y **nunca la «luna»
    roja** detrás del contenido en gráficas.
16. **Patrones de fondo y ruido.** ⚠️ **«Fotos a sangre» ya no está prohibido en gráficas**: desde
    el 10/11 y el 20/11/2026 la foto va **a sangre completa** o termina debajo de un
    bloque sólido (panel partido), y la tarjeta blanca flotando sobre una foto es «muy IA». Ver
    `NO-MUY-IA.md`. Con fotos grupales o de mucha gente sí va tarjeta (radio 40), no recorte
    (14/10). La anti-banda se resuelve al exportar, nunca con grano.
17. **Screenshots de app inclinados** en iso o perspectiva. Van rectos, a resolución completa.
18. **Stat cards** — Pxsol prefiere copy de beneficio concreto.
19. **Autorear con Roboto.**

**Producto y contenido**

20. **Inventar interfaz.** Si una pantalla necesita cambiar, se cambia en Claude Design y se
    re-exporta.
21. **Placeholders en una pieza que muestra el software** — ícono, dato o logo.
22. **Datos reales** de huéspedes, mails o teléfonos.
23. **Usar «tú» en piezas para Argentina**. Para Argentina, siempre voseo: *centralizá, entendé, automatizá*. Nunca
    usted. ⚠️ **En Chile es al revés: van en tú** (*escanea, guarda*), sin voseo
    (03/11/2026). Para otros países se mira qué usaron las piezas anteriores de ese país o se pregunta.
    **Colombia: tuteo y «alojamiento», nunca «hotel»** en el copy visible (25/11/2026:
    «en Colombia nunca usamos la palabra hotel»; el público son hostales, glampings, ecolodges y
    cabañas). Los nombres de capas no hace falta cambiarlos.

**Motion**

24. **Flotación constante** (elementos derivando ±5 px en bucle). *"Se lee como amateur."*
25. **Animar fondo, degradés, blobs, velos, difuminados, máscaras, fotos de fondo o mockups de
    dispositivo.** Cero keyframes. Tres excepciones y sólo tres (MD §8).
26. **Dos efectos en el mismo instante.**
27. **Repetir el click del CTA** en los dos ciclos de hover: *"se lee como bug."*

---

## 6 · ⚠️ CONFLICTOS SIN RESOLVER

**Quedan abiertos, con sus fuentes, para que decida Diseño.**

### ✅ 6.1 · Peso del titular — **CERRADO** (Diseño, 22 sep 2026)

> *"Titulares con palabras: Work Sans Light o Regular, nunca SemiBold. El 600 del DS queda
> reservado exclusivamente a numerales grandes de display."*

**La regla está en §2.** Resolvió cuatro fuentes con tres valores, separando **titular con
palabras** de **numeral de display** — que es, palabra por palabra, lo que decía el DS
(*"SemiBold 600 for the biggest hero numerals"*).

Quedan **descartados** el peso **500** de la tabla de marca del MD y el *«SemiBold 600 para
títulos grandes»* del prompt inicial.

### 6.2 · Rojo de marca — resuelto de hecho, pero queda el rastro

`00 Sistema` anota: *"02-tokens.md dice `#c41414` (leído del theme-color de pxsol.com). El design
system dice `#D20A11`. Tomé `#D20A11`. **Confirmar cuál manda antes de renderizar**."*

**`#D20A11` gana 3 a 1** (DS + MD + la instrucción de Diseño) y es el que se usa. Queda anotado sólo
para que `#c41414` no vuelva a entrar por la puerta de atrás.

### 6.3 · Base del ERP

**MD** «Colores por producto» dice `#522C2C`. **DS** dice: *"ERP cambió de base `#522C2C` →
**`#6D4B4B`** según el tablero oficial."* Se tomó el del DS en la tabla de §1 por ser posterior y
explícito, **pero el MD sigue diciendo lo viejo**.

### ⚠️ 6.4 · Tres productos con nombre distinto — **MITIGADO, no resuelto**

**Decisión de Diseño, 22 sep 2026:** se mantiene la **nomenclatura del DS**, y los tres colores en
disputa quedan **BLOQUEADOS para piezas públicas** hasta confirmarlos contra el tablero oficial.
La tabla y las condiciones están en §1.

| Color | **MD** lo llama | **DS** lo llama | |
|---|---|---|---|
| `#9A6DCE` | **Agente IA** | **ChatBot Hotelero / Widget web** | 🚫 bloqueado |
| `#C3D100` | *(no figura)* | **Agentes IA** | ok |
| `#827F7F` | **H+** | **B2B** | 🚫 bloqueado |
| `#1F315F` | **Pxsol B2B** | **Plataforma** *(«confirmar nombre»)* | 🚫 bloqueado |
| `#8519D9` | *(RMS figura **sin color asignado**)* | **RMS** | ok |

**Lo que falta para cerrarlo:** mirar el Figma `GRÁFICAS DE PRODUCTOS 2026` → `💥 ICONOS DE
PRODUCTOS` y confirmar a qué producto pertenece cada uno de los tres.

### 6.5 · Sobre qué design system corre el PMS real

`00 Sistema` anota: *"El brief nombra «DS Shadcn v1 - Pxsol» (base zinc). Lo que está cargado es
el design system Pxsol Hoteles Web. Usé este último. **Si el PMS real corre sobre shadcn/zinc,
los grises de las pantallas 01-08 hay que reemplazarlos** por los tokens de sidebar de shadcn."*

Sin cerrar. Afecta a ocho pantallas.

### ⚠️ 6.6 · Hex del rojo en los halos (abierto, 02/12/2026)

La nota del 01/12 (ads de remarketing) dice halos «rojo pxsol» con el hex
**`#D90000`** al 20 %. El rojo de marca es **`#D20A11`** (§1), y en los banners de firma del
19/11 se usó `#D20A11` al 9 %. **Preguntar si `#D90000` fue a propósito** o si el halo es el
`#D20A11`. Mientras tanto, usar `#D20A11`.

### ⚠️ 6.7 · Medias lunas detrás del screenshot (abierto, 02/12/2026)

§1 habilita **medias lunas** en color de producto detrás del screenshot del hero. Desde el
24/11 quedaron prohibidos («JAMÁS») arcos, círculos y bandas de color detrás de los recortes en
gráficas (`NO-MUY-IA.md`). **Preguntar si las medias lunas siguen valiendo** en el hero web o
quedan prohibidas en todo.
