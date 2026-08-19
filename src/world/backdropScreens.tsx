import { PmsScreenFull } from "../screens/pms/PmsScreenFull";
import { AgentesWizardScreen } from "../screens/agentes/AgentesWizardScreen";

/**
 * **De qué pantalla sale el fondo desenfocado de cada producto.**
 *
 * ## Por qué las pantallas del repo y no las capturas
 *
 * Hasta el 18 ago 2026 el fondo eran tres JPG de `assets/capturas/` con el
 * desenfoque horneado. Funcionaba mientras el desenfoque era puré. Al bajarlo a
 * 6-8px y agrandar el fondo —lo que se pidió el 19— **se vuelve legible lo
 * que antes no se leía**, y ahí aparece el problema: las tres capturas tienen la
 * *foto de perfil de una persona real* en el topbar y un "Hola, <nombre>".
 *
 * `AppShell.tsx` ya había resuelto exactamente eso, y al revés:
 *
 * > *"En la captura real acá hay la foto de perfil de una persona. Regla dura
 * > #3: va un avatar de iniciales, nunca la foto."*
 *
 * Poner la foto de vuelta por la puerta de atrás, en una capa de fondo, sería la
 * misma decisión tomada dos veces con resultados opuestos. Así que el fondo sale
 * de las **pantallas transpiladas del repo**, que además ganan por tres lados:
 *
 * | | Capturas JPG | Pantallas del repo |
 * |---|---|---|
 * | Datos | Reales | `demo.ts`, ficticios |
 * | Escala | Rasterizada a 1080px | Vectorial: nítida a cualquier zoom |
 * | Cobertura | 3 planos de 1 producto | Los ocho |
 *
 * El tercero es el que importa a futuro: no hay que esperar que lleguen capturas
 * de los otros siete productos.
 *
 * ## `PmsScreenFull` es el fondo por defecto, y no es una concesión
 *
 * El chrome de Pxsol es idéntico en los ocho productos —lo dice `AppShell.tsx` y
 * lo confirman las capturas—, así que lo que el fondo tiene que aportar (*"que se
 * lea que es una pantalla de Pxsol: el sidebar oscuro, las tablas, los
 * bloques"*) lo aporta cualquiera de ellas. `PmsScreenFull` es la más **densa**
 * que tiene el repo: rail oscuro, topbar, tres columnas de tarjetas, dos tablas
 * y una barra de progreso. Desenfocada y recortada a un fragmento, es
 * exactamente "una pantalla de Pxsol detrás".
 */

/** El lienzo nativo de todas las pantallas transpiladas del `.dc`. */
export const NATIVE_W = 1920;
export const NATIVE_H = 1000;

export type BackdropScreen = {
  readonly Screen: React.FC;
  /**
   * Dónde mira el fragmento, como fracción del ancho nativo.
   *
   * Solo el eje X: ver `FOCUS_Y` en `Backdrop.tsx` — en vertical la fuente es
   * apaisada y el cuadro es vertical, así que no hay margen para elegir. Y el
   * valor lo recorta la cobertura (`FOCUS_X_MIN`), así que no se puede pedir un
   * fragmento tan al borde que destape la fuente.
   *
   * ## Se apunta al CONTENIDO, no al rail
   *
   * Contraintuitivo, y medido contra un still. Diseño nombró *"el sidebar oscuro,
   * las tablas, los bloques"* como lo que hace reconocible una pantalla de Pxsol,
   * y la primera versión de estos números apuntaba al rail. Se veía peor: a 2,5× y
   * con `blur(7px)` el rail es **una banda oscura plana**, sin textura, y ocupaba
   * la mitad del cuadro.
   *
   * Lo que hace que un fondo se lea como una app es la densidad: tarjetas, filas,
   * chips, un gráfico. Así que el foco va al primer bloque de contenido, donde
   * está toda esa textura.
   */
  readonly focusX: number;
};

// El foco cae sobre la primera columna de tarjetas del PMS, que es su parte más
// densa: la barra de "Nivel de Usabilidad" al 75 % y la tabla de arribos y salidas
// con sus filas. 0,26 del ancho nativo son los 500 px donde vive todo eso.
const DEFAULT: BackdropScreen = { Screen: PmsScreenFull, focusX: 0.26 };

/**
 * Los productos que tienen una pantalla propia transpilada a tamaño completo.
 *
 * Se agrega una fila por producto a medida que sus `.dc` se transpilan a
 * pantalla completa; los que no están usan `DEFAULT`, que es válido por el
 * argumento del chrome compartido de arriba.
 */
const BY_NODE: Readonly<Record<string, BackdropScreen>> = {
  // El modal de "Editar agente" ocupa el tercio central y es la parte más densa que
  // tiene el repo. El foco va sobre su **mitad izquierda** —la tarjeta del agente, las
  // pestañas y el campo con foco— y no sobre la derecha.
  //
  // El motivo se vio en un still: a la derecha está la fila de **colores de pelo**, y
  // seis círculos saturados grandes en el borde de abajo del cuadro son exactamente la
  // decoración que prohíbe §2a de CLAUDE.md. `SATURATION` los apaga a medias; sacarlos
  // de cuadro los apaga del todo, y de paso el fragmento cae sobre contenido con más
  // textura de interfaz.
  "p8-agentes": { Screen: AgentesWizardScreen, focusX: 0.28 },
};

export const backdropScreenFor = (node: string): BackdropScreen =>
  BY_NODE[node] ?? DEFAULT;
