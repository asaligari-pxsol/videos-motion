# Inventario de capturas

Lo llena Edición. Una fila por captura.

## Protocolo

**Calidad**
- Chrome, zoom 100%, ventana maximizada
- DevTools → `Cmd/Ctrl+Shift+P` → "Capture full size screenshot" (sale sin barra del navegador, en 2x si hay pantalla Retina)
- **PNG, nunca JPG.** El JPG mete artefactos en el texto de la UI y se ven al ampliar
- Sin cursor, sin notificaciones, sin extensiones a la vista

**Datos — crítico**
El video se proyecta en público. Cero nombres reales de huéspedes, cero mails, cero teléfonos, cero datos de clientes. Hotel demo con datos ficticios pero coherentes: nombres inventados, tarifas realistas, ocupación creíble.
Pantallas **llenas**, nunca vacías ni con skeletons cargando.

**Qué hace falta de cada producto**

1. Vista completa del módulo
2. Crops cerrados de los widgets distintivos — calendario de disponibilidad, grilla de tarifas, estado de canales, funnel del CRM. Estos son los que se convierten en las tarjetas del mosaico y del vórtice
3. Sidebar expandido **y** colapsado (para poder animar el colapso)
4. Un modal o panel abierto
5. Algún estado hover, si es visible

## Inventario

| Producto | Vista completa | Crops de widgets | Sidebar exp. | Sidebar col. | Modal | Estado |
|---|---|---|---|---|---|---|
| | | | | | | |

## Assets de Figma

| Asset | Origen | Formato | Estado |
|---|---|---|---|
| Logo Pxsol IA | manual de marca | SVG | pendiente |
| Iconos de producto | manual de marca | SVG | pendiente |
| Elementos del arcade | arcade | SVG | pendiente |

Los elementos decorativos deben salir en **SVG**, no PNG: los trazos se animan con `stroke-dasharray` y eso requiere el path vectorial.

---

## Atajo: ya existen capturas oficiales en la web

`pxsol.com` publica una captura por producto, ya con datos limpios y aprobadas por marketing:

| Producto | Archivo |
|---|---|
| PMS | `pxsol.com/producto/assets/home---pms.png` |
| Motor de Reservas | `pxsol.com/producto/assets/home---motor.png` |
| Channel Manager | `pxsol.com/producto/assets/home---channel.png` |
| Pxsol ADS | `pxsol.com/producto/assets/home---ads.png` |
| CRM | `pxsol.com/producto/assets/home---crm.png` |
| Página Web | `pxsol.com/producto/assets/home---web.png` |

**Sirven para arrancar hoy**, sin entrar al PMS y sin riesgo de exponer datos de clientes. Con estas seis se puede hacer el piloto completo y validar el pipeline.

**Limitación:** son estáticas y probablemente comprimidas para web, así que no alcanzan para los planos de perspectiva 3D en primer plano ni para animar estados (sidebar colapsando, filas expandiéndose, contadores). Para eso siguen haciendo falta capturas propias en alta.

Falta capturar aparte, porque no están en la home: **RMS** y **Agentes de IA**.

## Assets de marca ya disponibles en la web

| Asset | Ruta |
|---|---|
| Logo Pxsol oscuro | `pxsol.com/producto/assets/logo-px-sol-dark.svg` |
| Iconos de producto | `pms1.svg` · `motor1.svg` · `channel1.svg` · `ads1.svg` · `crm1.svg` · `web1.svg` |
| Iconos de features de IA | ~30 SVG azules y violetas en `/producto/assets/` |
| Logos de partners | `partners-booking.svg` · `expedia.png` · `airbnb.svg` · `despegar.svg` · `google.svg` · `trip-advisor.svg` · `partners-whatsapp.svg` |
| Logos de clientes | `amerian-1.svg` · `radison-hotel-logo.png` · `diplomatic-1.svg` · `city-center-1.svg` · y más |

Ojo: los iconos de producto de la home son PNG/SVG chicos. Para el video conviene la versión vectorial del manual de marca en Figma.
