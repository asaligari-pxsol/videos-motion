import { AgenteWorkflow } from "../../screens/agentes";

/**
 * **Los planos de Agentes con pantalla real.**
 *
 * Las dos paradas de la rutina, que son **dos ventanas sobre la misma tarjeta**. Las otras
 * tres del beat —`team`, `chat` y `log`— siguen con su tile, las tres ya apaisadas y
 * **ninguna recortada**; sus medidas están más abajo en este mismo archivo.
 *
 * ⚠️ **Acá decía que `chat` y `log` «no tienen región transpilable», y era falso.** Las
 * dos son **una sola pieza del `.dc`**, la **04.B «Conversación con acción»**, que ya está
 * dibujada apaisada en dos columnas. El error vino de que `AgenteWizardModal.tsx` **se
 * rotula a sí mismo «04.B» y está transcrito de una captura, no del `.dc`**: el inventario
 * leyó ese encabezado y dio el número por ocupado. **«No hay transpilada» ≠ «no hay
 * fuente»** — antes de afirmar que algo no tiene fuente, abrir el `.dc` y buscar el
 * `data-screen-label`.
 *
 * ## La cuarta corrección al inventario
 *
 * El `PLAN-REFLOW-2COL.md` daba `RutinasList` como fuente de `routine-b`. **No lo es**:
 * `RutinasList` dibuja la **04.C**, la lista de rutinas, y los pasos del workflow son la
 * **04.D**, que no estaba transpilada. Se transpiló el 17 sep 2026 —`AgenteWorkflow`— y ahí
 * apareció lo de siempre: **en el `.dc` la pieza ya es apaisada** (`grid 130px 1fr`, el chip
 * de tipo a la izquierda y el título, el cuerpo y el dueño a la derecha) y el tile la
 * deshacía en una pila de 420.
 *
 * ## Una tarjeta, dos ventanas
 *
 * `AgenteRoutine` partía el workflow en dos piezas independientes con `from`/`to`: la 'a'
 * dibujaba su propia tarjeta con los pasos 0-2 y la 'b' otra con los 2-5. Acá **la tarjeta
 * es una sola** y cada parada encuadra su tramo:
 *
 * | | Ventana | Desde | Qué muestra |
 * |---|---|---|---|
 * | `routine-a` | 800 × 303 | y 0 | la tarjeta entera con sus dos primeros pasos |
 * | `routine-b` | 800 × 429 | **y 285** | los tres últimos y el pie de la tarjeta |
 *
 * Y eso hace que **el corte de cada una diga algo cierto**: la 'a' termina donde la tarjeta
 * termina —porque a esa altura del beat el workflow tiene dos pasos— y la 'b' entra por
 * arriba, cortada, que es la figura de *«esto sigue más arriba»*. Antes eran dos tarjetas
 * separadas, o sea dos veces la misma tarjeta con contenido distinto.
 *
 * ## La medición, y por qué 800
 *
 * Sobre `Screen-IA-04D-Workflow-1180`, variando `width` y `from`/`to`:
 *
 * | Ancho | pasos 2-5 |
 * |---|---|
 * | 1180 (`SCENE_WIDTH`) | 1180 × 395 · zoom 1,424 · **20,6 px** ✗ |
 * | 900 | 900 × 418 · zoom 1,867 · **27,1 px** ✗ |
 * | **800** | 800 × 463 · zoom 2,030 · **29,4 px** ✗ |
 *
 * ⚠️ **Las tres fallan, y ahí está el caso interesante:** angostar sube el zoom pero
 * **hace envolver el cuerpo**, y el alto crece. Entre 760 y 850 la pieza mide 463 fijo; a
 * 900 baja a 418 porque una línea deja de partirse. O sea que las dos palancas se pelean:
 * el ancho que da zoom suficiente es el que rompe el alto.
 *
 * Lo que lo resolvió no fue una palanca sino **dejar de cortar la tarjeta en dos**. Con la
 * tarjeta entera de 800 × 714 y una ventana por parada, el alto que cuenta es el del tramo
 * —303 y 429— y el zoom lo pasa a mandar el ancho: **2,1 en las dos, cuerpo 30,5 px.**
 *
 * Los altos salen de medir la tarjeta con 2, 3 y 5 pasos (303, 440 y 714 a 800 de ancho),
 * que da nodos de 211 y 351 px y el `gap: 20` del `.dc` entre cada par. El tercer nodo
 * arranca en `34 + 211 + 40` = **285**.
 */

/**
 * **04.A · El equipo, apaisado.** Ancho de la grilla de cuatro columnas del `.dc`.
 *
 * 840 es el mismo ancho que B1 le dio al `RailPlane`, así que las dos piezas apaisadas
 * del video comparten medida. `TEAM_H` va medido con `Region-Medida`, no calculado.
 */
export const TEAM_W = 840;

/** Medido con `Region-Medida` sobre la grilla de cuatro: 840×448. Techo 501. */
export const TEAM_H = 448;

/**
 * **Las dos piezas de la 04.B, al mismo ancho que `team`.** Altos medidos, no calculados.
 *
 * ⚠️ **Acá el ancho solo no alcanzó**, que es la lección de `routine-b` otra vez. A 840 la
 * conversación medía 554 y el log 594, las dos sobre el techo de 501: ensanchar desarma
 * parte del envoltorio pero no todo —tres de las seis burbujas siguen en dos líneas porque
 * el texto es largo— y el resto del alto lo ponen los espaciados, no el texto.
 *
 * Lo que bajó cada una, **sin perder una sola burbuja ni una sola fila**:
 * - `chat` 554 → 489: `gap` 12 → 8, padding de burbuja 13 → 10 y el margen del encabezado
 *   6 → 1.
 * - `log` 594 → 479: la chapa «Sin intervención humana» se sienta al lado del título en vez
 *   de debajo (−60), padding de fila 14 → 10 (−40) y `gap` 6 → 3.
 */
export const CHAT_W = 840;
export const CHAT_H = 489;
export const LOG_W = 840;
export const LOG_H = 479;

/** El ancho al que se renderiza la 04.D. Ver la tabla de arriba. */
const WORKFLOW_SCREEN_W = 800;

/** Dónde arranca el tercer nodo dentro de la tarjeta entera. Medido, no estimado. */
const ROUTINE_B_CROP_Y = 285;

export const ROUTINE_A_W = 800;
export const ROUTINE_A_H = 303;
export const ROUTINE_B_W = 800;
export const ROUTINE_B_H = 429;

/**
 * El cuerpo de la 04.D, sin escalar: el `body` de cada paso. A zoom 2,10 da **30,5 px**.
 * El título va en 18 y da 37,8.
 *
 * ⚠️ El chip de tipo —`DISPARADOR`, `CONDICIÓN`, `ACCIÓN`— va en 12 px y da 25,2, y el
 * nombre del dueño en 13 da 27,3. Es el mismo caso que los encabezados de la 05.D.
 */
export const ROUTINE_BODY = 14.5;

/**
 * El disparador y la condición: la tarjeta entera, con sus dos primeros pasos.
 *
 * `stepsIn` es el mismo prop que tenía el tile y hace lo mismo — los pasos entran en
 * cascada—, sólo que ahora la tarjeta que crece es la del `.dc`.
 */
export const RoutineAPlane: React.FC<{ readonly stepsIn?: number }> = ({ stepsIn }) => (
  <div style={{ width: ROUTINE_A_W, height: ROUTINE_A_H, overflow: "hidden" }}>
    <div style={{ width: WORKFLOW_SCREEN_W }}>
      <AgenteWorkflow width={WORKFLOW_SCREEN_W} stepsIn={stepsIn} />
    </div>
  </div>
);

/**
 * Las tres acciones: el tramo de abajo de la misma tarjeta.
 *
 * ⚠️ **`stepsIn` llega con los dos primeros pasos ya sumados.** La ventana empieza en 285,
 * o sea debajo de ellos: si la tarjeta no los dibujara, los tres de esta parada subirían
 * 285 px y la ventana quedaría vacía. Por eso `ProductNode` le pasa `2 + rampCount(…)` y no
 * `rampCount(…)` a secas.
 */
export const RoutineBPlane: React.FC<{ readonly stepsIn?: number }> = ({ stepsIn }) => (
  <div style={{ width: ROUTINE_B_W, height: ROUTINE_B_H, overflow: "hidden" }}>
    <div
      style={{
        width: WORKFLOW_SCREEN_W,
        transformOrigin: "0 0",
        transform: `translate(0px, ${-ROUTINE_B_CROP_Y}px)`,
      }}
    >
      <AgenteWorkflow width={WORKFLOW_SCREEN_W} stepsIn={stepsIn} />
    </div>
  </div>
);
