# Guion · CRM (producto del mes, octubre 2026)

Pedido del 29/09/2026: un video del **CRM entero**, misma serie que los 5 del PMS
(16:9 y 1:1 con composición propia, mudo, subtítulo = locución). **Render en 4K
desde el primer tramo** (`ESCALA=2`). Los datos vacíos se completan con **datos ficticios que
tengan sentido**, autorizado el 29/09.

Composiciones `CRM-16x9` y `CRM-1x1`. ⚠️ `render.sh` pone el prefijo `PXSOL PMS` a todo: para
el CRM, sumar un caso en `salida()` → `out/4K/PXSOL CRM-16x9-4K.mp4` / `-1x1-4K.mp4` (+ `.srt`).

## De dónde sale cada pantalla

| Marca | Qué quiere decir |
|---|---|
| **REAL** | Pantalla del `11 Navegador PMS.dc.html`, capturada a 2x con `cap.mjs`. Se abre con el parche `screen=<clave>`. |
| **REAL + estado** | La pantalla real con un estado recreado encima (op `detalle`): el `.dc` no responde a clics en el CRM. |
| **JAM → recreada** | Transcrita del Jam `ee6e7a09` dentro del cromo real del `11`, con datos ficticios. **Se declara al entregar.** |
| **SIN MATERIAL** | No hay Jam, ni captura, ni `.dc`. **No se inventa la interfaz**: la escena entra sólo si llega el Jam. |

⚠️ Del Jam **no se usa la imagen**: el avatar de la topbar es una foto real, hay badges «INT»
internos y la cuenta tiene datos de prueba. Se transcribe la estructura y se usa el cromo del `11`.
⚠️ **No se promete nada «Próximamente»** (Follow-up a no-abridores, A/B de asunto, Horario óptimo,
Cola por cupo): se encuadra para que no aparezcan y la locución no los nombra.
⚠️ No se nombra a **Corvus** ni a **SES** en la locución (son proveedores internos).

## Datos ficticios (fijos, para que todo cierre entre pantallas)

Hotel: **Hotel Internacional** (el del `11`). Fecha del video: **lunes 21/09/2026** (la del `11`).
Dominio de envío: **`hoteldemo.com.ar`**, remitente `novedades@hoteldemo.com.ar` (el `06` ya usa
`hoteldemo.com.ar`). Nada de `hinternacional.com.ar` del Jam.

**Segmentos** (4 activos: 3 dinámicos, 1 estático)
| Segmento | Descripción | Modo | Ícono · color | Contactos |
|---|---|---|---|---|
| Huéspedes frecuentes | Más de 3 estadías | Dinámico | corona · amarillo | 312 |
| Reservas directas 2026 | Reservaron por la web del hotel | Dinámico | estrella · rojo | 1.184 |
| Familias con niños | Reservas con menores | Dinámico | corazón · naranja | 427 |
| Congreso de Turismo | Lista del evento, cargada por CSV | Estático | valija · gris | 96 |

**Plantillas de email** (Tipo Email · Español · Estado activo · Canal `novedades@hoteldemo.com.ar`)
Bienvenida antes del arribo · Recordatorio de Web Check-in · Gracias por tu estadía · Novedades
de temporada · Escapada de fin de semana · Feliz cumpleaños. Fechas entre 07/09 y 18/09/2026.

**Reputación** (ventana 07/09/2026 – 21/09/2026)
Enviados **4.820** · Entregados **4.771** · Rebotes **38** · Quejas **2** · Tasa de rebote 14 d
**0,8 %** · Tasa de queja 14 d **0,04 %** · DKIM **Verificado**. Sin el aviso «Hay problemas de
entregabilidad» (en el Jam aparece porque el DKIM está pendiente).

**Automatización:** «Newsletter mensual» · campaña «Novedades de temporada» · segmento Reservas
directas 2026 · Cada mes · primer martes · America/Buenos_Aires.

**Bandeja:** los 5 hilos del `11` (Camila Ferreyra, Tomás Bidegain, Booking.com, Renata Ovalle,
Ignacio Peralta). Respuesta a Camila con la plantilla **RESERVA DATOS**, texto a transcribir de
la plantilla (no hay cuerpo en el `.dc`: se escribe uno corto y neutro, «Hola Camila, gracias por
escribirnos…», y se declara).

## Escenas

Tiempos aproximados; se ajustan al medir. Cada subtítulo es la línea de locución.

### 0 · Portada — 0:00
Placa intro, kicker **CRM**. Título **«CRM.»**, énfasis *«Cada conversación, en un solo lugar.»*
Animación al costado: Bandeja → Email Marketing · Segmentos (se funden).

### 1 · Entrada al CRM — REAL
| # | Pantalla | Cámara · cursor | Subtítulo |
|---|---|---|---|
| 1.1 | `inicio` | full · cursor al rail «CRM», clic | El CRM de Pxsol reúne cada conversación con tus huéspedes. |
| 1.2 | flyout CRM | FLY | Correo, chat, consultas y campañas, desde un solo menú. |

### 2 · Bandeja de Entrada — REAL + estado
| # | Pantalla | Cámara · cursor | Subtítulo |
|---|---|---|---|
| 2.1 | `bandeja` | full | Todos los correos del hotel llegan a una sola bandeja. |
| 2.2 | `bandeja` | carpetas (x 112–366) · cursor sobre «Sin asignar» | Ordenados por estado: sin asignar, abiertos y cerrados. |
| 2.3 | `bandeja` | lista · el punto rojo marca los no leídos | De un vistazo, ves qué falta responder. |
| 2.4 | `bandeja` | lectura (x 762–1920) | Abrís la consulta y tenés el pedido completo. |
| 2.5 | estado: respuesta con plantilla | cajón/responder · clic en ↩ | Respondés en segundos con una plantilla. |
| 2.6 | estado: caso «Cerrado» | pill de estado arriba a la derecha | Y el caso queda cerrado, con todo el historial. |

### 3 · Plantillas de chat — REAL
| # | Pantalla | Cámara · cursor | Subtítulo |
|---|---|---|---|
| 3.1 | `plantillas` | full | Las respuestas frecuentes se arman una sola vez. |
| 3.2 | `plantillas` | filas · cursor sobre WEB CHECK IN, MEDIOS DE PAGO, FACTURA | Web Check-in, medios de pago, factura: siempre listas. |
| 3.3 | `plantillas` | columnas Idioma · Uso · Canal · toggles | Cada una con su idioma, su uso y su canal, y la activás con un toque. |

### 4 · Email Marketing — JAM → recreada · **hincapié: es lo NUEVO**
| # | Pantalla | Cámara · cursor | Subtítulo |
|---|---|---|---|
| 4.1 | flyout CRM, «Email Marketing · NUEVO» | FLY · clic | Y ahora, el CRM suma Email Marketing. |
| 4.2 | Email Marketing · bienvenida, los 2 pasos ✓ | full | Lo configurás en dos pasos: tu cuenta de envío y tu dominio. |
| 4.3 | Configuración › Dominios, `hoteldemo.com.ar` **Verificado** | tabla | Tus correos salen desde el dominio de tu hotel. |
| 4.4 | Segmentos, los 4 de arriba | full → tarjetas | Agrupás a tus contactos según sus reservas y su comportamiento. |
| 4.5 | Segmentos · tabs Dinámicos / Estáticos | tabs | Los dinámicos se actualizan solos; los estáticos quedan fijos. |
| 4.6 | Drawer «Crear nuevo segmento», se escribe «Huéspedes frecuentes», Dinámico, corona, amarillo | CAJON · cursor | Creás un segmento con nombre, ícono y color… |
| 4.7 | misma, vista previa del segmento | derecha del cajón | …y así se ve en tu lista. |
| 4.8 | Plantillas · Mis plantillas, las 6 | full | Diseñás tus correos como plantillas. |
| 4.9 | banner «¿Sin ideas? · 20 diseños listos» | banner · cursor sobre «Ver galería» | O arrancás desde 20 diseños listos para usar. |
| 4.10 | Automatizaciones · sólo «Campaña recurrente» | encuadre que deja fuera las «Próximamente» | Con una campaña recurrente, el envío se repite solo. |
| 4.11 | Drawer «Nueva automatización» completo | CAJON | Elegís la campaña, el segmento y cada cuánto sale. |
| 4.12 | Configuración › Reputación, métricas de arriba | KPIs | Y controlás la entrega: enviados, entregados, rebotes y quejas. |

### 5 · Conversaciones y chat — **SIN MATERIAL**
Líneas previstas, sólo si llega el Jam de **Conversaciones** y **Panel de Conversaciones**:
«Los chats de WhatsApp y de tu web, en la misma pantalla.» · «Asignás cada conversación a
alguien del equipo.»

### 6 · Base de Conocimientos y Widget web — **SIN MATERIAL**
Previstas: «Cargás la información de tu hotel una vez…» · «…y el widget responde en tu web.»
⚠️ Si el widget responde con IA, confirmar con producto qué hace antes de decirlo.

### 7 · Consultas, Registro de Consultas y Contactos — **SIN MATERIAL**
Previstas: «Cada consulta queda registrada, con su estado.» · «Y todos tus contactos, en un solo
lugar.»

### 8 · Grupos y Eventos (NUEVO en el menú real) — **SIN MATERIAL**
No se escribe locución hasta ver qué es.

### 9 · Cierre
Placa de cierre aprobada: logo arriba, **«Cada conversación, en un solo lugar.»**, «Hablá con tu
asesor comercial.» abajo, los tres agrupados y centrados.

**Duración con el material de hoy:** ~2:05 (portada 4,5 s + 23 pasos de ~5 s + cierre 5,5 s).
Con las escenas 5 a 8: ~2:50.

## Plan para arrancar (30/09)

1. **Material:** si se pasó Jams de las escenas 5–8, bajarlos con `node scripts/jam.mjs`,
   registrarlos en `docs/JAMS.md` y en `pantallas/INVENTARIO.md`, y sumar esas escenas. Si no,
   el video sale con 0–4 + 9 y se avisa qué quedó afuera.
2. Servir `pxsol-design-system/pantallas` en `:8766` y **verificar con curl** que sirve el
   `11` del repo (504.875 bytes), no el de Descargas.
3. `scripts/recreadas/crm.mjs`: la pantalla Email Marketing (pestañas, bienvenida, Dominios,
   Reputación, Plantillas, Automatizaciones, Segmentos y los dos cajones) inyectada en el cromo
   del `11` con op `inyectar`/`detalle`, transcrita de los cuadros de `jams/ee6e7a09…/cuadros/`.
   Tipografía, radios y colores del cromo real; nada de avatar ni «INT».
4. Escenarios `crm`, `crmBandeja`, `crmEmail` en `escenarios.mjs` (parche `screen=bandeja`,
   `screen=plantillas`); capturar y revisar cada PNG.
5. `CRM` en `src/videos.ts` (portada con `kicker: "CRM"`, `ANIM.crm`), con encuadres propios para
   1:1 (`camSq`). Stills de cada paso en los dos formatos (`node scripts/stills.mjs CRM pasos`)
   y revisar: subtítulo que no tape toasts, «Próximamente» fuera de cuadro, cierre agrupado.
6. **Render directo en 4K:** `ESCALA=2 bash scripts/render.sh CRM-16x9 CRM-1x1` en primer plano,
   `timeout 590`, de a pocos archivos. Cuadros PNG, `--crf=10`, unión BT.709.
7. Verificar: `ffprobe` (3840×2160 / 2160×2160, `bt709` en primarios, transferencia y matriz,
   rango tv), `python scripts/medir.py` sin picos, un cuadro contra su still.
8. Regenerar `docs/LOCUCION.md` y el SRT (`scripts/guion.ts`) y la página de locución para
   Edición. Al entregar, **declarar lo recreado** (Email Marketing entero y los estados de la
   Bandeja) y lo que quedó sin material.
