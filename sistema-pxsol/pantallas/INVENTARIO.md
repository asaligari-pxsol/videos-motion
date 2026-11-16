# Inventario de pantallas

**Consultá este archivo ANTES de recrear cualquier pantalla de producto.** Si la pantalla está
acá, existe: se usa la real, no se maqueta una nueva.

Catalogado abriendo cada archivo, el **22 sep 2026**. Origen: export de Claude Design
`PMS Pxsol Hoteles.zip`.

**Actualizado el 8 oct 2026** con `PMS Pxsol Hoteles` (Downloads, 8/10): **sólo cambió el `11`**
(505 → 593 KB). Suma el **panel lateral de Pxsol IA**: botón «Pxsol IA» en la topbar (al lado de
Soporte) que despliega a la derecha un panel blanco con «Abrir historial», «Nuevo chat», saludo
«Hola, <nombre> · ¿Por dónde empezamos?», caja de mensaje con selector de agente, sugerencias
(¿Qué podés hacer?, Consultar reservas, Cambiar fechas, Crear tareas operativas, Redactar contenido
de hotel), tarjeta de video «El primer hotel agéntico de Argentina» y pestañas **Chat · Rutinas ·
Agentes**. Se abre sobre cualquier `screen` agregando `iaOpen: true` al `state` inicial (no viene
en el estado por defecto). Estado interno: `iaTab`, `iaMsgs`, `iaDraft`, `iaRut*`, `iaExpand`.
⚠️ El saludo dice **«<nombre>»**: para una pieza pública conviene revisar si va ese nombre.

**Actualizado por tercera vez el 23 sep 2026 (noche)** con `PMS Pxsol Hoteles (3)`: sólo cambió
el `11` (430 → 505 KB). Suma, **transcrito de los Jams del PMS real** que se pasó, lo que el
video del Plano había recreado: «Ver» desplegado (Ocultar, Sin asignar, Huéspedes, Ingresos,
Salidas, disponibilidad por categoría, Ocupación) · modal **Editar habitación** (pincel) ·
modal **Configuración** del plano (General · Datos · Detalles · **Días festivos**) · días de evento
pintados · **arrastrar reservas** (drag & drop) · filtros Categorías/Pisos/Limpieza con desplegable ·
panel lateral **Reserva #** · **ficha completa de la reserva** · evento **Web Check In** en el
historial · pantalla **Webcheckin** con su configuración · y la pantalla nueva
**`ajustesauto`** (Ajustes automáticos de reservas). El plano adopta la historia del video
(Sosa Martina en la 105, PINTURA en la 107, Arce Julieta, eventos 30 sept–1 oct).
⚠️ **Sigue sin existir la vista del huésped** del Web Check-in (no hay captura real).

**Actualizado otra vez el 23 sep 2026 (tarde)** con `PMS Pxsol Hoteles (2)`: sólo cambió el `11`
(390 → 430 KB), que suma **20 pantallas de módulo** más (ver «Pantallas nuevas del 23/09 tarde»).
El resto del export es idéntico al anterior, salvo `uploads/` (23 capturas fuente nuevas).

**Actualizado el 23 sep 2026** con el export nuevo `PMS Pxsol Hoteles (1).zip`, que se pasó como
*"la nueva con las pantallas actualizadas"*. Qué cambió, verificado por diff y por captura:
- **`01` a `10`: sólo el marcado de íconos** (`<i data-lucide>` → `<span data-icon>`). Mismas
  secciones, mismo contenido.
- **`11 Navegador PMS` casi se duplicó** (202 → 390 KB): dejó de ser sólo el shell y ahora es un
  **PMS navegable con 25 pantallas internas**, más drawers y modales. Detalle abajo.
- Entraron `uploads/` (las capturas y docs fuente con que se transcribió en Claude Design),
  `screenshots/` y `.thumbnail`. `_ds/`, `assets/` y `Standalone/` quedaron idénticos.

**Cómo abrir una:** son apps de React que cargan sus dependencias desde `unpkg`. Abiertas con
`file://` quedan en blanco. Hay que **servir la carpeta por HTTP** (`python -m http.server` desde
`/pantallas/`) o interceptar los pedidos al CDN.

---

## Las 12 pantallas

| Archivo | Módulo | Secciones | Canvas nativo |
|---|---|---|---|
| `00 Sistema.dc.html` | **Design system** — no es producto | 11 bloques, sin `data-screen-label` | variable |
| `01 PMS.dc.html` | PMS · Operaciones | `01.A` `01.B` `01.C` | 1920×1000 |
| `02 Motor de Reservas.dc.html` | Motor de Reservas | `02.A` → `02.H` (8) | 1920×1000 · 1600×818 · 1408×720 |
| `03 Channel Manager.dc.html` | Channel Manager | `03.A` → `03.G` (7) | 1920×1000 |
| `04 Agentes de IA.dc.html` | Agentes de IA | `04.A` → `04.E` (5) | sin canvas fijo |
| `05 RMS.dc.html` | RMS · Revenue | `05.chrome` `05.A` → `05.F` (7) | 1920×1000 |
| `06 CRM.dc.html` | CRM | `06.A` → `06.D` (4) | 1920×1000 |
| `07 Huesped Plus.dc.html` | Huésped+ | `07.A` → `07.D` (4) | 1920×1000 |
| `08 Pagina Web y Publicidad.dc.html` | Página Web + Ads | `08.A` → `08.E` (5) | 1920×1000 |
| `09 ERP y POS.dc.html` | ERP + Punto de Venta | `09.A` → `09.G` (7) | 1920×1000 |
| `10 GDS y B2B.dc.html` | GDS + B2B ⚠️ Diseño (30/09): no está en el PMS real, sin video | `10.A` → `10.F` (6) | 1600×704 · 1408×845 · 1408×620 |
| `11 Navegador PMS.dc.html` | **PMS navegable completo** | sin `data-screen-label`: 25 pantallas por estado `screen` | **1920×1080** |

> Los `1536×800` que aparecen en casi todos son el **contenedor de presentación** (el canvas de
> 1920×1000 al 80 %), no el canvas real. El nativo es el de la tabla.

---

## Detalle por pantalla

### `00 Sistema` — el design system, no una pantalla de producto
Tokens de color, acento por producto, tokens de tipografía, radios, sombras, `GlassCard`,
`AppSidebar`, `AppTopbar`, primitivas, `DataTable`, y un bloque **«Decisiones que tomé y hay que
confirmar»**.
**Se ve:** muestrarios de color con su hex, la escala tipográfica, y tarjetas de ejemplo.
⚠️ **Leer ese bloque de decisiones antes de usar el resto** — ahí están anotados dos conflictos
abiertos, recogidos en `/sistema/tokens.md`.
**Datos localizables:** ninguno.

### `01 PMS` — Operaciones
- `01.A` Pantalla completa · `01.B` Plano de Ocupación · `01.C` Tarjeta módulo
**Se ve:** el rail oscuro con los módulos, la grilla de habitaciones por día del plano de
ocupación, y las tarjetas de estado de reserva.
**Datos localizables:** nombres de huésped ficticios. Sin moneda.
⚠️ **Bug conocido:** la `01.B` tiene las dos columnas desfasadas 16 px, y un botón rojo mal
puesto. Se arregla en Claude Design y re-export, no en el consumidor.

### `02 Motor de Reservas`
- `02.A` Tarifas y Disponibilidad · `02.B` Gráficos del Panel · `02.C` **el motor embebido en el
  sitio del hotel** · `02.D` Tarjeta módulo · `02.E` Sidebar en sus estados · `02.F` Escenarios ·
  `02.G` Conversación — Agente de Reservas · `02.H` Flujo
**Se ve:** la grilla de tarifas por fecha, el buscador del motor embebido, y el hilo del agente
cotizando.
**Datos localizables:** **USD**. Tipos de habitación en español.

### `03 Channel Manager`
- `03.A` Canales de venta · `03.B` Modal de conexión · `03.C` Sincronizar masivamente ·
  `03.D` Tarjeta módulo · `03.E` Sidebar · `03.F` Mix por canal · `03.G` Flujo
**Se ve:** la lista de OTAs con su logo y estado de conexión, el modal de conectar un canal, y el
gráfico de mix por canal.
**Datos localizables:** las OTAs son **Booking, Expedia, Airbnb, Despegar, RoomCloud, RoomFares** —
mezcla global + LATAM. ⚠️ **Para Paraguay habría que revisar si el set aplica.**

### `04 Agentes de IA`
- `04.A` El equipo · `04.B` Conversación con acción · `04.C` Tarjeta módulo · `04.D` Workflow
  automático · `04.E` Métricas animables
**Se ve:** los 7 agentes con su chibi y el chip del módulo que opera, el hilo de conversación con
la acción ejecutada, y los pasos del workflow.
**Datos localizables:** nombres de huésped. Sin moneda.
⚠️ Son **6 puestos + Pxsol IA** que orquesta. `AgenteWizardModal` se rotula «04.B» pero **no es**
la 04.B: está transcrito de una captura, no del `.dc`.

### `05 RMS`
- `05.chrome` rail y topbar · `05.A` Diario · `05.B` Pace de revenue · `05.C` Tarifa hotel vs
  sugerida · `05.D` Grilla de decisión · `05.E` Tarjeta módulo · `05.F` Flujo
**Se ve:** los cuatro KPI (Ocupación, ADR, RevPAR, Revenue) en fila, las barras de pace contra
STLY con su tabla, y la grilla de decisión con el botón Aceptar por fila.
**Datos localizables:** **ARS y USD**, con selector de moneda en la topbar.

### `06 CRM`
- `06.A` Bandeja · `06.B` Plantillas · `06.C` Tarjeta módulo · `06.D` Flujo
**Se ve:** la bandeja unificada (correo, WhatsApp y OTA en una sola lista), los filtros
Abiertos/Cerrados/Enviados/Borradores, y el selector de plantillas.
**Datos localizables:** nombres y direcciones de contacto ficticios.

### `07 Huesped Plus`
- `07.A` Hotel Directory · `07.B` Tareas · `07.C` Tarjeta módulo · `07.D` Flujo
**Se ve:** el directorio del huésped con sus secciones (bienvenida, cartas del restó, guía
local), la lista de tareas con estado y asignado, y las actividades del día.
**Datos localizables:** ⚠️ **«Guía de Mendoza»** está hardcodeado. Para otro país hay que
cambiarlo.

### `08 Pagina Web y Publicidad`
- `08.A` Gestor de sitios · `08.B` Editor de blogs · `08.C` Panel de Analytics — Hotel Ads ·
  `08.D` Tarjetas módulo · `08.E` Flujo
**Se ve:** la tabla de sitios publicados con su slug, el editor de blog, y el panel de analytics
con canales de tráfico y países.
**Datos localizables:** ⚠️ **el más localizado de todos.** Moneda **ARS**; países
**Argentina (68 %), United States, Singapore, Brazil, Uruguay, China**; «Mendoza». Canales de
tráfico incluyen **«Organic Social»**, que es tráfico, **no** el módulo de Redes Sociales.

### `09 ERP y POS`
- `09.A` Caja Diaria · `09.B` Cuentas de Proveedores · `09.C` Facturación electrónica ·
  `09.D` Cuentas Recaudadoras · `09.E` POS Inventario · `09.F` Tarjetas módulo · `09.G` Flujo
**Se ve:** los movimientos de caja del día, las filas de proveedores con saldo en rojo, y las 12
cuentas recaudadoras con su medio de pago.
**Datos localizables:** ⚠️ **ARS y USD**, y **facturación electrónica es AFIP/ARCA argentina**.
Las 12 cuentas son Efectivo, Cheque, LINK, Transferencia, Mercado Pago, Visa (crédito y débito),
Master (crédito y débito), Amex y Cabal — **set argentino**. No hay PayPal ni Stripe.

### `10 GDS y B2B`
- `10.A` GDS conexiones · `10.B` El portal del operador · `10.C` Canales y Acuerdos de Venta ·
  `10.D` La pestaña Activos *(propuesta)* · `10.E` Tarjetas módulo · `10.F` Flujo
**Se ve:** las conexiones GDS con su estado, el portal del operador con cupo y ADR por canal, y
los acuerdos de venta con su política de cancelación.
**Datos localizables:** **USD**; Argentina, Brasil, Chile, Uruguay, Mendoza.
⚠️ La `10.D` está rotulada **«propuesta»** — no es producto existente.

### `11 Navegador PMS` — **el PMS navegable, y el más útil para video**
**No tiene `data-screen-label`.** Es una app a **1920×1080** con el **cromo oscuro** (header negro,
logo, buscador, barra EMPRESA · ESTABLECIMIENTO · PUNTO DE VENTA, Soporte, campana, avatar, rail
de módulos) y **25 pantallas internas** que se eligen con el estado `screen`. Arranca en `inicio`.

**Cómo abrir una pantalla puntual:** servir `/pantallas/` por HTTP y, **en una copia fuera del
repo**, cambiar `state = { nav: 'inicio', screen: 'inicio'` por el `screen` que se quiera. Así se
catalogó: Chrome headless a 1920×1080 sobre cada copia.

#### Pantallas vistas una por una (23 sep 2026)

| `screen` | Qué se ve |
|---|---|
| `plano` | **Plano de ocupación**: 30 días, fila de Hab. libres y Categorías libres, reservas por color (GRP, OTA, directas), bloqueos «BAÑOS» a lo ancho, filtros Categorías · Pisos · Limpieza · Ocupación, botón Hoy y rango de fechas |
| `reservas` | Listado de Reservas: Filtro IA, Instancias, Filtros guardados, «Sin revisar 1473», medio (Airbnb), estado, «Nueva reserva» |
| `estadohab` | **Estado de habitaciones**: pestañas Todas · Arribos de Hoy · Salidas de Hoy · In House · Housekeeping; estados Libre-Limpia, Libre-Sucia, Ocupada, Fuera de servicio, Por inspeccionar; total, pagado y saldo por habitación |
| `limpieza` | App del equipo de limpieza (oscura): filtros Urgentes · Sucias · Por inspeccionar · Check-out hoy; tabs Habitaciones · Tareas · Pedidos · Objetos |
| `cajadiaria` | **Caja Diaria**: saldos (USD, ARS, Cheque), Movimientos, Facturación con «Pago asociado» y reserva vinculada |
| `recaudadoras` | **Cuentas Recaudadoras**: las 12 (Cheque, Efectivo USD y ARS, LINK, Mercado Pago, Amex, Cabal, Master y Visa crédito/débito, Transferencia) con saldo y último movimiento |
| `facturacion` | **Facturación**: tabla de comprobantes (Factura A/B/T, estado «Cobrado»), «Nuevo Comprobante» |
| `posinv` | **Inventario**: producto, categoría, stock, mínimo, estado verde/amarillo/rojo, precio; «Nuevo producto» |
| `rrss` | **Redes Sociales**: tabs Inicio · Contenido · Calendario · Analítica · Marca · Cuentas; próximas publicaciones «Programada»/«Borrador»; cuentas Instagram y Facebook |
| `mylinks` | **MyLinks**: tabs Links · Diseño · Métricas; lista de links con clics y toggle; vista previa en celular; «Publicada» |
| otras | `inicio` · `tarifas` · `canales` · `acuerdos` · `rmsdiario` · `rmsgrilla` · `escenarios` · `bandeja` · `plantillas` · `agentes` · `directory` · `tareas` · `mantenimiento` · `sitios` · `analytics` — existen, **no se miraron todavía** |

#### Pantallas nuevas del 23/09 tarde — plantilla de módulo

Usan una **plantilla común** (título con contador, bajada, botones rojos, fila de KPIs de color,
pestañas, tarjetas o tabla, y a veces un **panel oscuro** con dos cifras grandes). Se abren igual
que las otras: `state.screen = '<clave>'`. Vistas una por una por captura:

| `screen` | Qué se ve |
|---|---|
| `posmenu` | **Carta / Menú**: 4 menús, 86 ítems, pestañas Restaurante · Room service · Bar · Desayuno, tabla con precio, estado y pedidos 30 d |
| `posmesas` | **Plano de mesas**: 24 mesas, 11 ocupadas, tarjetas por mesa con estado (Ocupada, Libre, Pide la cuenta, Reservada), mozo y consumo |
| `posqr` | **QRs**: 6 QRs dinámicos (guest app, Web Check-in, Carta del restaurante, Wi-Fi, Room service) con escaneos |
| `insumos` | **Inventario de insumos**: 12 insumos, 342 movimientos, 2 bajo mínimo, stock valorizado; tabla con alerta «Bajo mínimo» |
| `posdespacho` | **Puntos de despacho**: Cocina caliente, Barra, Pastelería, Parrilla con comandas y demora |
| `posroom` | **Room Service**: pedidos por estado (Nuevo, En cocina, En camino, Fuera de tiempo, Entregado) con habitación y total |
| `mozos` | **Mozos**: equipo en turno con mesas, comandas, ventas y propinas |
| `rmspuesta` | **RMS · Puesta en marcha**: checklist de 6 pasos para activar el RMS |
| `rmsagente` | **RMS · Agente IA**: sugerencias, aceptadas, corregidas, revenue incremental + checklist |
| `rmsreglas` | **RMS · Reglas**: reglas de ajuste de tarifa (ocupación, última hora, fin de semana, eventos) |
| `rmspresu` | **RMS · Presupuesto**: meta anual, acumulado, cumplimiento y proyección; tabla mensual |
| `rmscomp` | **RMS · Set competitivo**: 5 hoteles competidores con tarifa y diferencia |
| `rmsconfig` | **RMS · Configuración**: tarifa base, piso y techo por categoría |
| `rmsplanes` | **RMS · Planes**: Esencial · Profesional (el del hotel) · Enterprise |
| `mensajes` | **Mensajes**: avisos a huéspedes alojados, alcance, leídos y respuestas |
| `hptareas` | **Huésped+ · Tareas**: órdenes de trabajo por tipo, prioridad y estado |
| `llave` | **Llave digital**: 48 cerraduras, llaves activas, aperturas, batería baja |
| `adsdist` | **Hotel Ads · Distribución**: panel oscuro con costo de distribución HotelAds vs motor, reservas por canal |
| `adsinv` | **Hotel Ads · Inversión**: inversión, clics, reservas atribuidas, ROAS por campaña |
| `adsfact` | **Hotel Ads · Facturación**: total facturado y reservas del mes con comisión |

**Datos localizables:** ARS y USD; nombres de huésped ficticios. Sin datos personales reales a la
vista en estas 20.

#### Drawers y modales vistos

| Cómo se abre | Qué es |
|---|---|
| `planSel` + `planDrawer: 'bloqueo'` sobre `plano` | **Crear bloqueo**: fechas, ECI/LCO, noches, estado de la habitación, motivo |
| `planSel` + `planDrawer: 'reserva'` sobre `plano` | **Cargar reserva** desde una celda del plano; al confirmar la reserva aparece en la grilla |
| `impOpen: true` | **Importar reservas**: Google Sheet, plantilla XLS, subida CSV/XLS/XLSX, aviso de reservas de grupo |
| `fcOpen: true` sobre `facturacion` | **Nuevo Comprobante**: sucursal con CUIT, tipo, moneda, reserva asociada, vencimiento, estado → «Emitir comprobante» |
| `invOpen: true` | **Inventario Hotel** (flyout), con edición de producto, precio, stock y alícuota |

#### Lo que el 11 NO tiene

- **Web Check-In**: sólo el ítem del menú (`o9`, ícono `smartphone`). Sin pantalla.
- **Ajustes automáticos de reservas**: no aparece en ningún lado.
- **Registro de pagos** como pantalla propia: no hay. Lo más cercano es la columna «Pago asociado»
  de Caja y Facturación.
- **Conciliaciones**: el propio archivo dice *«Conciliaciones todavía no tiene pantalla»*. ⚠️ **Diseño (30/09): Conciliaciones no existe en el PMS real.** Es sólo una entrada del buscador del `.dc` (id `concil`): no se muestra ni se nombra en ningún video.

#### El CRM en el 11 — y los Jams del CRM real (29 sep 2026)

**En el `.dc`:** el menú CRM tiene 12 ítems pero **ninguno navega** — todos caen en el
placeholder genérico (no están en `builtScreens`). Sólo existen `bandeja` (Bandeja de Entrada) y
`plantillas` (Plantillas de chat), a las que se llega arrancando la app con otro `screen`. Un
export del 29/09 16:04 (`Downloads/PMS Pxsol Hoteles`) **no suma nada del CRM**: sólo 5 líneas
(`flex: none` en tarjetas de inicio y la fórmula de documentos/fechas de nacimiento ficticias).
No se incorporó.

**Jams que se pasó (29/09), grabados en el PMS real (cuenta «Hotel Internacional»):**

| Jam | Qué es | Qué se ve |
|---|---|---|
| [ee6e7a09](https://jam.dev/c/ee6e7a09-3bc1-48cd-98a2-56b44c4cbd18) | Video 1:07, **mudo**, 1488×720 (máximo del stream) | Recorrido por **Email Marketing** (ver abajo) |
| [0fc619e1](https://jam.dev/c/0fc619e1-4324-4b1f-9018-7aa8b8db8778) | Captura 1920×928 | Email Marketing → pantalla de bienvenida «Configurá tu email marketing» |

**Email Marketing** tiene pestañas **Email Marketing · Plantillas · Automatizaciones · Segmentos ·
Analytics · Configuración**, y botones Plantillas · Analytics · Costos arriba a la derecha. Bajada:
*«Creá, programá y analizá las campañas de email que enviás a tus huéspedes y contactos.
Centralizá la performance de entrega con datos en vivo de Corvus.»*
- **Inicio (onboarding):** «Configurá tu email marketing» — 1 Cuenta de envío lista ✓, 2 Agregá y
  verificá un dominio de envío (DKIM), «Configurar dominios».
- **Configuración:** sub-pestañas **Dominios** (tabla Dominio · Estado DKIM «Pendiente» · Verificado ·
  Verificar), **Supresiones** (vacío: «Sin supresiones», filtro por razón, «Agregar supresión») y
  **Reputación** (aviso «Hay problemas de entregabilidad», KPIs Enviados · Entregados · Rebotes ·
  Quejas en 0, Estado SES *enabled*, DKIM *pending*, tasas de rebote y queja a 14 días).
- **Plantillas:** Mis plantillas · **Galería** («20 diseños listos para usar»), Importar desde
  Meta, Crear plantilla; tabla Tipo · Nombre · Idioma · Uso · Estado · Última actualización · Canal,
  «Columnas (7)». Una sola fila de prueba («Check In ESP», sin contenido).
- **Automatizaciones:** Todas · Activas · Pausadas. **Campaña recurrente** (Pausada) es la única
  habilitada; **Follow-up a no-abridores, A/B de asunto con ganador automático, Horario óptimo
  por contacto y Cola por cupo de plan están marcadas «Próximamente»**. Drawer **Nueva
  automatización**: nombre, campaña a repetir, segmentos, frecuencia, día, zona horaria.
- **Segmentos:** Todos · Dinámicos · Estáticos · Archivados, KPIs por tipo, tarjeta de segmento con
  «Enviar campaña», Importar CSV, Nuevo segmento. Drawer **Crear nuevo segmento** en 3 pasos:
  nombre, descripción, modo **Dinámico/Estático**, ícono y color.
- **Analytics:** sólo se ve cargando (esqueleto).

El menú real del CRM suma **«Grupos y Eventos» (NUEVO)**, que el `.dc` no tiene.

⚠️ **Cuidados:** el avatar de la topbar es una **foto real de una persona**; los datos son de
prueba («demo», «rtyrtyrty», métricas en 0) y hay badges **«INT»** internos en los drawers. Nada de
eso puede pasar a una pieza. Las funciones «Próximamente» **no se prometen**.

**Sigue sin material:** Base de Conocimientos, Widget web (sólo su entrada en Canales), Firmas,
Consultas, Registro de Consultas, Contactos y Grupos y Eventos. ~~Conversaciones/WhatsApp~~ y
~~Cuentas de correo~~ → ver abajo (29/10).

#### App Conversaciones real — Jam del 29 oct 2026

**Cómo se entra:** PMS → menú **«Conversaciones»** → abre la app en una **pestaña nueva**
(`chat.pxsol.io`, v2.76.7, modo oscuro). Rail: **Clientes · Hotel · Email · Ajustes**.

| Jam | Qué es |
|---|---|
| [2ad6bfae](https://jam.dev/c/2ad6bfae-98f1-4f55-98b1-ae7f036c1c5b) | Video 1:41, **mudo**, grabado en la cuenta «Hotel Internacional». Stream máximo 2232×1080 |

**Cuadros guardados** en `screenshots/crm-conversaciones-2026-10-29/` (2232×1080, JPG del stream):

| Archivo | Qué se ve |
|---|---|
| `01-bandeja-etiquetas` | Bandeja de Clientes: lista de chats de WhatsApp con responsable (pill con inicial) y etiquetas (GRUPOS, AGENCIA, CORPORATIVO, BRASIL, PROMO FINDE, FORZE); vacío con el astronauta «Selecciona una conversación para comenzar a chatear» |
| `02-bandeja-agentes-y-canales` | Panel izquierdo con **Agentes** (incluye «Pxsol IA») y **Canales**: Whatsapp ✓, Instagram 🔒, Facebook 🔒, Widget ✓, Guest App ✓ |
| `03-chat-cotizar-desde-la-conversacion` | Chat abierto (Estado «Expirado», Responsable) con la propuesta de fechas, barra **«Cotizar desde la conversación · La IA va a precargar el formulario con los datos del chat»** y aviso «Fragmento expirado» + «Seleccionar plantilla» |
| `04-email-casillas` | Email: Casillas de correo, Recibidos · Sin asignar · Abiertos · Cerrados · Borradores · Enviados · Spam · Papelera, pill «Sin responsable», vacío con ilustración @ |
| `05-automatizaciones-nueva-bot` | Ajustes → Automatizaciones: switches de asignación, aviso de orden (arrastrar tarjetas), autorespuestas Pxsol IA (Guest App), drawer **Nueva automatización de bot** (canal, desencadenador, primer/cualquier mensaje, bot) |
| `06-automatizaciones-derivacion-a-humano` | Drawer **Nueva derivación a humano**: Derivar a un agente / No derivar, Agentes |
| `07-ajustes-cotizador` | **Ajustes del cotizador**: aprobación Automática / **Manual (Sugerido)**, vigencia 7 días, Conexión PMS (endpoint, token, IDs) |
| `08-gastos-resumen-saldo` | **Gastos y Consumos · Resumen**: Saldo disponible USD 27,01, «Cargar más saldo», Cargado · Cuenta corriente 15 % · Acreditado en Meta · Consumido; «Al ritmo de este mes te alcanza para unos 690 mensajes excedentes más» |
| `09-gastos-mensajes-incluidos-y-desglose` | **Mensajes incluidos: 1.000 por número, por mes** (barra 56/1.000 y 1.000/1.000 en rojo) + Desglose de consumo (conversacionales, plantillas de primer contacto y de marketing) |
| `10-gastos-historial-cargas` | Historial: cargas de saldo con Cargado / 15 % / Acreditado y pill «SIN FACTURAR» |
| `11-gastos-configuracion-cuenta-corriente` | Configuración: «Cómo pagás tus mensajes excedentes» → **Cuenta corriente Pxsol ACTIVA** (o «Cambiar a mi tarjeta en Meta»), Saldo prepago, «No hay límite mensual: el techo es el saldo que tengas cargado», «Pagar con mi tarjeta» |
| `12-gastos-modal-carga-saldo` | Modal **Cargá saldo en tu cuenta corriente**: USD 50 / 100 / 200, monto, −15 %, «Se acredita en tu saldo de Meta» USD 85, «Confirmar carga» |
| `13-conexiones-interno` | Conexiones de Canales: formulario **interno** («Sólo PXSOL»: Phone Number, Channel ID, Business Account ID…) |
| `14-ui-badges-estado-canal` | Página **Ui** de QA: badges CONECTADO · DESCONECTADO · PENDIENTE DE CONEXIÓN · PENDIENTE DE DESCONEXIÓN |

**Lo que cambia respecto de lo que suponíamos:** en WhatsApp **no hay un «tope de gasto» con
switch**. El modelo real es **1.000 mensajes incluidos por número por mes + saldo prepago** (por
cuenta corriente Pxsol con 15 % o con la tarjeta propia en Meta); *«el techo es el saldo que
tengas cargado»*. Las tarjetas provisorias de WhatsApp de la PPT del webinar CRM (switch de tope,
«Ampliar tope») no coinciden con esto. Tampoco se vio el flujo de conexión QR → Meta del lado
del hotel: la pantalla de Conexiones es interna.

⚠️ **Cuidados para piezas:**
- **La barra de grabación de Jam** (centro abajo) tapa parte de cada cuadro: recortar o tapar.
- **Nombres reales** de huéspedes y del equipo (chats, responsables, agentes, «nombre real de la usuaria»,
  «MALEN SORIA» en el historial), mails reales en la bandeja de Email y emojis/asteriscos en
  nombres: no pueden quedar legibles.
- El modal de carga muestra el placeholder **«{rate}»** sin reemplazar (bug): no mostrar ese texto.
- `07` expone endpoint, token e IDs internos; `13` y `14` son pantallas internas/QA: **no van en
  piezas públicas**.
- Los montos (USD 27,01, 690 mensajes, 15 %) son de la cuenta de prueba: el 15 % y los 1.000
  mensajes son condiciones del producto, los saldos no.

**Datos localizables:** USD, «Hotel Internacional» (Mendoza), «Hotel Internacional BR».

#### ⚠️ Cuidados para piezas públicas

- **Datos personales reales:** la pantalla `limpieza` muestra **«nombre real de la usuaria»** como usuaria
  logueada. No puede quedar legible en una pieza.
- **Nombre de prueba:** en `plano` la hab. 101 tiene una reserva a nombre de **«Test Demo Pxsol»**.
- **Facturación es argentina:** CUIT, Factura A/B/T, ARCA/AFIP. No hay SIIGO, TRA ni SII.
- **El logo viene por URL remota**
  (`nexus.getpxsol.com/api/marketing-asset/logotipo-px-blanco-rojo-2.svg`) y Lucide por
  `unpkg@latest`. Para render offline: `/marca/logos/pxsol-logo-white.svg` y `lucide-react` fijo.

**Datos localizables:** ARS/USD, Argentina, Mendoza, «Hotel Internacional», CUIT 30-71234567-8.

---

## Lo que NO está

Verificado por barrido sobre los doce y por captura del `11`, no inferido:

| Falta | Detalle |
|---|---|
| **Web Check-In** | sólo la entrada del menú en `11` |
| **Ajustes automáticos de reservas** | no aparece |
| **Registro de pagos** (pantalla propia) | sólo la columna «Pago asociado» |
| **Facturación de otros países** (SIIGO, TRA, SII) | sólo la argentina. **Los logos ya están** (`/marca/logos-terceros/listos/fiscal/`) desde el 28/09; la pantalla sigue faltando |
| ~~Interior de Redes Sociales y MyLinks~~ | ✅ **resuelto el 23/09**: `rrss` y `mylinks` del `11` |
| **Web Custom / Website Editor** | `sitios` del `11` sin mirar todavía; la `08.A` es el gestor de sitios |

---

## Maquetas — no son `.dc` · `/pantallas/maquetas/`

| Archivo | Qué es |
|---|---|
| `CM · Canales de venta · Racimo · 1920×1000.png` | Maqueta de Diseño (22/09) de **Canales de venta** con el shell nuevo (rail con «Racimo IA») y **8 OTAs con logo real**: Booking, Expedia, Airbnb, Despegar, Agoda, Tripadvisor, Hotelbeds, HyperGuest. Tabla OTA · Property ID · Conexión · Estado |

⚠️ **Es una imagen, no una pantalla transcripta.** Sirve de referencia de cómo se ven los logos
dentro del producto. Para animarla como pantalla hay que transcribirla en Claude Design y
exportar un `.dc`. En FITPAR no se usó: los logos entraron por las tarjetas de
`/marca/logos-terceros/tarjetas-ota/`.

---

## Cómo agregar una pantalla

1. Poner el `.html` en `/pantallas/` **sin editarlo**.
2. Copiar sus dependencias si trae (`assets/`, `_ds/`, `support.js`).
3. **Abrirlo y mirarlo** — no inferir por el nombre.
4. Agregar su fila a la tabla de arriba y su bloque de detalle con: módulo, 2-3 elementos
   concretos que se ven, canvas nativo y **datos localizables**.
5. Si no se puede interpretar, entra como **«sin catalogar»**. No se adivina.

**Sin catalogar a hoy:** ninguna.
