# Mapa de beats

> ## ⚠️ LEER ESTO ANTES DEL RESTO — actualizado el 20 ago 2026
>
> **La Parte B de este documento describe un video que ya no existe.** Es el Storyboard v4: un
> video de **1:30 con ocho productos de 6,5 s cada uno** y una convergencia de cuatro etapas.
> El video real dura **2:30 (4500 frames)**, los productos van de **9,9 a 21,2 s**, y la
> convergencia tiene **seis** etapas en 9,3 s.
>
> Si tomás una decisión de duración leyendo la línea de tiempo de abajo, vas a hacer regresar
> trabajo que ya está resuelto.
>
> ### La fuente de verdad de las duraciones es `src/world/cameraPath.ts`, no este documento
>
> Ahí vive `CAMERA_PATH`, y los holds y vuelos de cada parada se declaran en
> `src/world/nodes/regions.ts`. Para verlo en una tabla, sin leer código:
>
> ```
> npx tsx scripts/recorrido.ts
> ```
>
> Eso imprime las 46 paradas con sus frames, duración, zoom, giro y qué encuadra, más los
> cuatro chequeos. **Cualquier número de duración que quieras citar, sacalo de ahí.**
>
> ### La línea de tiempo real
>
> | Bloque | Frames | Duración |
> |---|---|---|
> | Intro — plano general + 7 beats | 0 – 647 | 21,6 s |
> | Los 8 productos | 647 – 4221 | 119,1 s |
> | F5 · convergencia y cierre | 4221 – 4500 | 9,3 s |
> | **Total** | **4500** | **150 s = 2:30** |
>
> Y los productos no son parejos, que es el punto: cada uno dura lo que necesitan sus regiones.
>
> | Producto | Frames | Duración |
> |---|---|---|
> | PMS | 685 – 981 | 9,9 s |
> | Motor de Reservas | 1019 – 1424 | 13,5 s |
> | Página Web | 1462 – 1749 | 9,6 s |
> | Channel Manager | 1787 – 2181 | 13,1 s |
> | RMS | 2219 – 2723 | 16,8 s |
> | CRM Hotelero | 2761 – 3057 | 9,9 s |
> | ERP y POS | 3095 – 3548 | 15,1 s |
> | Agentes de IA | 3586 – 4221 | 21,2 s |
>
> ### Qué sigue vigente
>
> - **Toda la Parte A.** Es el análisis medido de la referencia y no describe nuestro video, así
>   que no puede quedar viejo — con **una excepción**, marcada más abajo en su lugar: la técnica
>   firma 1 propone vidrio esmerilado, y el glassmorphism quedó **prohibido** (CLAUDE.md §7).
> - **El copy de la intro.** Las siete frases están aprobadas y son las que corren en
>   el código. Lo que cambió son los tiempos, no las palabras.
> - **El orden de los ocho productos.**
> - **El requisito de stand**: quien pase y vea cinco segundos sueltos tiene que saber qué está
>   mirando. Es el que justifica el rail del PMS al abrir cada beat.
>
> ### Qué quedó viejo, en concreto
>
> | Lo que dice el doc | Lo que hay hoy |
> |---|---|
> | Duración total 1:30 | **2:30**, y sigue siendo provisoria: el objetivo es volver a 4050 o 3600 |
> | 8 productos × 6,5 s | 9,9 a 21,2 s cada uno. Cada producto son 3 a 6 paradas, no una |
> | Intro de 24 s, siete beats de ~3 s | 21,6 s, y los beats van de **0,87 s** (Conocé) a **3,60 s** (reveal de marca). Los dos de énfasis están en su tope: 3,0 s el pivot y 3,6 s el reveal |
> | Cada beat de producto es un plano | Cada producto abre con el **rail del PMS** y sigue por sus regiones del `.dc`, una por plano. Van de **3 paradas** (PMS, Página Web, Channel, CRM) a **6** (Agentes de IA) |
> | Convergencia de 14 s en 4 etapas: mosaico → mazo → vórtice radial → cierre | **279 frames (9,3 s) en 6 etapas**: revelación de la red → mazo → pétalo → colapso → logotipo → vuelta al mapa. Ver `src/world/converge.ts` → `PHASES` |
> | El vórtice radial | **No está implementado.** La etapa equivalente es el **pétalo** (una roseta), y el vórtice sigue en la lista de técnicas firma sin usar |
> | Cierre con placa "HOTELGA 2026" | **No hay placa final.** Contradice la regla dura #4: el último frame empalma con el primero. F5·T6 devuelve el plano general |
> | `08.A · Gestor de sitios` como parada de Página Web | Reemplazada por el **mosaico de tres webs de hotel** con su buscador (pedido). Ver `nodes/webPlanes.tsx` |
> | Channel con un plano contenedor antes del push-in | El contenedor **se sacó** el 20 ago 2026: la cámara se quedaba 1,3 s sobre una pantalla con el cuerpo en 7 px |
> | ERP con una parada | **Cinco**: rail, 09.E, un segundo rail (el cobro entra por Administración), 09.B y 09.D. Fue uno de los productos que forzó subir la duración |
>
> ### Por qué pasó, para que no vuelva a pasar
>
> El Storyboard v4 se escribió antes de que existieran los `.dc`. Cuando llegaron, cada producto
> pasó de *"nombre + tarjeta"* a usar **una región por plano**, y eso subió la duración tres
> veces en un día (1:30 → 2:00 → 2:15 → 2:30). El documento no siguió al código.
>
> La lección quedó en el diseño del repo, no en un párrafo: hoy las duraciones **se declaran una
> sola vez** (`regions.ts`), la cámara **se genera** desde ahí, y `npm run recorrido` las imprime.
> Un doc que las repita va a volver a quedar viejo, así que este no las repite: remite.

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

**1 · Tarjeta de vidrio esmerilado** — ⛔ **NO SE REPLICA**
Blanco semitransparente con blur fuerte, el gradiente del fondo filtrándose. Bisel claro tipo dispositivo físico. Radio ~28 px. Sombra suave en capas.
→ `backdrop-filter: blur()` + `rgba(255,255,255,.7)` + borde con gradiente + `box-shadow` múltiple.

> **Esto es lo que hace la referencia, y es la única de las cuatro técnicas que descartamos.**
> Decisión (18 ago 2026): el vidrio esmerilado venía de ClickUp, no de Pxsol, y el
> README del design system es textual — *"Pxsol intentionally avoids tech-bro gradients,
> **glassmorphism panels**, and cool blue/violet palettes."*
>
> Las tarjetas del video son **sólidas**: `#FFFFFF` o `#F9F9F9` sin alpha, radio 26, sombra en
> capas tintada con ink `#000017`. Ver CLAUDE.md §7, que además define el único lugar donde
> `backdrop-filter` sigue permitido: el marco alrededor de una captura de pantalla.

**2 · Código de color por producto**
Cada tarjeta lleva un acento propio en el header: verde, rojo, azul, violeta, naranja, teal. Se repite consistentemente en todo el video. Es lo que hace legible el mosaico.
→ Se define en `02-tokens.md`, un color por producto Pxsol.

**3 · Mosaico → colapso en mazo → logo**
Diez tarjetas en grilla suelta *(en nuestro video son **ocho**: la lista de productos se cerró en 8 paraguas)*, cada una rotada 2-4°, con deriva lenta. Se apilan en un mazo 3D y el mazo se convierte en el logo. Es el mejor momento del video y la metáfora de convergencia.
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
- Duración total: **1:30** (era 1:43 con 10 productos)

**Fuente de las pantallas: el proyecto de Claude Design** (11 páginas, export en `assets/claude-design/`). El centro de ayuda queda solo como referencia histórica, no se bajan capturas de ahí.

### Línea de tiempo

```
0:00 ─ 0:24   Intro                    24 s
0:24 ─ 1:16    8 productos × 6,5 s     52 s
1:16 ─ 1:30   Convergencia + cierre    14 s
              ─────────────────────────────
                                       90 s = 1:30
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

**Nota:** el loop tiene que cerrar sin costura. **Decisión del 18 ago 2026:** con la arquitectura de lienzo (`docs/11-motion-spec.md`) ya no alcanza con que coincida el fondo — el video **abre y cierra en el mismo encuadre**, el plano general del mapa completo. El frame 0 es el mapa a zoom bajo, la cámara entra hacia el dolor 1, y el último frame vuelve exactamente ahí.

### 2 · Los 8 productos paraguas (0:24 – 1:16 · 6,5 s cada uno)

> **Actualizado 18 ago 2026.** Eran 10. Ahora son **8 paraguas**, y los dos que salían de la lista — GDS/B2B y Huésped+ — **no se eliminan: entran como chips** dentro de la tarjeta del paraguas que los contiene (`docs/05-productos.md`). El orden narrativo de Edición queda **intacto**: sacando #5 y #8 de la lista de 10, los otros ocho conservan su secuencia.
>
> Los chips van en el acento del paraguas, sin color propio.

Orden narrativo de Edición, confirmado. Agrupa por momento del negocio, no por número de archivo.

| # | Paraguas | Chips | Color | Ícono | Widget | Copy |
|---|---|---|---|---|---|---|
| 1 | **PMS** 🔍 | — | Verde `#67B09D` | `building-2` | Plano de ocupación | |
| 2 | Motor de Reservas | — | Rojo `#F64545` | `calendar-days` | Selector de fechas + tarifas | |
| 3 | Página Web | Publicidad/ADS · Marketing | Verde claro `#95C160` | `monitor` | Editor del sitio + métricas de campaña | |
| 4 | Channel Manager | GDS · B2B | Naranja `#FF7316` | `shuffle` | Grilla de canales sincronizados | |
| 5 | RMS | — | Violeta `#8519D9` | `trending-up` | Tarifas sugeridas por IA | |
| 6 | CRM Hotelero | Huésped+ | Amarillo `#EAC300` | `mail` | Guest 360 + bandeja de consultas | |
| 7 | ERP | POS · Costos · Facturador | Marrón `#6D4B4B` | `receipt` | Caja, facturación y proveedores | |
| 8 | **Agentes de IA** 🔍 | Asistente 24/7 · Chatbot | Lima `#C3D100` | `sparkles` | Conversación del agente | **"Todos tus agentes de IA en un solo lugar"** |

🔍 = **zoom profundo al widget real.** Solo dos productos lo tienen: el PMS porque **abre** la serie, y Agentes de IA porque **cierra** y es el diferencial de Pxsol IA que pedía el brief original. Si el único zoom profundo fuera el PMS, el momento de IA quedaría como un producto cualquiera. Los otros seis van con plano de nombre + tarjeta 01.C parametrizada.

**Los tres ⚠️ de color sin definir desaparecen:** GDS y Huésped+ pasan a ser chips y heredan el acento de su paraguas; ERP toma `#6D4B4B`, que sí es oficial (tablero "Productos" del `.fig`, `docs/02-tokens.md`).

**Lógica del orden, sin cambios:** conseguir la reserva (PMS → Motor) → que te encuentren y vendas en todos lados (Página Web *con ADS* → Channel Manager *con GDS/B2B*) → cobrar mejor esa demanda (RMS) → cuidar la relación con el huésped (CRM *con Huésped+*) → la trastienda que sostiene todo (ERP *con POS*) → cierre con la IA que conecta todo (Agentes de IA), como puente al outro.

Los chips mantienen cada sub-producto en el tramo del relato donde Edición lo había puesto: GDS y B2B siguen en "vendé en todos lados", Huésped+ sigue en "cuidá la relación".

#### Requisito de legibilidad en stand

**Cada beat de producto lleva el nombre del producto en pantalla, grande y legible a 3-4 metros.** No basta la tarjeta con el widget.

Motivo: a 1:30, cualquiera que pase ve 5 u 8 segundos de 90. Puede caer en el medio del producto 7 sin saber qué está mirando. El nombre es lo que hace que un fragmento aislado siga comunicando.

**Cómo se resuelve** (`docs/11-motion-spec.md`, "Una sola palabra por plano"): el nombre del producto es un **plano de una sola palabra**, enorme, que la cámara ve antes de acercarse a la tarjeta. Se lee siempre, incluso a 3-4 metros y de reojo.

#### Mapa de interacciones — qué hace cada producto en pantalla

> **Diseño, 18 ago 2026.** Cada producto tiene que mostrarse **usándose**, con una operación real de Pxsol. No animaciones de presentación.
>
> **Requisito duro:** si el `.dc` de Claude Design no tiene el elemento, no se inventa. Mostrar un toggle que en el producto real no existe es inventar interfaz, y `CLAUDE.md` regla dura #1 lo prohíbe.

Primitivas ya construidas y reutilizables: `Product-Cursor` · `ClickReveal` · `TypedSearch` · `CountUp` · `ChartDraw`.

Verificado con `grep` sobre los `data-anim` reales de cada `.dc` (18 ago 2026).

| # | Producto | Interacción | Ganchos reales del `.dc` | Estado |
|---|---|---|---|---|
| 1 | **PMS** | Buscador del sistema tipeado + colapso de categorías del plano + barras dibujándose | `omnibox` · `omnibox-caret` · `hide-categories` · `plan-bar` · `plan-count` | ⚠️ **cambiada** |
| 2 | Motor de Reservas | Se seleccionan fechas y aparece la tarifa | `date-range` · `date-strip` · `rate-cell` · `search-cta` · `voucher-card` | ✅ |
| 3 | Página Web | Se publica una página + se dibujan las métricas de campaña | `page-status` · `publish` · `traffic-line` · `donut-arc` · `funnel-step` | ⚠️ **cambiada** |
| 4 | Channel Manager | Se actualiza una tarifa y los canales sincronizan en cascada | `sync-apply` · `sync-log-row` · `channel-status` · `channel-row` | ✅ |
| 5 | RMS | Se dibuja la curva sugerida, aparece la recomendación y **se acepta** | `line-suggested` · `recommendation` · `decision-accept` · `suggested-rate` | ✅ **mejor que lo propuesto** |
| 6 | CRM | Entra una consulta y se dispara la respuesta con plantilla | `thread-item` · `template-switch` · `compose` · `case-state` | ✅ |
| 7 | ERP | Los números de caja diaria cuentan hacia arriba | `counter` · `balance-card` · `stock-value` · `supplier-balance` | ✅ |
| 8 | **Agentes de IA** | Llega el mensaje del huésped, el agente tipea y responde | `chat-bubble` · `chat-typing` · `agent-action` · `workflow-node` | 🔴 **bloqueado** |

**Las dos que cambiaron, y por qué:**

- **PMS** — *"una reserva se expande y muestra el detalle"* **no existe**. El `.dc` tiene las barras del plano (`plan-bar`) pero ningún panel de detalle ni estado expandido. Lo que sí existe y es operación real: el buscador del sistema tipeándose (`omnibox` + `omnibox-caret`) y el colapso de categorías (`hide-categories`), que es un botón real del Plano de Ocupación.
- **Página Web** — *"los módulos del editor se arrastran y ensamblan"* **no existe**. El `.dc` lo dice él mismo: *"el gestor y la lista de páginas, pero no el editor modular abierto — que es el argumento del producto. Pedime una captura de Editar en una página."* Lo que sí existe: publicar una página y las métricas de campaña dibujándose, que además cubre la mitad "y Publicidad" del producto.

**🔴 El bloqueo de Agentes de IA**

El `.dc` declara: *"No tengo ninguna captura del módulo real. En el sidebar del PMS aparece con candado. Necesito: la pantalla del módulo, un hilo de Conversaciones con un agente, y la configuración de un workflow.* **Sin eso, la 04.B y la 04.D son estructura propuesta, no transcripción.**"

O sea: las dos regiones que necesita la interacción de chat (`04.B AgentConversation` y `04.D AgentWorkflow`) **no son transcripciones de una captura real**. Animarlas viola la regla dura #1 igual que inventarlas acá.

Es el producto que cierra el video y el diferencial de Pxsol IA, así que no se puede resolver bajando el beat. **Hace falta pedir la captura** — el módulo está con candado en la cuenta demo, así que se necesita una cuenta interna que lo tenga activo, o capturas de un hotel cliente con los datos tapados.

**Otras capturas que los `.dc` piden y conviene juntar en el mismo pedido:**

| Producto | Qué falta |
|---|---|
| ERP y POS | La comanda abierta con productos, mesa y total, y la carta — *"la pieza más animable del POS"* |
| CRM | La ficha de un contacto |
| Motor de Reservas | Definir si el video muestra **v8 o v10** del motor — v10 es opt-in; si se captura v8, el video nace viejo |
| Huésped+ | El check-in online (hoy es chip de CRM, así que no bloquea) |

---

#### Alerta de color

**Motor de Reservas es `#F64545` y la marca es `#D20A11`.** Los dos leen "rojo". En el mosaico, Motor va a parecer "el del color de la marca" y le va a robar jerarquía al resto. Revisar cuando estén las 8 tarjetas juntas.

Se agrava con la Capa 3: los **pulsos de los caminos también son `#D20A11`**. En el plano general del mapa, Motor y los pulsos van a compartir color. Verificar en el frame 0, que es donde se ven todos juntos.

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

### 3 · Convergencia + cierre (1:16 – 1:30 · 14 s)

Lo que faltaba en v3. **No es decoración: es el argumento visual de la tagline.**

Tal como estaba, el video decía "tenemos diez productos". Con esta secuencia dice "somos un solo sistema". Es la diferencia entre un catálogo y una promesa.

| Tiempo | Beat | Visual | Texto |
|---|---|---|---|
| 1:16 – 1:20 | **Mosaico** | Las 8 tarjetas aparecen juntas en grilla suelta, cada una rotada 2-4°, con deriva lenta. Se ven los 8 colores | — |
| 1:20 – 1:23 | **Colapso en mazo** | El mosaico se apila en un mazo 3D. Los cantos de las tarjetas dejan ver los 8 colores | — |
| 1:23 – 1:27 | **Vórtice radial** | El mazo se abre en círculo, tarjetas apuntando hacia afuera a 45°, girando lento | **"Software hotelero all in one"** |
| 1:27 – 1:30 | **Cierre** | El vórtice colapsa de nuevo en mazo y el mazo se convierte en el logo PXSOL. Los 8 colores quedan como cantos | Logo + "Software Hotelero all-in-one" + HOTELGA 2026 |

**El cierre de v3 no es una placa aparte: es el frame final de esta animación.** Los "colores de producto" que pedía el guion son literalmente los cantos de las tarjetas apiladas.

#### Por qué "Software hotelero all in one" y no la alternativa

Se evaluó "Todos tus agentes de IA en un solo lugar" para este momento y se descartó por incoherencia con la imagen: en el vórtice giran 8 tarjetas de producto (PMS, Channel, GDS, ERP, POS...), y solo una es Agentes de IA. El texto prometería agentes mientras la imagen muestra un ERP.

Esa frase se reubicó en el **beat 10**, donde el widget es la conversación del agente y el visual sí es de IA. Además deja el video entrando a la convergencia con la nota de IA alta, que es lo que pedía el brief original ("que se identifique el ecosistema de Pxsol IA").

#### La tagline vuelve

**"Software Hotelero all-in-one" es la tagline oficial de Pxsol** (manual de marca 2026 — tarjetas personales, tote bag, tazas, lanyard). Reemplaza a "Tu hotel, un solo sistema", que no figura en el manual y se elimina del proyecto.

Aparece en el reveal de marca (0:19) y en el cierre (1:27): al principio es una promesa; al final, con las 8 tarjetas girando detrás, es una demostración. Cierra el círculo.

⚠️ **A confirmar:** con este cambio, la frase también queda en el vórtice radial (1:23–1:27, fila de arriba) — es decir, se lee dos veces seguidas en 7 segundos (vórtice → cierre). Puede leerse como refuerzo (la promesa se repite hasta que se convierte en el logo) o como redundante. Si se quiere evitar la repetición inmediata, la opción más simple es sacar el texto del vórtice y dejar la tagline únicamente en el cierre, donde tiene más peso (logo + tarjetas convergiendo).

### Margen

90 s. Con 8 productos en vez de 10, el margen dejó de ser un problema: sobran 15 s contra el objetivo de 105. Si en algún momento hiciera falta estirar, los beats de producto pueden subir de 6,5 a 7,5 s sin tocar intro ni convergencia.
