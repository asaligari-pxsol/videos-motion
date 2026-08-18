# Ganchos de animación (`data-anim`)

Contrato entre Claude Design y Remotion. Cada pantalla recreada en Claude Design declara sus `data-anim`; Remotion los usa para animar.

**Si un gancho existe en el componente pero no está acá, la animación no lo va a usar.**

---

## 01 · PMS — verificado contra el export (18 ago 2026)

Fuente: `assets/claude-design/01 PMS.dc.html`, y la propia tabla `pmsHooks` / `animHooks` que la página declara en su `DCLogic`. **No es una lista deseada: son los 32 atributos que están en el markup**, contados con `grep`.

**32 atributos · 27 hooks distintos**, repartidos en las tres regiones. `counter` aparece 4 veces, `usability-meter` y `nav-badge` 2 cada uno.

Transpilados a `src/screens/pms/`. Los `data-anim` **se conservan tal cual** en el JSX.

### 01.A · `PmsScreenFull` — pantalla completa (1920×1000)

| `data-anim` | Dueño | Qué anima |
|---|---|---|
| `pms-topbar` | `AppTopbar` | Barra oscura superior, entrada desde arriba |
| `omnibox` | `AppTopbar` | Buscador del sistema: foco + tipeo |
| `omnibox-caret` | `AppTopbar` | Caret parpadeante del tipeo |
| `pms-sidebar` | `AppSidebar` | Rail oscuro de 108px: colapso 108 → 72px |
| `nav-item` | `AppSidebar` | Label que se desvanece al colapsar |
| `nav-badge` ×2 | `AppSidebar` | Contador rojo (569 / 17602). Animable con `counter` |
| `greeting` | `PmsGreeting` | Saludo + fecha, entrada por palabra |
| `usability-meter` | `PmsUsabilityMeter` | Barra 0 → 75% + contador del porcentaje |
| `counter` | `Metric` | Cifra de 0 al valor final |
| `arrival-row` | `PmsArrivals` | Filas de check-in / check-out, cascada |
| `booking-row` | `PmsTodayBookings` | Reservas del día |
| `shortcut-card` | `PmsShortcuts` | Grilla de accesos, entrada escalonada |
| `news-card` | `PmsNewsFeed` | Novedades, entran de a una |
| `task-card` | `PmsNextTask` | Próxima tarea |
| `notice-card` | `PmsSystemNotices` | Avisos del sistema |

### 01.B · `PmsOccupancyPlan` — Plano de Ocupación

| `data-anim` | Qué anima |
|---|---|
| `plan-topbar` | Barra de herramientas del plano |
| `plan-v2` | Badge de versión |
| `counter` | Cifra de 0 al valor final |
| `plan-grid` | La grilla completa: entrada del contenedor |
| `hide-categories` | Colapso de las categorías de habitación |
| `plan-room` | Fila de habitación |
| `plan-day` | Columna de día |
| `plan-count` | Contador de ocupación |
| `plan-bar` | **La barra de reserva atravesando la grilla.** Es el gesto principal del widget |

### 01.C · `PmsModuleCard` — tarjeta de módulo

| `data-anim` | Dueño | Qué anima |
|---|---|---|
| `mesh-bg` | Fondo | Deriva del gradiente mesh ⚠️ ver abajo |
| `module-card` | `PmsModuleCard` | Frame completo: entrada, deriva y rotación 3D |
| `module-header` | `PmsModuleCard` | Chip de color + nombre. **Entran antes que las filas** |
| `module-row` | `PmsModuleCard` | Filas escalonadas, 2–3 frames de offset entre cada una |
| `counter` ×2 | `Metric` | Cifras |
| `usability-meter` | — | Barra + porcentaje |

---

## Dos ganchos que el export declara y este proyecto ya no usa

El export se generó antes de las decisiones del 18 ago 2026. Estos dos quedaron desactualizados:

| Gancho del export | Qué dice | Qué manda ahora |
|---|---|---|
| `glass-card` (en `animHooks`) | *"GlassCard — entrada, deriva, rotación"* | **El glassmorphism está prohibido** (CLAUDE.md §7). El componente es `SolidCard`. El gancho equivalente en el markup real es `module-card` |
| `mesh-bg` | *"ciclo de 20 s"* | El ciclo lo define el **`meshDrift` del DS** (CLAUDE.md §8), no los 20 s. El gancho sigue siendo válido; cambia la duración |

Lo mismo con la lista `radii` que trae la página (`28 · GlassCard`) y su `shadows` (`GlassCard`): son del sistema viejo. Los valores vigentes están en `docs/02-tokens.md` — radio **26**, sombras tintadas con ink.

---

## Timing — el mismo para todos los ganchos

De `docs/02-tokens.md`, sección Motion. Vale para cualquier gancho de cualquier pantalla:

- **Easing:** `Easing.bezier(0.22, 0.61, 0.36, 1)` — importar `EASE_PXS` de `src/tokens.ts`
- **Reveal** (`*-card`, `*-row`, `module-header`): 15 frames, fade + `translateY(8 → 0)`
- **UI** (`nav-badge`, `plan-v2`, chips): 6 frames
- **Stagger entre hermanos:** 2–3 frames, como pide `module-row`

---

## 03 · Channel Manager — verificado (18 ago 2026)

Transpilado: **03.A** (pantalla completa) y **03.D** (tarjeta módulo propia).

| `data-anim` | Región | Qué anima |
|---|---|---|
| `channel-table` | 03.A | La tabla de canales |
| `channel-row` | 03.A | Fila de canal |
| `channel-status` | 03.A · **03.D** | **Estado del canal — la cascada** |
| `channel-logo` | 03.A | Logo de la OTA |
| `new-connection` | 03.A | Botón "Nueva Conexión" |
| `module-card` · `module-header` · `module-row` | 03.D | La tarjeta propia |
| `counter` | 03.D | Contador de canales, en paralelo a la cascada |

**La interacción sale del propio `.dc`**, que la describe textual en su nota de
la 03.D: *"Las filas entran ya en estado 'Sincronizando' y pasan a
'Sincronizado' una tras otra, de arriba hacia abajo. El contador de canales
corre en paralelo."*

### La 03.C también se anima

`03.C ChannelBulkSync` (`sync-apply`, `sync-log`, `sync-log-row`) es el panel de
propagación en curso. El export lo anota como armado por el diseño y no copiado
de una captura — **y se usa igual**: sale de la estructura real del producto
(CLAUDE.md, regla dura #1, precisión del 18 ago 2026).

La cascada principal va sobre la **03.D**, que es la tarjeta que entra al video;
la 03.C queda disponible como plano de apoyo.

---

## 04 · Agentes de IA — de capturas reales (18 ago 2026)

No sale del `.dc`: sale de `assets/capturas/`. El export declaraba sus regiones
04.B y 04.D como *"estructura propuesta, no transcripción"*, y eso ya no aplica.

| `data-anim` | Región | Qué anima |
|---|---|---|
| `agent-card` · `agent-avatar` | 04.A | La tarjeta del agente |
| `new-agent` | 04.A | Botón "+ Crear agente" — el clic que abre el modal |
| `modal-scrim` · `wizard` | 04.B | El modal "Editar agente" |
| `wizard-progress` · `wizard-step` | 04.B | **La barra de los 3 pasos llenándose** |
| `wizard-name` | 04.B | El nombre tipeándose |
| `avatar-grid` · `hair-swatch` | 04.B | Grilla de peinados y colores |
| `routine-card` · `routine-state` | 04.C | **La rutina apareciendo con el badge "Activa"** |
| `channel-chip` | 04.C | Chips de canal |
| `new-routine` | 04.C | Botón "+ Nueva rutina" |

---

## 02 Motor de Reservas — `src/screens/motor/`

Regiones `02.D` tarjeta · `02.F` escenarios · `02.G` chat del agente · `02.H` flujo.

| `data-anim` | Región | Qué anima |
|---|---|---|
| `module-card` · `module-header` · `counter` | 02.D | La tarjeta y el contador de reservas directas |
| `date-cell` | 02.D | La tira de fechas pintándose de izquierda a derecha |
| `rate-row` · `rate-accent` | 02.D | Las tarifas cayendo escalonadas |
| `delta` | 02.D | **El "+20 %" — último en aparecer, es lo que justifica el producto** |
| `scenario-row` · `new-scenario` | 02.F | Las reglas por intervalo |
| `bubble` · `typing` · `outcome` | 02.G | El agente cotizando y la reserva confirmada |
| `flow` · `flow-step` | 02.H | El argumento en cinco frases |

---

## 05 RMS — `src/screens/rms/`

Regiones `05.E` tarjeta · `05.D` grilla de decisión · `05.F` flujo.

| `data-anim` | Región | Qué anima |
|---|---|---|
| `module-card` · `module-header` · `counter` | 05.E | La tarjeta y el contador de fechas |
| `module-row` | 05.E | Las fechas entrando con su barra de ocupación |
| `suggested-rate` | 05.E · 05.D | La tarifa sugerida contra la actual tachada |
| `decision-grid` · `decision-row` | 05.D | La grilla completa |
| `decision-accept` | 05.D | **El gesto del beat: se ACEPTAN las sugerencias, una por una.** El paso 04 del flujo es textual — *"el modelo no publica solo"* |
| `flow` · `flow-step` | 05.F | El argumento en cinco frases |

---

## 06 CRM — `src/screens/crm/`

Regiones `06.A` bandeja · `06.B` plantillas · `06.C` tarjeta · `06.D` flujo.

| `data-anim` | Región | Qué anima |
|---|---|---|
| `module-card` · `module-header` · `counter` | 06.C | La tarjeta y el contador de consultas |
| `thread-row` | 06.A · 06.C | Los hilos cayendo en la misma bandeja, con el chip de su canal |
| `thread-open` | 06.A | **El hilo que se abre** |
| `assign` | 06.A | "Sin responsable" → una persona del equipo (paso 02) |
| `template-pick` | 06.B | La plantilla que se elige en vez de escribir (paso 03) |
| `flow` · `flow-step` | 06.D | El argumento en cinco frases |

---

## 08 Página Web y Publicidad — `src/screens/web/`

Regiones `08.A`+`08.B` páginas · `08.C` canales · `08.D` embudo · `08.E` flujo.

| `data-anim` | Región | Qué anima |
|---|---|---|
| `module-card` · `module-header` · `counter` | — | La tarjeta y el contador de páginas |
| `module-row` | — | Las páginas publicándose |
| `page-row` | 08.A · 08.B | **La grilla de módulos armando el sitio** |
| `funnel-step` | 08.D | El embudo del buscador al pago, escalón por escalón |
| `channel-bar` | 08.C | De dónde vino cada sesión |
| `flow` · `flow-step` | 08.E | El argumento en cinco frases |

⚠️ El `.dc` le da a cada canal un color propio (azul, amarillo, verde, violeta,
magenta). **No se transpila así**: cinco de esos son acentos de otros productos
y meterlos en el beat de Web viola la regla de superficie (CLAUDE.md §2a). Va
el acento de Web y la comparación la hace el largo de la barra.

---

## 09 ERP y POS — `src/screens/erp/`

Regiones `09.A`+`09.B` caja · `09.C` saldos · `09.D` inventario · `09.E`+`09.F`
venta · `09.G` flujo.

| `data-anim` | Región | Qué anima |
|---|---|---|
| `module-card` · `module-header` · `counter` | 09.C · 09.D | **Las dos tarjetas**: saldos del período e inventario del bar |
| `module-row` | 09.C · 09.D | Saldos y artículos entrando |
| `pos-sale` | 09.E | El trago cargado a la habitación |
| `stock-drop` | 09.F | **La receta descontando sus insumos sola — el argumento del módulo** |
| `account-row` | 09.A · 09.B | Cada cobro cayendo en la cuenta que lo recaudó |
| `flow` · `flow-step` | 09.G | El argumento en cinco frases |

Es el único nodo con **dos acentos propios**: ERP `#6D4B4B` y POS `#C03676`.
Son dos rampas del `.fig` y dos regiones del `.dc` — un solo módulo contado
desde el mostrador y desde la contaduría. No rompe §2a: los dos son acentos de
*este* beat.

---

## Nota transversal · el flujo va último

Los seis `.dc` con región de flujo (`02.H`, `03.G`, `05.F`, `06.D`, `08.E`,
`09.G`) lo animan **al final de la escena**, nunca antes: primero se ve la
operación, después se lee el resumen. Al revés es un folleto.

Dos pasos llevan **el acento de otro producto**, y no es un error de
transcripción — lo definen los `.dc`. Es el argumento "all-in-one" dicho a
escala de una tarjeta: los módulos se hablan.

⚠️ `02.C MotorPublicEngine` está marcada como **sospechosa de ser v8**
(`docs/04-capturas.md`). No se transpiló.

El listado real de los ganchos de cualquiera se saca así:

```bash
grep -o 'data-anim="[^"]*"' "assets/claude-design/03 Channel Manager.dc.html" | sort | uniq -c
```
