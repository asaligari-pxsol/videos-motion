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

## Parte B — Adaptación Pxsol (propuesta, a revisar)

Copy tentativo. Diseño define el texto final.

### Consideraciones del vertical

- La tipografía a ancho completo de la referencia **no se traduce**: en 9:16 va apilada en 2 o 3 líneas con salto de línea deliberado.
- El vórtice radial, el mosaico y el mazo funcionan **igual o mejor** en vertical.
- El plano de perspectiva 3D con la app apaisada desperdicia dos tercios del canvas. Reemplazo propuesto: scroll vertical del PMS con el sidebar en foco, o la app inclinada en vertical.
- **Los 6 s de logo sostenido del final se recortan a 2-3 s.** En YouTube cierran; en un loop de stand son 6 s muertos cada vuelta.
- **El último frame tiene que empalmar con el primero.** Loop sin costura.

### Contexto de stand

El televisor está sin sonido y la gente lo mira 8 segundos de reojo, caminando. Por lo tanto:
- Tipografía legible a 3-4 metros
- Cada escena funciona como cartel autónomo, sin depender de locución
- Nada de texto largo

### Tabla de beats

| # | Tiempo | Acto | Copy propuesto | Visual | Técnica |
|---|---|---|---|---|---|
| 1 | 0 – 3 s | Problema | "Gestionar un hotel" → "se volvió un caos." | Fondo claro, diagrama caótico detrás en rojo | Tipografía cinética, escala + entrada de palabra |
| 2 | 3 – 6 s | | "Demasiados sistemas sueltos." | Iconos de canales / planillas / mail volando por trazo dibujado | SVG path + `stroke-dasharray` |
| 3 | 6 – 10 s | | "El dato está disperso." | **Bloque oscuro.** Red de etiquetas conectadas | Cambio a fondo oscuro, trazos blancos |
| 4 | 10 – 13 s | | "Y tu operación pierde plata." | Vuelve el fondo claro. Texto se deforma en curva y la cámara atraviesa la palabra | Warp + push de cámara |
| 5 | 13 – 15 s | | "Es hora de unificar." | Gradiente celeste suave, texto chico centrado | Trazo que se dibuja |
| 6 | 15 – 20 s | **Reveal** | "Conocé" → **Pxsol IA** | Logo sobre gradiente | Reveal de logo |
| 7 | 20 – 23 s | Producto | "El ecosistema hotelero" | Paneles entrando en perspectiva, dispersos | Entrada 3D |
| 8 | 23 – 30 s | | (sin copy) | **Tarjetas de producto una por una**, flotando sobre gradiente | Vidrio esmerilado + deriva |
| 9 | 30 – 33 s | | (sin copy) | **Mosaico completo**: todos los productos a la vez | Grilla suelta, rotaciones leves |
| 10 | 33 – 35 s | | (sin copy) | El mosaico **colapsa en un mazo** → logo Pxsol | `rotate3d` + apilado |
| 11 | 35 – 38 s | | "Hecho para hoteleros" | PMS real en perspectiva, con línea de cota punteada | Perspectiva 3D + anotación |
| 12 | 38 – 43 s | | "Una nueva era de" + ciclo: rentabilidad / control / automatización | Ciclo de palabras con caret | Tipeo + reemplazo |
| 13 | 43 – 46 s | | "Una nueva era de IA" | Forma de destello de 4 puntas con gradiente | Shape + gradiente animado |
| 14 | 46 – 52 s | | "Una nueva era de hospitalidad" | **Vórtice radial** de tarjetas girando | Disposición radial + rotación |
| 15 | 52 – 55 s | **Cierre** | Logo Pxsol IA + "Hotelga 2026" o CTA del stand | Lockup sobre gradiente | Hold corto |
| 16 | 55 s | | — | Empalme con el frame 1 | Loop |

### Pendiente de definir

- **Lista cerrada de productos.** En el primer mensaje figuraban PMS, Motor de Reservas, Channel Manager y CRM. Después apareció RMS, Motor de Reservas, Página Web y Ads. La cantidad define el diseño del mosaico y del vórtice: con 4 tarjetas la composición es distinta que con 10. Hay que cerrarla antes de diseñar los beats 8, 9, 10 y 14.
- **Logos de OTAs** en el beat 2 (Booking, Expedia, Airbnb): la referencia usa logos de terceros. Conviene que marketing lo valide antes de incluirlos.
- **Copy final** — Diseño.
- **Audio** — si el stand tiene sonido, hay música; si no, todo el peso es visual.
