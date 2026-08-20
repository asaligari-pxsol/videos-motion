# Especificación de movimiento — medida de la referencia

Extraída frame por frame del MP4 de ClickUp 4.0 (30 fps), no deducida ni descrita de memoria.

**Este documento reemplaza todas las instrucciones de animación anteriores.** Las que había en `CLAUDE.md` y `docs/03-beats.md` sobre stagger, overshoot, secondary animation y clipping estaban mal: se escribieron mirando stills, no midiendo el movimiento.

---

> ## ⚠️ LEER ESTO ANTES DEL RESTO — actualizado el 20 ago 2026
>
> **Buena parte de este documento describe la cámara ANTES de que existiera.** Se escribió
> midiendo la referencia, no midiendo nuestro video, y desde entonces la implementación real
> aprendió cosas que lo contradicen. Si tomás una decisión leyendo solo lo de abajo, podés
> hacer regresar trabajo que ya está resuelto.
>
> **Lo que sigue vigente, sin asterisco:** el hallazgo principal (la energía viene del
> contraste, no de la velocidad), las tres mecánicas, los dos regímenes de duración, la
> jerarquía de color en el texto, y la advertencia sobre los holds.
>
> **Lo que quedó viejo o incompleto:** todo lo que hable de zooms elegidos a mano
> (`Z_CARD`, `Z_SCENE`, `Z_DETAIL` ya no existen — el zoom **se calcula** en `framing.ts`), el
> pico del easing, y cualquier cosa sobre rotación de cámara, que en su momento no existía.
>
> **La sección [Reglas que salieron de implementar esto](#reglas-que-salieron-de-implementar-esto),
> al final, manda sobre cualquier cosa de acá para abajo que la contradiga.** Son seis reglas y
> las seis están medidas contra nuestro render, no contra la referencia.

---

## El hallazgo principal

**La referencia tiene MENOS movimiento que lo que construimos, no más.**

Lo que hicimos: stagger por palabra con `translateY`, overshoot con rebote, rotación distinta por palabra, escala inicial variable, clipping por línea, pass-through, y fades.

Son **siete movimientos compitiendo entre sí**. De ahí vienen los dos síntomas:

- *"Las letras siguen acomodándose"* → cada palabra tiene duración distinta, así que nada aterriza junto
- *"Empieza a aparecer el siguiente frame y se atrasa"* → la ventana de transición y las entradas no coinciden

La referencia usa **dos mecánicas y nada más**. Ambas medidas abajo.

---

## Mecánica 1 · Entrada de texto (planos estáticos)

Medido en el arranque, frames 0-68.

### Lo que NO hace

- ❌ **No hay fade.** El texto está 100% opaco desde el primer frame en que existe
- ❌ **No hay `translateY`.** No entra desde abajo, ni de los costados. Aparece en su lugar
- ❌ **No hay overshoot ni rebote.** Nada pasa el punto final y vuelve
- ❌ **No hay rotación por palabra**
- ❌ **No hay clipping ni máscaras**

### Lo que SÍ hace

**La palabra aparece en GRIS CLARO y se OSCURECE a negro.** No es opacidad: es transición de color, con el texto siempre opaco.

| Frame | Qué pasa |
|---|---|
| f6 | "Work" aparece en gris claro |
| f8 | "Work" ya casi negro |
| f10 | "Work" negro + "Sprawl" aparece en gris claro |
| f12-16 | "Sprawl" oscureciéndose |
| f18 | Titular completo, negro, asentado |
| **f18-26** | **HOLD. Ocho frames de quietud.** |
| f26 | "is" aparece en gris claro (subtítulo) |
| f30 | "killing" |
| f34-36 | "us." |
| f40+ | Todo asentado |

**Números:**

```
Oscurecimiento por palabra:     ~6 frames
Desfase entre palabras:          4 frames
Pausa titular → subtítulo:       8 frames
```

**El bloque se re-centra solo mientras crecen las palabras.** En f6 "Work" está a la derecha del centro; en f10 se corrió a la izquierda para hacerle lugar a "Sprawl". Es el *layout* reflowing suave, no cada palabra moviéndose por su cuenta. Esa es la diferencia con nuestro glitch.

**Y hay una escala continua muy leve sobre todo el bloque**, no sobre cada palabra. En f6 el texto es más chico que en f18.

### Traducción a Pxsol

El gris claro de arranque tiene que ser un token del DS, no un gris inventado. Sobre fondo claro: de un zinc claro hacia `#1A1A1A`. Sobre fondo oscuro: de un gris medio hacia `#F9F9F9`.

---

## Duración de los planos — medido, 18 ago 2026

**Es el dato que faltaba, y explica por qué nuestra cámara se sentía prudente.**

Duración de **todos** los planos de la referencia, en segundos:

```
6,3 · 3,9 · 2,0 · 1,5 · 7,6 · 1,5 · 2,2 · 10,3 ·
0,76 · 1,5 · 7,9 · 1,4 · 0,4 · 2,7 · 2,0 · 7,3
```

En frames a 30 fps:

```
189 · 117 · 60 · 45 · 228 · 45 · 66 · 309 ·
23 · 45 · 237 · 42 · 12 · 81 · 60 · 219
```

| | Valor |
|---|---|
| Plano más corto | **0,4 s · 12 frames** |
| Plano más largo | **10,3 s · 309 frames** |
| **Rango** | **25×** |
| Suma | 1778 frames ≈ 59,3 s — el video entero |

Y el pass-through cubre **53× de zoom (0,15× → 8×) en 45 frames.**

### La conclusión

**La energía no viene de que todo sea rápido: viene del CONTRASTE.**

Un video donde todos los planos duran parecido se siente medido aunque cada
plano esté bien resuelto. Uno donde un plano dura 12 frames y el siguiente 309
se siente vivo. La referencia hace lo segundo, deliberadamente.

Nuestro primer `CAMERA_PATH` era aproximadamente **uniforme** — vuelos de
60-70 frames, holds de 25-40, zoom de 0,1 a 2,5 — y ese es exactamente el
problema. El arreglo no es acelerar todo: es **separar los dos regímenes**.

### Los dos regímenes

| | Rango | Qué pasa ahí |
|---|---|---|
| **Vuelo** | **12–25 frames** | La cámara cubre distancias enormes en medio segundo |
| **Hold** | **90–300 frames** | Se lee el contenido. Solo un push-in de zoom del 2-4 %, sin traslación |
| **Ratio** | **≥ 4:1 a favor del hold** | No 1:1 |

### Rango de zoom

De **0,08** (o lo que dé el plano general según el tamaño del mundo) hasta
**4–5**. Y los cambios grandes de zoom pasan en **pocos frames**.

### Variación deliberada

No todas las paradas duran lo mismo:

- **Los momentos de énfasis son los largos** — el pivot, el reveal de marca, el
  PMS que abre la serie, Agentes de IA que la cierra, la convergencia
- **Los planos de una sola palabra pueden ser cortísimos** — 30 frames alcanzan
- **"Contexto perdido."** es corto y seco, como pide el guion

### Consecuencia: el motion blur deja de ser opcional

⚠️ El motion blur estaba primero en la lista de recortes. **Se cancela.**

Con vuelos de 12-25 frames, sin blur el movimiento se lee como un **salto de
edición**, no como una cámara. Es lo que separa "una escala de CSS" de "un
vuelo", y con vuelos cortos la diferencia es la única que hay.

Sigue yendo **solo en los tramos de vuelo**, nunca sobre los 90 s completos:
multiplica el tiempo de render por 5-10×.

Nueva lista de recortes, si falta tiempo: **1º los caminos (Capa 3), 2º el
zoom profundo de Agentes de IA.**

---

## Mecánica 2 · Transición (el movimiento grande)

Medido en frames 11,9 s – 14,3 s. **No es un corte: es un vuelo de cámara continuo.**

| Frame | Escala aprox. | Qué se ve |
|---|---|---|
| f0-10 | 6× → 10× | Fin del plano anterior. Las letras son formas negras abstractas, con **motion blur fuerte** |
| **f12** | **~0,15×** | Plano NUEVO. Texto diminuto, completo y opaco, en el centro |
| f14-22 | 0,2× → 0,4× | Creciendo, todavía chico |
| f24-34 | 0,5× → 1× | Creciendo, ya legible |
| f36-46 | 1× → 3× | Creciendo, grande |
| f48-56 | 4× → 8× | **Sale del cuadro.** Las letras se recortan, se vuelven abstractas, motion blur |
| f58 | ~0,15× | Plano NUEVO. Empieza de nuevo |

**La clave:** una sola escala continua de **0,15× a 8×** durante **~45 frames** (1,5 s), que abarca **el plano entero**. No hay entrada ni salida separadas. El plano *es* el movimiento.

**Y la escala acelera, no es lineal.** De f12 a f34 (22 frames) va de chico a mediano. De f34 a f56 (22 frames) va de mediano a gigante. Eso imita la perspectiva real: acercarse a un objeto a velocidad constante lo hace crecer exponencialmente.

```
Duración:        ~45 frames
Escala:          0,15× → 8×
Curva:           exponencial / aceleración, NO lineal
Motion blur:     en los extremos (primeros y últimos ~8 frames)
Corte:           no existe. El plano siguiente ya está detrás
```

**El motion blur es lo que hace que se lea como cámara y no como un `scale` de CSS.** Sin blur, es una escala; con blur, es un vuelo.

---

## Mecánica 3 · El hilo narrativo

Hay un **trazo dibujado a mano que persiste y atraviesa los planos.** En f12 es un trazo chico a la izquierda; en f36-46 es una curva grande abajo. Se mueve con lógica propia, independiente del texto, y no se reinicia en los cortes.

**Eso es lo que da narrativa.** No es decoración: es el único elemento continuo del video, y es lo que hace que los planos se sientan parte de una misma cosa en lugar de diapositivas.

Nosotros lo tenemos como `stroke-dasharray` en algunos beats sueltos. Tiene que ser **una capa global**, como el grano, que atraviesa los 24 segundos.

---

## Jerarquía de color en el texto

En los dos momentos medidos, el subtítulo queda en **gris** y el titular en **negro**. Permanentemente, no solo en la entrada.

```
Titular      →  #1A1A1A
Subtítulo    →  gris medio del DS
Palabra clave →  #D20A11 (rojo, una por plano como máximo)
```

---

## Qué hay que sacar del código actual

| Sacar | Por qué |
|---|---|
| `translateY` en la entrada de palabras | La referencia no mueve el texto al entrar |
| Overshoot / rebote | No existe en la referencia |
| Rotación por palabra (-2° a 2°) | No existe |
| Escala inicial variable por palabra (0,92-1,0) | No existe |
| Clipping con `overflow: hidden` por línea | Era un parche para un problema que desaparece |
| Salidas escalonadas por palabra | No existe |
| Fades de opacidad en el texto | El texto siempre está opaco |
| Los tres tipos de corte distintos | Sobran. Ver abajo |

## Qué hay que poner

| Poner | Detalle |
|---|---|
| Transición de color por palabra | Gris claro → negro, 6 frames, desfase 4 frames |
| Holds largos | 8+ frames de quietud después de que asienta el texto |
| Escala continua del bloque | Muy leve en planos estáticos |
| Pass-through como plano completo | 0,15× → 8× en 45 frames, exponencial, con motion blur |
| Motion blur en los extremos del pass-through | Es lo que lo hace leer como cámara |
| Trazo dibujado como capa global | Atraviesa todo el video, no se reinicia |

## Sobre los tipos de corte

Habíamos definido tres (flash de 1 frame, pass-through, scale transition). **La referencia usa esencialmente uno:** el pass-through, donde el plano entero es el movimiento.

El flash de 1 frame existe en la referencia pero solo en tres lugares (frames 10,24 / 12,25 / 13,78 del video original) y siempre para tapar un cambio de fondo claro↔oscuro — que es exactamente el problema del gris del crossfade que encontró Claude Code.

**Regla:** pass-through por defecto. Flash de 1 frame solo cuando cambia claro↔oscuro. Nada más.

---

## Easing

Del DS de Pxsol: `--ease-pxs: cubic-bezier(.22,.61,.36,1)`

En Remotion: `Easing.bezier(.22, .61, .36, 1)`

Para el pass-through hace falta una curva de aceleración, no de desaceleración. Ahí conviene `Easing.bezier(.4, 0, 1, 1)` o una exponencial, porque el movimiento tiene que ir ganando velocidad, no perdiéndola.

---

# ARQUITECTURA · Un solo lienzo y una sola cámara

**Esto reemplaza la estructura de escenas del proyecto.** Es el hallazgo estructural principal, y explica por qué las animaciones se sentían genéricas.

## El concepto

La referencia **no es una secuencia de escenas con transiciones.** Es **un lienzo gigante donde todo coexiste**, y la cámara lo recorre.

> **Ojo:** la cámara no es lo único que se mueve — es lo que **estructura** el movimiento. Ver "Las cuatro capas de movimiento" más abajo.

```
        ┌──────────────────────────────────────────────────┐
        │  EL MUNDO  (~20000 × 20000 px)                   │
        │                                                  │
        │   [dolor 1]────[dolor 2]                         │
        │        ╲            │                            │
        │         ╲      [dolor 3]───[dolor 4]             │
        │          ╲                    │                  │
        │       [LOGO PXSOL]────────────╯                  │
        │          │                                       │
        │      [PMS]───[Motor]───[Channel]───[Web]         │
        │          ╲                            │          │
        │        [RMS]───[CRM]───[ERP]───[Agentes IA]      │
        │                                                  │
        └──────────────────────────────────────────────────┘
              ▲
              └── la cámara recorre esto. Y mientras tanto, los nodos
                  derivan y los hilos pulsan — ver "las cuatro capas".
```

### La evidencia en la referencia

1. **En el frame 12 de cada transición, el plano nuevo aparece a ~0,15×.** Si fueran escenas independientes no habría razón para que empiece diminuto. Empieza chico **porque está lejos**
2. **El trazo dibujado a mano no se reinicia en los cortes.** No es un efecto repetido: es el camino que conecta los nodos
3. **El pass-through de 0,15× a 8× no es una transición**: es la cámara atravesando un nodo y siguiendo hacia el siguiente
4. **Los diagramas de nodos (4-9 s) son literalmente el mapa** visto de cerca

## Implementación en Remotion

Una composición, un mundo, una cámara.

```tsx
// Recorrido de cámara: una lista de paradas
const CAMERA_PATH = [
  { frame:   0, x:     0, y:    0, zoom: 1.0 },   // dolor 1
  { frame:  90, x:  2400, y:  300, zoom: 1.0 },   // dolor 2
  { frame: 180, x:  4800, y:  900, zoom: 0.9 },   // dolor 3
  { frame: 270, x:  6200, y: 1400, zoom: 1.2 },   // dolor 4
  { frame: 480, x:  5000, y: 2600, zoom: 0.4 },   // se aleja: pivot
  { frame: 570, x:  5000, y: 3200, zoom: 1.0 },   // logo
  // ... los 8 productos
  { frame:2400, x:  5000, y: 3000, zoom: 0.08 },  // CONVERGENCIA: se aleja
                                                   // y se ve TODO el mapa
];

// Una sola interpolación para toda la cámara
const camX   = interpolate(frame, PATH_FRAMES, PATH_X,    { easing: Easing.bezier(.22,.61,.36,1) });
const camY   = interpolate(frame, PATH_FRAMES, PATH_Y,    { easing: Easing.bezier(.22,.61,.36,1) });
const camZ   = interpolate(frame, PATH_FRAMES, PATH_ZOOM, { easing: Easing.bezier(.22,.61,.36,1) });

return (
  <AbsoluteFill>
    <MeshBackground />
    <div style={{
      position: 'absolute',
      transform: `scale(${camZ}) translate(${-camX}px, ${-camY}px)`,
      transformOrigin: 'center',
    }}>
      <ConnectingPath frame={frame} />     {/* trazo fijo + pulsos viajando */}
      <Node x={0}    y={0}    ><Dolor1 /></Node>
      <Node x={2400} y={300}  ><Dolor2 /></Node>
      {/* ... todos los nodos, siempre montados */}
    </div>
    <Grain />
  </AbsoluteFill>
);
```

**Reglas que se derivan:**

| Regla | Motivo |
|---|---|
| **La cámara NUNCA se detiene** | Aun en los holds, hay deriva lenta. Es lo que da vida |
| **El CONTENIDO de un nodo es estático** | El texto no se anima con `translateY`. Se revela con transición de color (Mecánica 1). Lo que deriva es **el nodo entero**, no sus partes |
| **Cero `TransitionSeries`** | No hay transiciones porque no hay escenas |
| **Cero cortes** | Salvo el flash de 1 frame en cambios de fondo claro↔oscuro |
| **El camino es una capa global** | Atraviesa el mundo y no se reinicia en los cortes |
| **El easing narrativo va en la cámara** | Acelerar y desacelerar es del relato. Las otras capas son continuas y periódicas |

## Lo que esto elimina

- Los 7 beats como `TransitionSeries.Sequence` → pasan a ser 7 posiciones
- Las 3 variantes de corte → no hacen falta
- El problema del gris del crossfade → no hay crossfade
- El glitch de "el frame siguiente aparece y se atrasa" → no hay solapes que puedan desalinearse
- Los 14 s de convergencia como animación aparte → es la cámara alejándose

## Lo que esto regala

**La convergencia sale gratis y es mejor.** Si los 8 productos son nodos conectados en un mismo lienzo, el mosaico final es simplemente la cámara alejándose hasta verlos todos.

El mensaje "Software hotelero all-in-one" deja de decirse y pasa a **demostrarse**: el espectador descubre que los ocho productos que vio de cerca estaban siempre en un mismo mapa conectado.

Es la tagline hecha imagen, y no cuesta una animación nueva.

## Zoom in / zoom out por producto

Dentro de cada nodo de producto, el recorrido es:

```
zoom 0.4  →  se ve la tarjeta completa con su nombre y chips
zoom 1.0  →  se ve el widget, legible
zoom 2.5  →  se ve un detalle del widget (una fila, un número)
zoom 0.4  →  se aleja y sigue el camino al siguiente
```

Eso resuelve de una la tensión de legibilidad en vertical: **no hay que elegir entre pantalla completa y widget.** La cámara muestra las dos, acercándose.

## Riesgo a controlar

Con todos los nodos montados siempre, el render puede ponerse lento. Mitigaciones:

- Montar solo los nodos dentro del campo visual de la cámara, más un margen
- `premountFor` de Remotion para precargar los que están por entrar
- Los widgets pesados solo se montan cuando el zoom los hace visibles

---

# Las cuatro capas de movimiento

Corrección: la cámara no es lo único que se mueve. Es lo que **estructura** el movimiento. Encima hay tres capas más, y cada una tiene un rol narrativo distinto.

| Capa | Qué hace | Qué comunica |
|---|---|---|
| **1 · Cámara** | Recorre el mundo. Acelera, desacelera, nunca se detiene | El relato — a dónde miro |
| **2 · Idle motion** | Los nodos derivan permanentemente | La vida — esto está activo |
| **3 · Caminos** | Siempre dibujados, con pulsos que los recorren | La conexión — todo está unido, desde el frame 0 |
| **4 · Formaciones** | Los nodos se reordenan: apilan, pétalo, mosaico | El sistema — son partes de un todo |

**Distinción clave:** las capas 2 y 3 son **estados permanentes**, no animaciones de entrada. El movimiento no es algo que pasa y termina: es cómo el mundo existe.

---

## Capa 2 · Idle motion

Deriva continua de cada nodo. Nunca se detiene.

```
Período:       4-6 s
Amplitud:      8-15 px de traslación
Rotación:      ±1,5° en 3D
Fase:          desplazada por índice del nodo
```

**El mismo período con fases distintas es lo que produce la simetría.** No laten todos juntos, pero se mueven coordinados. Si cada uno tuviera período propio, se vería caótico.

**Lo que flota es el NODO completo, no las palabras adentro.** Si el texto también se mueve por su cuenta, volvemos al glitch de las letras que no se asientan.

## Capa 3 · Caminos vivos

**Los caminos están dibujados SIEMPRE.** Una sola animación sobre cada trazo: los **pulsos**.

- **Trazo**: completo desde el frame 0. Color neutro, no compite con los nodos
- **Pulsos**: puntos que viajan a lo largo del trazo, continuamente, en loop. Rojo `#D20A11` — es acento sobre una línea, uno de los usos que el manual permite

Los pulsos son lo que hace que se lea como red con datos circulando en vez de líneas decorativas. Y alcanzan solos: no hace falta además dibujar el trazo.

> **Corrección (18 ago 2026).** Una versión anterior de esta sección pedía que el trazo se dibujara *"cuando la cámara se acerca a ese tramo"*. **Se elimina: es incompatible con el loop.**
>
> El video abre y cierra en el plano general del mapa completo, así que en el frame 0 los caminos **ya se ven enteros**. No pueden estar dibujándose. Y de paso es una cosa menos que construir.

**Consecuencia narrativa, y es mejor así:** el mapa está conectado desde el primer frame. El espectador no ve cómo se construye la red — ve que la red *ya existe*, y recién después descubre qué hay en cada nodo. Eso es exactamente "all-in-one": no es algo que Pxsol arma mientras mirás, es como está hecho.

## Capa 4 · Formaciones

Medidas en 45,6 s – 48,6 s del original.

### Pétalo / vórtice radial

| Frame | Qué pasa |
|---|---|
| f45-f60 | **Las tarjetas entran desde FUERA del cuadro**, en perspectiva 3D extrema, convergiendo al centro. Se ven los cantos metálicos |
| f60 | Formación armada: cada tarjeta apuntando hacia afuera desde el centro |
| f60-f87+ | **La formación gira lento, continuo.** No se detiene |

```
Entrada:       15 frames (0,5 s)  ← RÁPIDO
Rotación:      continua, muy lenta, indefinida
Perspectiva:   rotateX/rotateY de 60-70°, se ven los cantos
Texto central: quieto y legible durante todo el movimiento
```

**El secreto es el contraste: la entrada es rápida y la rotación es lenta.** Media docena de frames para armarse, y después respira. Si la entrada fuera lenta, se sentiría pesado.

### Apilado en mazo

Las tarjetas colapsan en un mazo 3D. Los cantos dejan ver los colores de cada producto. Es la metáfora literal de convergencia.

### Mosaico

Grilla suelta, cada tarjeta rotada 2-4°, con deriva. Es el estado "todos visibles".

**Con la arquitectura de lienzo, el mosaico es simplemente la cámara alejándose.** No hay que construirlo.

### Fondo

El gradiente mesh **rota y muta continuamente** durante toda la secuencia, independiente de las tarjetas. Es idle motion a nivel del mundo.

---

## ⛔ ADVERTENCIA · "La cámara nunca se detiene" NO aplica a los holds

**Leé esto antes de tocar el movimiento de cámara.**

Este documento dijo, en dos versiones distintas, que durante una parada la
cámara tiene que seguir moviéndose:

1. **Deriva lateral de 40 px** — "respiración"
2. **Push-in de zoom del 2-4 %**, lentísimo

**Las dos están mal para nuestro caso, y fallaron por el mismo motivo.**

Los dos datos salieron de medir la referencia, que es **cámara en mano**. Ahí
ese micro-movimiento es textura de rodaje. En un video de UI —texto chico,
filetes de 1-2 px, proyectado a 3-4 metros— produce **temblor sub-píxel**:
mover o escalar de forma continua desplaza cada borde una fracción de píxel en
cada frame, y todo el antialiasing se recalcula. Se lee como que las letras
vibran y los elementos se desarman solos. Amateur, y no intencional.

### Está medido, no es opinión

Comparando frames consecutivos **dentro de un hold**, donde nada debería
moverse:

| Configuración | Píxeles que cambian |
|---|---|
| Con push-in, contenido completo | 28.028 (1,56 %) |
| Con push-in, con nivel de detalle | 17.062 (0,95 %) |
| Con push-in y **el idle apagado del todo** | 16.434 (0,92 %) |
| **Sin push-in** | **0** |

La tercera fila es la que cierra la discusión: apagando la Capa 2 por completo,
el ruido casi no bajó. **No era el idle: era la cámara.**

### La regla vigente

> **Durante un hold, la cámara está completamente quieta.** Cero traslación y
> cero zoom. `HOLD_PUSH_IN = false` en `src/world/cameraPath.ts`.

Y "la cámara nunca se detiene" se cumple a nivel del **video**, no de cada
frame. La sensación de vida viene de tres cosas que sí son movimiento
deliberado:

- El contraste de ritmo — vuelos violentos de 12-25 frames cada pocos segundos
- Los pulsos de los caminos (Capa 3), que no paran nunca
- El motion de UI dentro de las pantallas: un agente tipeando, una tarifa
  sincronizando en cascada

### Si alguien lo quiere volver a probar

**Medir, no juzgar a ojo.** Renderizar dos frames consecutivos de un hold y
compararlos píxel a píxel. Un hold sano da **cero** diferencia. Mirar el video
y decir "no se nota" es exactamente cómo esto pasó dos veces.

---

## Perfil de velocidad de la cámara

Esto es lo que produce la sensación de que "se ralentiza y se vuelve a acelerar".

No alcanza con poner un easing entre dos puntos. Hace falta que **cada parada tenga DOS keyframes**:

```
LLEGADA   →  desaceleración fuerte    ease-out marcado
PUSH-IN   →  zoom in lentísimo        todo el hold, SIN traslación
SALIDA    →  aceleración              ease-in
```

### El ciclo completo de una parada

```
vuelo violento (12-25 frames, con motion blur)
  → llega y desacelera fuerte
  → zoom in lentísimo durante todo el hold (90-300 frames)
  → sale disparada al siguiente
```

### El push-in

| Parámetro | Valor |
|---|---|
| **Traslación x/y durante la parada** | **CERO.** El encuadre no se mueve de eje |
| Zoom | Solo hacia **adentro**, nunca hacia afuera |
| Magnitud | **2 % a 4 %** a lo largo de TODA la parada. Un hold de 200 frames va de 1,00 a ~1,03 |
| Progresión | Lineal. Nada de easing marcado |
| Velocidad | Nunca cero: el zoom siempre está avanzando, aunque no se perciba |

### ⚠️ Corrección: por qué acá NO hacemos lo que hace la referencia

> **Diseño, 18 ago 2026.** Una versión anterior de esta sección pedía una "respiración" de **40 px de traslación** lateral durante la parada. **Está mal, y el dato estaba bien medido** — el error fue copiarlo.

En la referencia ese vaivén existe porque es **cámara en mano**. Es una textura de rodaje, no una decisión de composición. Nuestro video es distinto en dos cosas que lo vuelven inaplicable:

1. **Tiene que ser legible a 3-4 metros, caminando.** Mover el eje horizontal saca el contenido del centro y se lee como amateur, no como cámara.
2. **La zona segura del manual es de 120 px.** En un plano de texto ancho, 40 px de deriva lateral pueden empujarlo fuera de cuadro. No es hipotético: es el bug 2 de `docs/09-bugs.md`, donde *"un mundo aparte."* entra con **5 px** de margen a la derecha.

**El zoom no tiene ninguno de los dos problemas**, y encima es mejor:

- Es movimiento en **Z**: no desplaza el contenido respecto del centro. El texto queda perfectamente centrado
- **Tiene dirección.** Un acercamiento es un gesto con intención; un vaivén lateral no va a ningún lado
- **Ralentiza el tiempo.** La cámara viene frenando de un vuelo violento y sigue avanzando cada vez más despacio. Da intención en vez de temblor

### Una nota de implementación

El push-in va **lineal**, no desacelerado — aunque la intuición diga lo contrario, porque la cámara viene de frenar.

Motivo: una curva de desaceleración lleva la velocidad del zoom a **cero** al final del hold, y la regla es que nunca se detenga. Lineal garantiza avance constante y distinto de cero durante toda la parada. La sensación de "viene frenando" ya la da el contraste con el vuelo que acaba de terminar.

---

## Una sola palabra por plano

La referencia usa planos de **una palabra sola**, grande, centrada: "Work" · "Meet" · "Converged" · "Built to" · "Experience" · "Maximum".

Funciona por dos razones:

1. **Ritmo.** Alterna planos de una palabra con planos de frase. La variación de densidad es lo que da cadencia
2. **Legibilidad.** Una palabra sola se puede poner enorme

**Para el stand esto es especialmente valioso.** A 3-4 metros, caminando, una palabra grande se lee y una frase de tres líneas no.

### Aplicación a los productos

**El nombre del producto va como plano de una sola palabra**, enorme, antes de que la cámara se acerque al widget:

```
zoom 0.3  →  "PMS"  gigante, una palabra sola
zoom 1.0  →  la cámara se acerca: aparece la tarjeta con el widget
zoom 2.5  →  detalle del widget
zoom 0.3  →  se aleja y sigue el camino
```

Eso resuelve de una la tensión de legibilidad en vertical: el nombre se lee siempre, y el detalle lo muestra la cámara acercándose.

---

# Reglas que salieron de implementar esto

Seis cosas que la especificación de arriba no podía saber, porque salieron de medir **nuestro**
video y no la referencia. **Mandan sobre cualquier cosa de arriba que las contradiga.**

## 1 · Rotación de cámara: los holds solo aterrizan en 0° o ±90° EXACTOS

Regla dura (19 ago 2026). Ningún hold en un ángulo intermedio.

Tiene la misma causa que el push-in que se descartó: **en un múltiplo de 90° cada píxel del
contenido cae sobre un píxel del cuadro**, así que no hay interpolación. En 43° cada glifo se
remuestrea, y sobre texto chico eso se lee como que hierve — con el agravante de que en un hold
hay segundos para notarlo.

Vive como `Region.holdRotDeg` en `framing.ts`, tipado `0 | 90 | -90` para que un valor
intermedio no compile. Lo verifica el chequeo 1 de `npm run recorrido`.

## 2 · `rollDeg ≤ 0,89 × travelFrames`

El tope de velocidad angular de la cámara es **5°/frame**. Un vuelo que gira `rollDeg` en
`travelFrames` no puede pasarlo, y como el giro sube y vuelve a cero dentro del vuelo, el pico
está en el medio: de ahí sale la cota práctica.

Es lo que hace que un giro grande **obligue a un vuelo más largo**, no al revés. El
contra-giro de 90° de la 09.B tuvo que alargar su vuelo 28 frames por esto, y esos 28 frames
volvieron a la intro cuando ese plano se sacó.

Lo verifica el chequeo 4 de `npm run recorrido`, que hoy reporta un pico de **4,73°/frame en el
frame 3566**.

## 3 · El pico del easing es ~2,3× el promedio, no 1,5×

Con `EASE_PXS` —el `cubic-bezier(0.22, 0.61, 0.36, 1)` del design system— la velocidad
instantánea en el punto más rápido del tramo es **algo más del doble** de la velocidad media,
no una vez y media.

Importa para dimensionar cualquier tope: si se calcula un vuelo dividiendo distancia por
frames y se compara contra el tope, **el resultado miente por un factor de 2,3**. Es la cuenta
que hay que hacer antes de declarar `rollDeg` o `arc`.

## 4 · Renderizar MÁS ANGOSTO aumenta la legibilidad

Contraintuitivo y es el hallazgo más reutilizable de todos:

> **Las columnas de una tabla son proporcionales y su texto es de tamaño fijo. Entonces
> renderizar la pantalla más angosta la vuelve más legible.**

Medido sobre la 09.B. A 1920 px de ancho, `Nombre` + `Saldo` miden 688 px y hay que meterlos en
los 840 de zona segura: zoom 1,22 y cuerpo de **19,5 px**. A **1240** las mismas dos columnas
miden 403, entran en 420 a zoom 2,0, y el cuerpo sube a **32 px**.

| Ancho de render | Las dos columnas | Zoom que permite | Cuerpo en cuadro |
|---|---|---|---|
| 1920 px | 688 px | 1,22 | 19,5 px |
| **1240 px** | **403 px** | **2,00** | **32 px** |

No tiene nada que ver con rotar la cámara — es lo único que vale la pena conservar de aquella
exploración. Las pantallas se registran a los dos anchos en `Root.tsx` cuando hace falta.

## 5 · La categoría `establishing`

Un **plano contenedor** encuadra una pantalla entera para decir *dónde vive* algo, no para
leerla. Exime de la regla de legibilidad (cuerpo ≥ 30 px) y **solo de esa**: cobertura y tope de
zoom siguen valiendo.

Hizo falta porque las tres reglas de encuadre asumen que toda parada es un plano de **lectura**,
y eso dejó de ser cierto.

⚠️ **No es una válvula de escape para bajar el zoom.** Si un plano tiene texto que el
espectador debería poder leer, no es un contenedor: es una parada mal encuadrada, y hay que
partirla en regiones. `npm run encuadre` los marca para que se vea de un vistazo cuántos hay —
si son más de dos o tres, algo se está usando mal.

**Hoy queda uno solo:** `p3-web.mosaico`, con el cuerpo en 5,9 px.

## 6 · Legible ≠ reconocible, y no son la misma decisión

La distinción que decidió sacar un plano y conservar otro, con el mismo número de cuerpo:

| Plano | Cuerpo en cuadro | Veredicto | Por qué |
|---|---|---|---|
| `08.A` mosaico de tres webs | 5,9 px | **Se queda** | No se lee y **comunica igual**: tres portadas de hotel con su buscador arriba. Lo que se transmite es forma y color, y el argumento —*Pxsol hace las webs e integra el motor*— llega sin leer una palabra |
| `03.A` contenedor de Channel | 7,0 px | **Se sacó** | No se leía **y no comunicaba nada**: una tabla de canales al 65 % es una mancha gris. La cámara se quedaba 1,3 s sobre ella. *"si ni se ve qué hay en esa pantalla, no tiene ningún sentido"* |

**El test:** un plano ilegible se justifica si lo que transmite es su **forma**, y solo si eso
que transmite es algo que el video necesita decir. Si hay que explicar qué se está mirando, no
es un contenedor: es una parada de más.

De ahí sale la regla operativa: **ninguna parada puede quedarse sobre una pantalla que no se
lee.** O se lee, o comunica por su forma, o no es parada.
