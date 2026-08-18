/**
 * Pantallas del PMS, transpiladas de `assets/claude-design/01 PMS.dc.html`.
 *
 * Tres regiones, importables por separado — así lo declara el `.dc` con sus
 * `data-component` / `data-screen-label`:
 *
 * | Región | Componente | Lienzo nativo |
 * |---|---|---|
 * | 01.A | `PmsScreenFull` | 1920×1000 · Panel de Bienvenida |
 * | 01.B | `PmsOccupancyPlan` | 1920×1000 · Plano de Ocupación |
 * | 01.C | `PmsModuleCard` | 720 de ancho · tarjeta retrato |
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1). Se animan desde afuera, con los
 * `data-anim` de `docs/08-ganchos.md`.
 */
export { PmsScreenFull } from "./PmsScreenFull";
export { PmsOccupancyPlan } from "./PmsOccupancyPlan";
export { PmsModuleCard } from "./PmsModuleCard";
export type { ModuleRow } from "./PmsModuleCard";
