// Vitrina del PWA de FITPAR (05/10/2026): la pantalla de cada producto en movimiento, dentro del
// marco del PWA. El texto ya está en la columna de al lado, así que acá va SÓLO la interfaz:
// sin portada ni cierre, sin subtítulo, sin rótulo de sección, sin titular, sin fotos y sin las
// piezas que ocupan un costado. Quedan la cámara, el cursor, las transiciones de UI y las piezas
// pegadas a la interfaz (el arrastre de una reserva, la alerta de stock).
// Es un loop: el último paso vuelve al primer estado, así el corte del loop no se ve.
import { Paso, Video } from "./guion";
import { GENERAL } from "./videos";
import { CHANNEL } from "./productos/channel";
import { CRM } from "./productos/crm";
import { WEBADS } from "./productos/web";
import { RMS } from "./productos/rms";

/** Donde el cursor descansa antes de su primer destino (motor.tsx, `Cursor`). */
const CUR_REPOSO: [number, number] = [1500, 760];

export const aVitrina = (v: Video): Video => {
  const pasos: Paso[] = v.pasos
    .filter((p) => !p.placa)
    .map((p) => {
      const { sub, seccion, tit, foto, ...q } = p;
      const costado = q.lado === "izq" || q.lado === "der";
      return { ...q, lado: "todo", pieza: costado ? undefined : q.pieza };
    });
  const primero = pasos[0];
  // Vuelta al primer estado: fundido de UI + reencuadre + cursor a su lugar de reposo.
  pasos.push({ img: primero.img, cam: primero.cam ?? "full", trans: "fade", dur: 54, cur: CUR_REPOSO, curAt: 40 });
  return { ...v, id: `${v.id}-vitrina`, pasos, subEnPantalla: false };
};

/** Producto del PWA → video. El nombre es el `id` de la sección del PWA. */
export const VITRINA: Record<string, Video> = {
  pms: aVitrina(GENERAL),
  "channel-manager": aVitrina(CHANNEL),
  crm: aVitrina(CRM),
  "sitio-web": aVitrina(WEBADS),
  rms: aVitrina(RMS),
};
