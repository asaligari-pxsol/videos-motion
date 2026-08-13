# Mapa de beats

## Parte A — Análisis de la referencia (ClickUp 4.0)

59,4 s · 1920×1080 · 29,97 fps · 28 cortes detectados.

Cortes en segundos: `6,34 · 10,24-10,31 · 12,25-12,31 · 13,78-13,85 · 21,39 · 22,89 · 25,09 · 35,44 · 36,20 · 37,74 · 45,65 · 47,01 · 47,41 · 50,08-50,58 · 52,09-52,59`

Los grupos de tres cortes en frames consecutivos (10,24 / 10,28 / 10,31) son **flashes de un frame**, no cortes de escena. Es un recurso de transición: un destello blanco que tapa el cambio de plano.

### Estructura en cuatro actos

| Tramo | Acto | Qué pasa |
|---|---|---|
| 0 – 15 s | **Problema** | Tipografía cinética pura, **cero UI**. Fondo claro, diagrama caótico rojo detrás. Iconos de apps volando por trazos dibujados a mano. Bloque oscuro en 6-9 s. |
| 15 – 20 s | **Reveal** | "Meet" → logo ClickUp 4.0 sobre gradiente suave |
| 20 – 52 s | **Producto** | Módulos flotando, mosaico, colapso en mazo, perspectiva 3D, vórtice radial |
| 52 – 59 s | **Cierre** | Lockup + tagline, sostenido 6 s |

### Hallazgo principal

**El producto aparece solo ~20 de los 59 s, y casi nunca como captura completa.** Lo que se ve son *módulos abstraídos*: tarjetas de vidrio esmerilado con el header (icono de color + nombre del producto) y 5 o 6 filas de contenido. Nada más.

La captura completa de app aparece únicamente en dos planos de perspectiva 3D extrema (35-38 s), y ahí está tan inclinada y con tanta profundidad de campo que no se lee el detalle.

**Consecuencia para nosotros:** no hacen falta 8 pantallas completas pixel-perfect. Hacen falta ~8 tarjetas-módulo (la esencia de cada producto) + 2 o 3 pantallas completas para los planos en perspectiva. Ambas cosas salen de la misma captura real.

### Las cuatro técnicas firma

**1 · Tarjeta de vidrio esmerilado**
Blanco semitransparente con blur fuerte, el gradiente del fondo filtrándose. Bisel claro tipo dispositivo físico. Radio ~28 px. Sombra suave en capas.
→ `backdrop-filter: blur()` + `rgba(255,255,255,.7)` + borde con gradiente + `box-shadow` múltiple.

**2 · Código de color por producto**
Cada tarjeta lleva un acento propio en el header: verde, rojo, azul, violeta, naranja, teal. Se repite consistentemente en todo el video. Es lo que hace legible el mosaico.
→ Se define en `02-tokens.md`, un color por producto Pxsol.

**3 · Mosaico → colapso en mazo → logo**
Diez tarjetas en grilla suelta, cada una rotada 2-4°, con deriva lenta. Se apilan en un mazo 3D y el mazo se convierte en el logo. Es el mejor momento del video y la metáfora de convergencia.
→ `perspective` + `rotate3d` + `translateZ`.

**4 · Vórtice radial**
Tarjetas en círculo apuntando hacia afuera, inclinadas en 3D, rotando lento. El texto vive en el centro. La rotación sigue hasta que las tarjetas quedan de canto y se ven los biseles metálicos — eso mismo funciona como transición al plano siguiente.

### Detalles fáciles de pasar por alto

- **Grano de película sutil sobre todo el video.** Evita el banding en los gradientes y es buena parte de la sensación premium. Una capa de overlay en Remotion.
- **Gradiente mesh animado** de fondo: magenta / naranja / azul, desplazándose muy lento.
- **El trazo dibujado a mano** como motivo recurrente: una línea continua que se dibuja y conecta elementos. `stroke-dasharray` animado.
- **Ciclo de palabras** en 40-42 s: se ve el caret de texto, es un efecto de tipeo.
- **Flashes de un frame** para tapar cortes.

---

## Parte B — Guion oficial (Storyboard v4)

Base: Storyboard v3 de Edición. Cambios de v3 → v4:

- Se agrega la **secuencia de convergencia** (14 s) antes del cierre, y el cierre se fusiona con ella
- Los beats de producto pasan de 5,5 s a **6,5 s** (legibilidad en stand)
- Copy de cierre definido: **"Software hotelero all in one"**
- Copy del beat 10 definido: **"Todos tus agentes de IA en un solo lugar"**
- Duración total: **1:43**

**Fuente de las pantallas: el proyecto de Claude Design** (11 páginas, export en `assets/claude-design/`). El centro de ayuda queda solo como referencia histórica, no se bajan capturas de ahí.

### Línea de tiempo

```
0:00 ─ 0:24   Intro                    24 s
0:24 ─ 1:29   10 productos × 6,5 s     65 s
1:29 ─ 1:43   Convergencia + cierre    14 s
              ─────────────────────────────
                                      103 s = 1:43
```

### 1 · Intro (0:00 – 0:24)

Sin cambios respecto a v3. Tipografía cinética pura, cero UI de producto.

**Copy APROBADO el 13 de agosto de 2026.** No modificar sin volver a consultar: cambiar una frase cambia el largo de las líneas, los saltos en vertical y el timing del beat.

| Tiempo | Escena | Texto |
|---|---|---|
| 0:00 – 0:03 | Dolor 1 · fondo claro | "Sistemas sueltos." |
| 0:03 – 0:06 | Dolor 2 · fondo oscuro, diagrama spaghetti | "Planillas que no se hablan entre sí." |
| 0:06 – 0:09 | Dolor 3 · fondo claro, íconos dispersos | "Cada canal, un mundo aparte." |
| 0:09 – 0:12 | Dolor 4 · negro, seco | "Contexto perdido." |
| 0:12 – 0:16 | Pivot | "Es hora de terminar con el caos." |
| 0:16 – 0:19 | Puente | "Conocé" |
| 0:19 – 0:24 | Reveal de marca | Logo PXSOL + "Software Hotelero all-in-one" |

**Nota:** el fondo del frame 0:00 tiene que ser el mismo que el del frame final (1:43) para que el loop no tenga costura.

### 2 · Los 10 productos (0:24 – 1:29 · 6,5 s cada uno)

Orden narrativo de Edición, confirmado. Agrupa por momento del negocio, no por número de archivo.

| # | Producto | Color | Ícono | Widget | Copy |
|---|---|---|---|---|---|
| 1 | PMS | Verde `#67B09D` | `building-2` | Plano de ocupación | |
| 2 | Motor de Reservas | Rojo `#F64545` | `calendar-days` | Selector de fechas + tarifas | |
| 3 | Página Web y Publicidad | Verde claro `#95C160` | `monitor` | Editor del sitio + métricas de campaña | |
| 4 | Channel Manager | Naranja `#FF7316` | `shuffle` | Grilla de canales sincronizados | |
| 5 | GDS y B2B | Azul profundo `#3D6FD9` ⚠️ | `globe` | Portal B2B y conexiones GDS | |
| 6 | RMS | Violeta `#8519D9` | `trending-up` | Tarifas sugeridas por IA | |
| 7 | CRM Hotelero | Amarillo `#EAC300` | `mail` | Guest 360 + bandeja de consultas | |
| 8 | Huésped Plus | Rosa `#E0498F` ⚠️ | `qr-code` | Check-in y tareas del huésped | |
| 9 | ERP y POS | Acero `#4C7EA6` ⚠️ | `receipt` | Caja, facturación y proveedores | |
| 10 | **Agentes de IA** | Lima `#C3D100` | `sparkles` | Conversación del agente | **"Todos tus agentes de IA en un solo lugar"** |

⚠️ = color propuesto por el equipo, sin color oficial de marca definido. Los tres son productos de capa ecosistema (aparecen sobre todo en mosaico y vórtice, chicos y juntos), así que el color exacto pesa poco. **No es un bloqueo.**

**Lógica del orden:** conseguir la reserva (PMS → Motor) → que te encuentren y vendas en todos lados (Web/Publicidad → Channel Manager → GDS/B2B) → cobrar mejor esa demanda (RMS) → cuidar la relación con el huésped (CRM → Huésped Plus) → la trastienda que sostiene todo (ERP/POS) → cierre con la IA que conecta todo (Agentes de IA), como puente al outro.

#### Requisito de legibilidad en stand

**Cada beat de producto lleva el nombre del producto en pantalla, grande y legible a 3-4 metros.** No basta la tarjeta con el widget.

Motivo: a 1:43, cualquiera que pase ve 5 u 8 segundos de 103. Puede caer en el medio del producto 7 sin saber qué está mirando. El nombre es lo que hace que un fragmento aislado siga comunicando.

#### Alerta de color

**Motor de Reservas es `#F64545` y la marca es `#D20A11`.** Los dos leen "rojo". En el mosaico, Motor va a parecer "el del color de la marca" y le va a robar jerarquía al resto. Revisar cuando estén las 10 tarjetas juntas.

#### Animación de los beats de producto

**Pendiente de implementar** — queda definido acá antes de animar, no se toca código todavía.

Lo que hace que una pantalla se vea *usándose* en vez de ser una captura estática con un efecto de cámara encima:

- **Cursor** que aparece, se mueve hasta un elemento de la UI y hace clic
- **El elemento reacciona al clic** — no es decoración, es la prueba de que el clic hizo algo: una fila que se expande, un toggle que cambia de estado, un panel que se abre
- **Campos de búsqueda** que se tipean carácter por carácter (mismo recurso que el typewriter de la intro — `Typewriter.tsx` — pero ahora aplicado a un input real de la UI) y despliegan resultados a medida que se escribe
- **Contadores de métricas** subiendo de 0 al valor final (ocupación, tarifa, ingresos — lo que muestre el widget de cada producto)
- **Gráficos dibujándose** — mismo principio que el trazo a mano de la intro (`stroke-dasharray`), aplicado a curvas y barras reales de la UI en vez de un garabato

Cada producto usa 2 o 3 de estos según lo que su widget realmente haga (docs/05-productos.md) — no los cinco en cada beat. El criterio es el mismo que ya rige la intro (CLAUDE.md, regla dura #6): la animación demuestra el producto, no decora encima de él.

Los `data-anim` de cada pantalla (`docs/08-ganchos.md`) son el punto de enganche: cada gancho que llega de Claude Design debería mapear a una de estas técnicas.

### 3 · Convergencia + cierre (1:29 – 1:43 · 14 s)

Lo que faltaba en v3. **No es decoración: es el argumento visual de la tagline.**

Tal como estaba, el video decía "tenemos diez productos". Con esta secuencia dice "somos un solo sistema". Es la diferencia entre un catálogo y una promesa.

| Tiempo | Beat | Visual | Texto |
|---|---|---|---|
| 1:29 – 1:33 | **Mosaico** | Las 10 tarjetas aparecen juntas en grilla suelta, cada una rotada 2-4°, con deriva lenta. Se ven los 10 colores | — |
| 1:33 – 1:36 | **Colapso en mazo** | El mosaico se apila en un mazo 3D. Los cantos de las tarjetas dejan ver los 10 colores | — |
| 1:36 – 1:40 | **Vórtice radial** | El mazo se abre en círculo, tarjetas apuntando hacia afuera a 36°, girando lento | **"Software hotelero all in one"** |
| 1:40 – 1:43 | **Cierre** | El vórtice colapsa de nuevo en mazo y el mazo se convierte en el logo PXSOL. Los 10 colores quedan como cantos | Logo + "Software Hotelero all-in-one" + HOTELGA 2026 |

**El cierre de v3 no es una placa aparte: es el frame final de esta animación.** Los "10 colores de producto" que pedía el guion son literalmente los cantos de las tarjetas apiladas.

#### Por qué "Software hotelero all in one" y no la alternativa

Se evaluó "Todos tus agentes de IA en un solo lugar" para este momento y se descartó por incoherencia con la imagen: en el vórtice giran 10 tarjetas de producto (PMS, Channel, GDS, ERP, POS...), y solo una es Agentes de IA. El texto prometería agentes mientras la imagen muestra un ERP.

Esa frase se reubicó en el **beat 10**, donde el widget es la conversación del agente y el visual sí es de IA. Además deja el video entrando a la convergencia con la nota de IA alta, que es lo que pedía el brief original ("que se identifique el ecosistema de Pxsol IA").

#### La tagline vuelve

**"Software Hotelero all-in-one" es la tagline oficial de Pxsol** (manual de marca 2026 — tarjetas personales, tote bag, tazas, lanyard). Reemplaza a "Tu hotel, un solo sistema", que no figura en el manual y se elimina del proyecto.

Aparece en el reveal de marca (0:19) y en el cierre (1:40): al principio es una promesa; al final, con las 10 tarjetas girando detrás, es una demostración. Cierra el círculo.

⚠️ **A confirmar:** con este cambio, la frase también queda en el vórtice radial (1:36–1:40, fila de arriba) — es decir, se lee dos veces seguidas en 7 segundos (vórtice → cierre). Puede leerse como refuerzo (la promesa se repite hasta que se convierte en el logo) o como redundante. Si se quiere evitar la repetición inmediata, la opción más simple es sacar el texto del vórtice y dejar la tagline únicamente en el cierre, donde tiene más peso (logo + tarjetas convergiendo).

### Margen

103 s de 105 objetivo. Quedan 2 s de colchón. Si hace falta recortar, los beats de producto bajan de 6,5 a 6 s (−5 s) sin tocar intro ni convergencia.
