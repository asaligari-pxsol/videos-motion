# Productos — lista cerrada

Fuente: www.pxsol.com (catálogo público, agosto 2026).

## El catálogo completo son ~17 productos

Agrupados como los agrupa la web:

| Categoría | Productos |
|---|---|
| Core | PMS · Motor de Reservas · CRM · **RMS** *(nuevo)* |
| IA | **Agentes de IA** *(nuevo)* · Asistente Virtual 24/7 · Chatbot con IA |
| Marketing digital | Página Web · Publicidad (Pxsol ADS) · Gestor de Reputación Online |
| Distribución | Channel Manager · Pxsol B2B · GDS |
| Experiencia huésped | **Huésped+** *(nuevo)* · App Conversaciones |
| Operaciones | ERP Control de Costos · POS Punto de Venta |

Diecisiete es demasiado para 55 segundos. Hay que curar.

## Los 6 canónicos

La home ya los curó: el hero rota exactamente estos seis, y la sección "Nuestras soluciones" los desarrolla con captura y bullets. Es la jerarquía oficial de marketing.

| # | Producto | Promesa (copy de la web) | Widget distintivo para la tarjeta |
|---|---|---|---|
| 1 | **PMS** | Gestiona la administración de tu hotel | Plano de ocupación |
| 2 | **Motor de Reservas** | Consigue más reservas directas | Selector de fechas + tarifas |
| 3 | **Channel Manager** | Sincroniza tarifas y disponibilidad en más de 200 canales | Grilla de canales sincronizados |
| 4 | **Pxsol ADS** | Publicidad online para tu hotel | Métricas de campaña |
| 5 | **CRM Hotelero** | Gestiona tus consultas automáticamente | Funnel / bandeja de consultas |
| 6 | **Página Web** | Tu página enfocada en enamorar al usuario | Preview del sitio |

## Propuesta: 6 + 2

Agregar dos como capa diferencial, porque el brief pide que se lea "ecosistema de **Pxsol IA**" y ninguno de los seis comunica IA:

| # | Producto | Por qué |
|---|---|---|
| 7 | **RMS** | Marcado NUEVO en la web. Tarifas sugeridas por IA — es el argumento de revenue |
| 8 | **Agentes de IA** | Marcado NUEVO. Es la bandera de "Pxsol IA" del brief |

**Ocho tarjetas es un número cómodo:** el mosaico cierra en grilla 2×4, y el vórtice radial reparte en 8 posiciones a 45° exactos. Con 6 el vórtice queda ralo; con 17 es ilegible en vertical.

## Orden narrativo propuesto

PMS (el más reconocible) → Motor → Channel Manager → Página Web → ADS → CRM → RMS → Agentes de IA (cierre en lo diferencial).

## Assets de IA disponibles

La web lista ~30 features de IA con iconos ya hechos (azul y violeta): Tarifas Sugeridas por IA, Agente de Reservas, Agente de Revenue, Respuestas Sugeridas, Lectura de Facturas, Resumen de Reseñas, Posicionamiento en ChatGPT, Alertas de Ocupación, Creador de Sitios con IA. Sirven de material para el acto de IA.

## Prueba social disponible

+1800 alojamientos. Clientes con logo público: Amérian, Radisson, Diplomatic, City Center, Casino Magic, Andesmar, Del Bono, Quinto Centenario.
Partners con logo público: Booking.com, Expedia, Airbnb, Despegar, Google, Tripadvisor, WhatsApp, Facebook Messenger. +195 integraciones.

**Esto resuelve la duda del beat 2:** los logos de OTAs ya se usan públicamente en la home de Pxsol, así que están validados como assets de marketing. No hace falta consulta legal aparte.

---

# Decisión final: 8 paraguas + chips (18 ago 2026)

**Nada del catálogo se elimina.** Los productos que no tienen beat propio entran como **chips** dentro de la tarjeta del producto paraguas que los contiene.

Esto resuelve la tensión de fondo del documento — 17 productos no entran en el video, pero recortar a 8 dejaba afuera cosas que se venden — sin tener que elegir.

## Los 8 paraguas y sus chips

Orden narrativo de Edición (`docs/03-beats.md` §2), **intacto**: sacando GDS (#5) y Huésped+ (#8) de la lista de 10, porque pasan a ser chips, quedan exactamente estos ocho en el mismo orden.

| # | Paraguas | Chips | Acento |
|---|---|---|---|
| 1 | **PMS** | — | `--prod-pms` |
| 2 | **Motor de Reservas** | — | `--prod-motor` |
| 3 | **Página Web** | Publicidad/ADS · Marketing | `--prod-web` |
| 4 | **Channel Manager** | GDS · B2B | `--prod-channel` |
| 5 | **RMS** | — | `--prod-rms` |
| 6 | **CRM Hotelero** | Huésped+ | `--prod-crm` |
| 7 | **ERP** | POS · Costos · Facturador | `--prod-erp` |
| 8 | **Agentes de IA** | Asistente 24/7 · Chatbot | `--prod-agentes` |

## Regla de color de los chips

**Los chips van en el acento del paraguas, sin color propio.** Un chip de GDS dentro de Channel Manager se pinta con la rampa de Channel, no con el violeta de GDS.

Motivo: si cada chip trae su color, la tarjeta pasa de tener un acento a tener cuatro, y se rompe la regla de superficie de `CLAUDE.md` §2a — el acento de producto es **uno** por beat. Además el chip es un sub-producto: visualmente tiene que leerse como parte del paraguas, no como un competidor.

Implementación: `ProductBeat` recibe un array `chips: string[]` y los pinta con `ramp.light` de fondo y `ramp.dark` de texto.

## Qué gana el video con esto

- **No se cae nada** del catálogo que el equipo comercial vende
- Los tres productos que `docs/03-beats.md` marcaba con ⚠️ (GDS `#3D6FD9`, Huésped+ `#E0498F`, ERP/POS `#4C7EA6`) por no tener color oficial de marca **dejan de necesitarlo**: dos son chips y heredan el acento del paraguas
- La tarjeta muestra que un producto de Pxsol contiene varios — que es el argumento "all-in-one" a escala de tarjeta, no solo a escala de mapa
