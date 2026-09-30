import { Rect, s, Video } from "../guion";
import { CAJON, cierre, FLY, intro, Rects, VISTA } from "./comun";
import cap from "../../public/cap/rms.json";
// Pantallas reales del 11 (rmspuesta, rmsdiario, rmsgrilla, rmsreglas, rmscomp, rmspresu,
// rmsconfig, rmsagente, rmsplanes). ⚠️ Recreados encima (scripts/recreadas/rms.mjs): aceptar y
// corregir en la grilla, el cajón Nueva regla y la regla creada, la edición del techo en
// Configuración y el cajón Configurar agente.

const R = cap.rects as Rects;
const RAIL = R.railRms;
const FILAS: Rect = { x: 140, y: 100, w: 1760, h: 330 };
const FILAS_SQ: Rect = { x: 960, y: 100, w: 940, h: 330 };

// ─────────────────────────────────────────────────────────────────────────────
// RMS (~1:40 · 16:9 y 1:1)
// ─────────────────────────────────────────────────────────────────────────────
export const RMS: Video = {
  id: "RMS", titulo: "RMS · Revenue",
  pasos: [
    intro("RMS", "Tu tarifa,", "con datos de verdad.", [{ img: "rms-grilla", r: VISTA }, { img: "rms-presu", r: VISTA }]),
    { img: "rms-inicio", cam: "full", dur: s(3.8), sub: "El RMS de Pxsol te sugiere la tarifa de cada día. Vos decidís.", cur: RAIL, click: true },
    { img: "rms-fly", cam: FLY, dur: s(2.2), cur: R.fly0, click: true },
    // Puesta en marcha
    { img: "rms-puesta", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 820 }, dur: s(5), sub: "Arrancás con una puesta en marcha guiada: PMS, competencia, categorías y presupuesto.", cur: RAIL, click: true },
    { img: "rms-flyPuesta", cam: FLY, dur: s(2.2), cur: R.fly1, click: true },
    // Diario
    { img: "rms-diario", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 800 }, dur: s(5), sub: "En el Diario ves ocupación, ADR, RevPAR y cómo venís contra el año pasado.", cur: RAIL, click: true },
    { img: "rms-flyDiario", cam: FLY, dur: s(2.2), cur: R.fly2, click: true },
    // Grilla de decisión: aceptar y corregir
    { img: "rms-grilla", cam: "full", camSq: { x: 900, y: 88, w: 1000, h: 560 }, dur: s(5.2), sub: "La grilla de decisión te muestra, día por día, la tarifa sugerida frente a la tuya." },
    { img: "rms-grilla", cam: FILAS, camSq: FILAS_SQ, dur: s(3.2), sub: "La aceptás con un clic…", cur: R.up1, click: true },
    { img: "rms-aceptada", dur: s(4.2), sub: "…y se escribe en tu PMS y se sincroniza a tus canales.", cur: R.sug2, click: true },
    { img: "rms-editando", dur: s(3.5), sub: "O la corregís, si sabés algo que el sistema no ve.", cur: R.okEdit, click: true },
    { img: "rms-corregida", dur: s(4), sub: "Se aplica tu tarifa y queda registrada para el agente.", cur: RAIL, click: true },
    { img: "rms-flyGrilla", cam: FLY, dur: s(2.2), cur: R.fly3, click: true },
    // Reglas
    { img: "rms-reglas", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 640 }, dur: s(4.5), sub: "Con las reglas, la tarifa se ajusta sola: ocupación, anticipación y eventos.", cur: R.btnNuevaRegla, click: true },
    { img: "rms-reglaLlena", trans: { panel: CAJON }, cam: CAJON, dur: s(5.5), sub: "¿Se viene un congreso? Cargás las fechas y cuánto sube, siempre dentro de tus límites.", cur: R.btnCrear, click: true },
    { img: "rms-reglaCreada", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 640 }, dur: s(3.8), sub: "Y la regla queda programada.", cur: RAIL, click: true },
    { img: "rms-flyReglas", cam: FLY, dur: s(2.2), cur: R.fly6, click: true },
    // Set competitivo
    { img: "rms-comp", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 640 }, dur: s(4.8), sub: "Tu set competitivo: los hoteles con los que comparás tu tarifa, todos los días.", cur: RAIL, click: true },
    { img: "rms-flyComp", cam: FLY, dur: s(2.2), cur: R.fly4, click: true },
    // Presupuesto
    { img: "rms-presu", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 800 }, dur: s(5), sub: "En Presupuesto cargás tus metas y ves mes a mes cómo venís con lo reservado.", cur: RAIL, click: true },
    { img: "rms-flyPresu", cam: FLY, dur: s(2.2), cur: R.fly7, click: true },
    // Configuración: piso y techo
    { img: "rms-config", cam: "full", camSq: { x: 900, y: 88, w: 1000, h: 640 }, dur: s(4.2), sub: "En Configuración definís el piso y el techo de cada categoría.", cur: R.techoSJ, click: true },
    { img: "rms-configEditando", trans: "corte", dur: s(3.2), sub: "Lo cambiás cuando quieras…", cur: R.btnGuardarCfg, click: true },
    { img: "rms-configGuardado", dur: s(3.8), sub: "…y la tarifa sugerida nunca sale de ese rango.", cur: RAIL, click: true },
    { img: "rms-flyConfig", cam: FLY, dur: s(2.2), cur: R.fly5, click: true },
    // Agente IA
    { img: "rms-agente", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 820 }, dur: s(4.8), sub: "El agente IA revisa tus noches y te propone ajustes con tus reglas.", cur: R.btnConfigAgente, click: true },
    { img: "rms-agenteCajon", trans: { panel: CAJON }, cam: CAJON, dur: s(5.8), sub: "Vos elegís si sugiere o aplica, en qué horario y hasta cuánto puede mover.", cur: R.btnGuardarAgente, click: true },
    { img: "rms-agente", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 820 }, dur: s(2.2), cur: RAIL, click: true },
    { img: "rms-flyAgente", cam: FLY, dur: s(2.2), cur: R.fly8, click: true },
    // Planes
    { img: "rms-planes", cam: "full", camSq: { x: 140, y: 88, w: 1000, h: 640 }, dur: s(4), sub: "Y elegís el plan que va con tu hotel." },
    cierre("Tu tarifa,", "con datos de verdad."),
  ],
};
