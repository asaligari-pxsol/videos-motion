# Pantallas reales del PMS de Racimo (anonimizadas)

Capturas del PMS de Racimo (pms.racimo.tech y apps.racimo.tech), tomadas el **04/11/2026** con la cuenta de Diseño. Son **la referencia de cómo se ve el sistema de verdad** para videos, órbitas y piezas de Racimo.

## Regla: nunca datos reales de clientes

Todas las capturas pasaron por `herramientas/captura-pms-anonimizada/anon.js` **antes** de sacarse:

- **Hotel:** el de la cuenta se llama **Hotel Los Álamos** y está en **Valle Escondido**. Los dos nombres son inventados.
- **Personas:** huéspedes, mails, teléfonos y documentos son inventados.
- **Importes y números de reserva:** están mezclados.
- **Competidores:** los hoteles del set competitivo llevan nombres ficticios (Hotel Los Sauces, Posada Clara, etc.).
- **Marcas que no van:** no aparecen Pxsol, Channex, Tripadvisor, Mendoza ni direcciones reales.
- **Motor y web del hotel:** las fotos y el logo se reemplazaron por los de un hotel inventado.

⚠️ Las pantallas que el hotel tiene vacías se completaron con datos **de ejemplo** con `herramientas/captura-pms-anonimizada/datos-de-ejemplo.js`, que sólo cambia lo que se ve en el navegador y nunca escribe en el sistema.

Si se capturan pantallas nuevas, **siempre** hay que pasarlas por el anonimizador y revisarlas con zoom antes de usarlas o subirlas. Nunca se sube el HTML de una captura, porque puede traer datos ocultos.

## Formato

- **`<nombre>.webp`:** escritorio, 1920×1000 a 2x (3840×2000), con calidad 92.
- **`<nombre>-cel.webp`:** celular, 390 px a 3x (1170 de ancho), con el largo de la página.

## Inventario

| Archivo | Módulo | Qué se ve |
|---|---|---|
| `pms-inicio` (+ cel) | Panel principal | «¡Hola!», arribos y salidas del día, reservas de hoy, aplicaciones más usadas, tareas |
| `pms-plano` | Plano de ocupación | Grilla de habitaciones por día con reservas por color, habitaciones libres, «Nueva reserva» |
| `pms-caja` (+ cel) | Caja diaria | Saldos (efectivo, dólares, cheque), movimientos y facturación del día |
| `pms-reservas` | Todas las reservas | Listado con canal (Booking, Expedia, Despegar…), estado, fechas y total |
| `pms-estado` | Estado de habitaciones | Ocupada/libre, limpia/sucia, huéspedes y saldos por habitación |
| `pms-facturas` | Comprobantes de venta | Informe de facturas con CAE, tipo y punto de venta |
| `ch-canales` | Canales de venta | Rendimiento (revenue, ADR, distribución por OTA) y lista de canales con su conexión |
| `ch-tarifas` | Tarifas y disponibilidad | Calendario de tarifas por categoría y plan, con aperturas y cierres |
| `mo-motor` (+ cel) | Motor de reservas (lo que ve el huésped) | Logo, galería, buscador de fechas, promociones y mejor tarifa garantizada |
| `mo-editor` | Editor del motor (Engine Builder) | Vista previa del motor con su panel de diseño y textos |
| `mo-promos` | Promociones, vouchers y anuncios | Listado de promociones activas con su regla y vigencia |
| `web-sitio` (+ cel) | Sitio web del hotel | Portada con buscador integrado y versión celular |
| `web-mylinks` | MyLinks | Editor de links con la vista previa en celular |
| `rms-diario` | RMS · Diario | KPIs (ocupación, ADR, RevPAR, revenue) y oportunidades con tarifa sugerida |
| `rms-compset` | RMS · Set competitivo | Comparación tarifaria día por día contra la competencia |
| `rms-agente` | RMS · Agente IA | Modo, aciertos, sugerencias emitidas y correcciones del agente |
| `crm-bandeja` | Bandeja de entrada | Mails del hotel con estado (sin responder, etc.) |
| `crm-mailing` | Email marketing | Campañas, cupo y costo del mes |
| `crm-conversa` | Bandeja con una conversación abierta | Conversación de WhatsApp **de ejemplo** (inventada, cargada sólo para la captura): consulta, respuesta con link al motor, reserva confirmada y sugerencia de Racimo IA |
| `crm-chat` | Conversaciones | ⚠️ Salió vacía: falta iniciar sesión en chat.racimo.tech |
| `pos-mesas` | POS · Plano de mesa | Vacío: el hotel no tiene salones cargados |
| `pos-menus` (+ cel) | POS · Carta / menú | Pantalla de bienvenida «Tu primer menú» |
| `pos-room` | POS · Room service | Tablero con pedidos **de ejemplo** (inventados): nuevos, en cocina y en camino |
| `pos-inventario` | POS · Inventario | Insumos con stock y categoría |
| `hu-llaves` | Huésped+ · Llave digital | Habitaciones con huésped in house, fechas y reserva |
| `hu-mensajes` | Huésped+ · Mensajes | Canal de conversaciones y avisos a huéspedes alojados |
| `hu-checkin` | Web check-in | ⚠️ Redirige al panel principal |
| `ia-inicio` | Racimo IA | «¿Por dónde empezamos?», el chat con el asistente |
| `ia-agentes` | Racimo IA · Agentes | Tarjeta del agente del hotel con sus habilidades |
| `ia-rutinas` | Racimo IA · Rutinas | Tareas programadas de los agentes |
| `ads-ads` | Hotel Ads | Impresiones, clics, conversiones y embudo |
| `ads-inversion` | Hotel Ads · Inversión | Costo de distribución y reservas por canal |

## Dónde se usan

- **racimo-web** (github.com/<usuario>/racimo-web), en `video/comun/real/`: los 10 videos de producto, con motor en `tools/video/rc-real.jsx` y guiones en `tools/video/real-videos.jsx`.
- **Órbitas del hero:** los recortes de estas pantallas están en `assets/orbita/`.
