# Fuentes de referencia del producto

## ayuda.pxsol.com — el hallazgo principal

Centro de ayuda oficial, **público**, montado en Mintlify. ~400 páginas, cada una con capturas reales del PMS, agrupadas por módulo. Índice completo para consumo automático en `https://ayuda.pxsol.com/llms.txt`.

**Reemplaza casi todo el esfuerzo de captura manual.** Las imágenes son oficiales, ya tienen datos limpios y están alojadas públicamente (HubSpot CDN). Solo hay que descargarlas.

### El namespace de las URLs es la taxonomía real del producto

`primeros_pasos` · `configuración_inicial` · `pms` · `motor` · `motordereservasv10` · `channel` · `crm` · `conversaciones` · `web` · `informes` · `operaciones` · `tarifas_y_disponibilidad` · `plano_de_mesa` · `agencias_b2b` · `marketplace` · `integraciones` · `analítica` · `administración` · `facturación` · `inbox` · `performance` · `conexiones` · `central_de_reservas` · `procesos` · `marca_blanca` · `arion`

### Páginas clave para el video

| Pantalla | Página |
|---|---|
| **Home del PMS** | `operaciones/nuevo_panel_de_bienvenida.md` |
| Plano de Ocupación | `pms/plano_de_ocupacion.md` · `pms/que_visualizar_dentro_del_plano_de_ocupacion.md` |
| Estado de Habitaciones | `pms/aplicacion_estado_de_habitaciones.md` |
| **Panel de Canales de Venta** | `channel/nuevo_panel_de_canales_de_venta.md` |
| Tarifas y Disponibilidad | `motor/cargar_y_modificar_tarifas_en_la_aplicacion_tarifas_y_disponibilidad__v8.md` |
| Motor de Reservas v10 | `motordereservasv10/como_personalizar_el_motor.md` |
| **Informes con Asistente de IA** | `informes/nueva_version_de_informes_con_asistente_de_ia.md` |
| Email Marketing Automation | `crm/como_visualizar_la_aplicacion_email_marketing_automation.md` |
| Conversaciones con IA | `conversaciones/como_responder_un_mensaje_de_conversaciones_con_ia.md` |
| Editor Web | `web/como_acceder_al_editor_web_desde_el_pms_de_pxsol.md` |
| Caja Diaria | `pms/como_visualizar_caja_diaria.md` |
| Plano de Mesa / KDS | `plano_de_mesa/guia_de_uso__aplicacion_plano_de_mesa.md` |

También hay OpenAPI público en `api-reference/openapi.json`.

---

## Composición del Home del PMS (Panel de Bienvenida)

Documentada al detalle. Es la pantalla ideal para el piloto porque tiene varios elementos animables independientes:

| Elemento | Detalle | Animación posible |
|---|---|---|
| **Omnibox** | Buscador superior del sistema | Tipeo + resultados desplegándose |
| **Nivel de usabilidad** | Indicador de aprovechamiento de apps contratadas + botón "Aumenta tu nivel" | Contador / arco que se llena |
| **Accesos directos** | Hasta 4 favoritos, se marcan con estrella desde el omnibox | Estrella que se activa, tarjeta que aparece |
| **Tareas pendientes** | Lista + "Ver tareas pendientes" + botón "Agregar" | Filas entrando en cascada, check |
| **Novedades del sistema** | Cards con botón "Leer más" | Scroll suave |
| **Avisos de sistema** | Mantenimiento, seguridad, alertas | — |

---

## Riesgos detectados

### 1. Conviven interfaces viejas y nuevas — ✅ RESUELTO (18 ago 2026)

> **Decisión: siempre la interfaz NUEVA, en todos los productos.** Deja de ser un riesgo abierto y pasa a ser una regla. Ante cualquier duda de versión, se captura la nueva.
>
> **Motor de Reservas → v10.**

La documentación mostraba versiones en paralelo:

- **Motor de Reservas v8 y v10.** v10 es opt-in ("¿Cómo activar la nueva interfaz del motor de reservas?"), así que muchos clientes siguen en v8 → **el video muestra v10**
- **Tarifas y Disponibilidad v8** → si existe una versión nueva, esa
- **Reservas "V1"** en varias guías del PMS → ídem
- Varios paneles marcados como "Nuevo" (Panel de Bienvenida, Panel de Canales de Venta, Informes con IA, Plano de Mesa) → esos ya son la nueva

**Consecuencia pendiente:** la región `02.C MotorPublicEngine` del export de Claude Design **no declara qué versión transcribió**. Su nota dice textual: *"La captura del sitio muestra la interfaz pública actual. Falta definir si el video muestra v8 o v10."*

Como v10 es **opt-in**, "la interfaz pública actual" de un sitio cualquiera es casi con seguridad **v8**. O sea que la 02.C hay que darla por sospechosa y **volver a capturarla de un motor con v10 activada** antes de animar el beat del Motor. Anotado en `docs/04-capturas.md`, "Lo que falta pedir".

### 2. RMS puede no tener pantalla propia

En toda la documentación, RMS aparece únicamente como **integración con terceros**:

- `integraciones/guia_de_integracion_rms_pricelabs.md`
- `integraciones/guia_de_integracion_rms_perform_ip.md`
- `integraciones/integracion_con_la_rm_tool_de_bens.md`

No hay ninguna guía de un RMS nativo de Pxsol. Puede ser que exista y no esté documentado todavía (está marcado NUEVO en la web), o puede ser que RMS *sea* la capa de integración.

**Esto afecta mi propuesta de poner RMS como tarjeta 7.** Si no hay UI propia, no se puede mostrar como pantalla de producto. Hay que confirmarlo antes de diseñar el mosaico.

### 3. RoomFares es marca hermana, no el nombre viejo de Pxsol

Queda resuelta la duda de la librería `BrandBook / Roomfares` de Figma. RoomFares es el producto B2B / lado agencias de Pxsol, con documentación propia (`agencias_b2b/como_dar_de_alta_el_acuerdo_con_roomfares.md`, `como_desconectar_tu_hotel_de_roomfares.md`).

O sea: **ese brandbook no es el manual de marca de Pxsol.** El manual de Pxsol sigue sin aparecer.

---

## Página Web es un site builder completo

El producto "Página Web" tiene su propio editor (FW4 / "Editor Web") con módulos nombrados: Hero Generic, Booking Search Widget, Rooms Pxsol, Reviews Pxsol, Gallery Pxsol, Availability Form, Pugs (Promociones), Distances, Newsletter, Header, Footer. Más templates con nombre propio: VALDA, NEAN, DESLAND, KION, ASTRA, KAI.

Material muy visual y buenísimo para el video: un editor con módulos que se ensamblan es una animación natural.
