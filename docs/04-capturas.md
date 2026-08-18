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

## Inventario real — 18 ago 2026

### Lo que tenemos

| Archivo | Pantalla | Producto | Uso |
|---|---|---|---|
| `assets/capturas/agentes-ia-inicio.png` | Pxsol IA · Inicio | Agentes de IA | Chips de sugerencia, nav del módulo |
| `assets/capturas/agentes-ia-crear-agente.png` | Agentes + modal "Editar agente" | Agentes de IA | **La pieza clave del beat de cierre** |
| `assets/capturas/agentes-ia-rutinas.png` | Rutinas | Agentes de IA | Rutina activa, remate del beat |

Más las 11 páginas del export de Claude Design en `assets/claude-design/`, que son transcripciones de capturas anteriores.

### ⚠️ Las tres capturas traen DATOS REALES

Son de una cuenta real, no de la demo. **Antes de que entren al video hay que reemplazar** (regla dura #3 de `CLAUDE.md` — el video se proyecta en público):

| Dato real en la captura | Qué va en su lugar |
|---|---|
| **"Hotel Internacional"** — en empresa, establecimiento, punto de venta, nombre del agente, chips de canal y del widget | Hotel Demo Pxsol |
| **Foto de avatar** de una persona real, arriba a la derecha | Avatar genérico o iniciales |
| **"Hola, <nombre>"** en la pantalla de Inicio | Un nombre de demo |
| Badges: CRM 52 · Reservas 3 · notificaciones 302 | Se pueden conservar: son cifras, no identifican a nadie |

El **layout** de las capturas se transcribe tal cual. Lo único que cambia son los datos, que es exactamente lo que ya se hizo con el PMS.

### El sidebar real — referencia para TODOS los productos

Verificado en las tres capturas. Es el mismo en las tres, así que sirve de referencia transversal:

```
CRM (52) · Reservas (3) · Operaciones · Marketing · Administra… ·
Servicios · RMS · Huesped+ · Pxsol IA · Hotel Ads
```

⚠️ **No coincide con lo que está transpilado hoy** en `src/screens/pms/data.ts`, que salió del `.dc`:

| | Transpilado hoy (del `.dc`) | Real (captura) |
|---|---|---|
| Badge de CRM | `569` | **52** |
| Badge de Reservas | `17602` | **3** |
| Badge de notificaciones | `521` | **302** |
| RMS · Huesped+ · Pxsol IA | con candado | **sin candado** (la cuenta los tiene activos) |

Hay que alinear `pmsNav` con la captura real. Los candados son lo más importante: hoy el video mostraría Pxsol IA bloqueado justo en el beat que lo vende.

### Lo que falta pedir

| Producto | Qué falta | Por qué importa |
|---|---|---|
| **Motor de Reservas** 🔴 | Captura de la **v10** del motor público | Ver abajo: la 02.C es **sospechosa de ser v8** |
| ERP y POS | La comanda abierta con productos, mesa y total | El `.dc` la llama *"la pieza más animable del POS"* |
| CRM | La ficha de un contacto | Pieza 06.E |
| Motor de Reservas | Módulo Conversaciones con un hilo de IA | La 02.G no tiene captura |
| Motor de Reservas | Promociones y Vouchers | Hoy los vouchers son bloques de color |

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


---

## 🔴 `02.C MotorPublicEngine` — sospechosa de ser v8

**Se usa igual** (18 ago 2026). Si más adelante hay una captura de v10, se reemplaza; mientras tanto no bloquea nada.

La nota del propio `.dc` dice: *"La captura del sitio muestra la interfaz
pública actual. Falta definir si el video muestra v8 o v10."*

Como **v10 es opt-in**, "la interfaz pública actual" de un sitio cualquiera es
casi con certeza **v8**. Y la decisión del 18 ago 2026 es **siempre la interfaz
nueva** (`docs/06-fuentes.md`).

Las otras siete regiones de la página 02 (`02.A` grilla de tarifas, `02.B`
gráficas del panel, `02.D` tarjeta módulo, `02.E` estados del sidebar, `02.F`
escenarios, `02.G` chat, `02.H` flujo) son del **back-office**, no del motor
público, así que no las afecta el número de versión.

---

## Avatares del set de IA

`public/avatares-ia/` — diseñados por Diseño, 18 ago 2026. **Cierran la
desviación que había en la grilla de peinados**: ya no se dibuja nada a ojo.

Vienen **por capas**, no como avatares completos:

| Archivo | Qué es |
|---|---|
| `CHIBI_base-piel.png` | Base de piel |
| `CHIBI_remera.png` | Remera |
| `CHIBI_pelo-01..08.png` | 8 piezas de pelo, se superponen |

**La grilla de la captura tiene 9 casillas y hay 8 piezas de pelo.** La primera
casilla es **sin pelo** (solo base + remera) — se ve así en la captura y es lo
que está implementado.

**Optimizados antes de entrar al repo:** venían en 1360×1680 y se muestran a
96 px en la grilla y 132 px en el avatar grande — 14× más grandes de lo
necesario, y el render los procesa en cada frame donde aparecen. Reescalados a
**340×420** con lanczos: **3,4 MB → 426 KB (−88 %)**, RGBA conservado.

**El pelo de los PNG es azul**, y la captura muestra el swatch negro
seleccionado. Se resolvió eligiendo el **swatch azul por defecto**: la interfaz
queda coherente sin filtros CSS ni pedir el set en seis colores. A 96 px en
movimiento nadie compara el swatch con el pelo.
