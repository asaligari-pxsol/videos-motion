# Cómo se monta un proyecto sobre este sistema

Este repo es **el sistema**. Los proyectos —un video, una landing, una placa— viven en **su propio
repo** y lo consumen. Este archivo dice cómo se conectan y cómo se eleva la técnica sin salirse de
la estética de Pxsol.

---

## La jerarquía, en una línea

> **La skill externa aporta la TÉCNICA. El sistema de Pxsol decide la ESTÉTICA.**

Se pueden —y conviene— instalar skills de repos públicos para elevar la ejecución: cómo encadenar
timelines, cómo hacer un scroll trigger performante, cómo no reventar el layout en cada cuadro,
cómo estructurar componentes. **Eso es técnica y se toma.**

**Lo que no se toma de una skill externa** es *qué* animar, *cuánto*, con qué easing, con qué
color, con qué peso tipográfico y con qué densidad de efectos. Eso sale de `sistema/tokens.md`.

### Por qué hace falta decirlo

Porque **van a contradecirse de frente**, y no en los detalles: en la filosofía. Casi toda skill
de motion web trae como buena práctica justo lo que este sistema prohíbe:

| Lo que trae una skill genérica | Lo que dice este sistema |
|---|---|
| Flotación en bucle, *breathing*, parallax | *"La flotación constante se lee como **amateur**"* — el movimiento sostenido es **lumínico, no posicional** |
| Glassmorphism, paneles con blur | **Prohibido.** *"Pxsol intentionally avoids glassmorphism panels"* |
| Gradientes vivos, blobs animados | **Cero keyframes** en fondos, degradés, blobs y velos |
| Glow generalizado | Un solo uso sancionado: blobs difusos detrás de secciones navy |
| Paletas azul/violeta frías | *"avoids tech-bro gradients and cool blue/violet palettes"* |
| Reveals por scroll en todo | Entrada escalonada y después **quietud absoluta** |

Una landing hecha dejando ganar a la skill se ve bien **de forma genérica**, y no se ve como
Pxsol. Es exactamente el tipo de pieza que vuelve de revisión.

**Ante la duda, gana `tokens.md`.** Y si el choque es de fondo —la técnica que propone la skill no
se puede hacer sin romper una prohibición— eso **se avisa**, no se resuelve por cuenta propia.

---

## Montar un proyecto nuevo

### 1 · Repo propio

El proyecto **no** va adentro de este repo. Va en su propio directorio, con su propio git y su
propio `CLAUDE.md`, que describe **esa pieza**: guion, timings, entregables, decisiones.

### 2 · Acceso al sistema

```
/add-dir <ruta a sistema-pxsol>
```

Así el sistema queda legible desde el proyecto **sin copiar nada**. Copiar tokens o pantallas al
proyecto es lo que hace que queden viejos.

La skill personal `pxsol-diseno` avisa sola cuando un pedido involucra diseño o motion de Pxsol, y
pide este `/add-dir` si el repo no es accesible.

### 3 · Skills de técnica, según el proyecto

Se instalan **en el repo del proyecto**, no acá:

```bash
npx skills add <owner/repo>
```

Baja las skills a `.claude/skills/` y escribe `skills-lock.json` con el hash de cada una.
**`.claude/skills/` va en `.gitignore`; el lock **sí** se versiona** — el repo declara de qué
depende sin arrastrar el contenido.

Precedente en `pxsol-hotelga-tv`: 12 skills de `remotion-dev/skills` instaladas así.

Qué instalar según el tipo de pieza:

| Proyecto | Técnica que conviene sumar |
|---|---|
| **Video con pantallas y motion** | Remotion (`remotion-dev/skills`) — composición, render, captions, studio |
| **Landing** | la librería de animación que se elija (GSAP, Motion, etc.) + frontend/accesibilidad |
| **Placa o carrusel** | normalmente ninguna: se resuelve con el playbook y Figma |

### 4 · Antes de la primera línea de animación

- Leer `sistema/tokens.md`, **incluida §4b** si la pieza es web.
- Revisar **§6**: si el trabajo toca un conflicto abierto, **preguntar, no elegir**.
- Revisar **§4b.3** si es web: ahí está lo que el sistema todavía no cubre.
- Consultar `pantallas/INVENTARIO.md` antes de recrear cualquier pantalla de producto.

---

## Qué vuelve al sistema, y qué no

**Vuelve acá** —porque sirve a todos los proyectos—:

- Pantallas nuevas de producto (con su fila en el inventario).
- Assets de marca nuevos: logos, íconos, tipografías.
- Referencias visuales, con quién las eligió y para qué.
- **Reglas de diseño o motion que se descubran trabajando**, y las decisiones que cierren un
  conflicto de §6.

**Se queda en el proyecto:**

- Guiones, timings, duraciones y entregables de esa pieza.
- Capturas específicas de un cliente o campaña.
- Código, componentes y configuración de build.

---

## Técnica probada: video de producto con pantallas del PMS (23/09/2026)

Salió de `../videos-pms-comercial/` (en este repo) (5 videos comerciales del PMS, aprobados).
Para el próximo video con pantallas, **copiar de ahí** en vez de rearmar:

- **Capturas reales, no recreaciones.** `scripts/cap.mjs` maneja el `11 Navegador PMS` con clics
  de verdad por el protocolo de DevTools (servir `/pantallas` por HTTP) y saca PNG a 2x más los
  rectángulos de cada botón clickeado — el cursor del video va exacto al elemento.
- **Cámara:** encuadre por paso en px de UI; se mueve sólo al empezar un paso (36 f, ease-in-out)
  y queda quieta. Se interpola el **rectángulo visible** en línea recta — interpolar centro y zoom
  por separado produce un «amague» que se marcó.
- **Límite de ventana continuo** (el borde no entra si la ventana es más grande que el cuadro, no
  se sale si es más chica). Un límite de un solo lado salta ~400 px en un frame al cruzar 1×.
- **Avisos del PMS (toasts):** están pegados abajo — el subtítulo los tapa si no se sube el encuadre.
- **Render por tramos** y unión **re-codificada** con `setpts=N/30/TB`: con `-c copy` quedan
  huecos de ~50 ms por tramo (el audio mudo de cada tramo es más largo que el video).
- **Medir antes de entregar:** `scripts/medir.py` detecta picos aislados de diferencia entre frames.
- **Placa de cierre aprobada:** logo Pxsol grande arriba, frase (Light + énfasis en itálica) y
  resalte «Hablá con tu asesor comercial.» — los tres agrupados y centrados, no repartidos.
- **Subtítulo = caja de resalte** grafito con texto blanco, abajo, y nunca sobre un toast.
- **Nombres de entrega:** `PXSOL PMS <Video>-16x9.mp4` / `-1x1.mp4`.

### Fotos de situaciones junto a la interfaz (aprobado, 23/09/2026: «muy finos»)

Cuando un brief pide «personas cobrando», «productos del hotel», etc. Receta probada en
`../videos-pms-comercial/` (`src/fotos.tsx`, versión «situaciones y personas»):

- **Origen de las fotos:** Pxsol casi no tiene fotos reales de personas. Diseño las genera con
  IA (prompts en `../videos-pms-comercial/docs/PROMPTS-FOTOS.md`) y las recorta en Photoroom.
  Pedir: en acción y sin mirar a cámara, manos ocupadas, luz cálida desde el mismo lado,
  ropa sobria sin rojo, sin logos ni pantallas legibles.
- **Una foto por paso, en el paso donde la pantalla resuelve esa situación.** Criterio de
  «que el hotelero entienda mejor». No se agregan pasos: los tiempos no cambian.
- **Siempre en tarjeta** (radio 26, sombra ink, sin hairline), nunca a sangre. 4:5 para una
  persona, 3:2 para manos o escenas. Con recorte alineado, **la persona rompe el borde
  superior** de la tarjeta — da profundidad sin decoración.
- **La interfaz se corre al otro lado** y la ventana se recorta en el borde natural del bloque
  que muestra el paso, con esquinas redondeadas y fundido con el reencuadre. La foto nunca
  queda encima de la interfaz.
- **En cuadrado:** interfaz arriba, foto abajo, sin romper el borde.
- Entra, queda quieta, se va. El cursor se aparta durante esos pasos.
