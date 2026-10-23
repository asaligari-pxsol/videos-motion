// Videos de producto (30/09/2026): el CRM (producto del mes) y un corto por producto.
import { Video } from "../guion";
import { CRM } from "./crm";
import { MOTOR } from "./motor";
import { CHANNEL } from "./channel";
import { ERPPOS } from "./erppos";
import { RMS } from "./rms";
import { HUESPED } from "./huesped";
import { PXSOLIA } from "./pxsolia";
import { WEBADS } from "./web";
import { MOTOR_HUESPED, MOTOR_PROMOS, MOTOR_TEASER } from "./motorserie";
export const PRODUCTOS: Video[] = [CRM, MOTOR, CHANNEL, RMS, HUESPED, PXSOLIA, WEBADS, ERPPOS, MOTOR_HUESPED, MOTOR_PROMOS, MOTOR_TEASER];
