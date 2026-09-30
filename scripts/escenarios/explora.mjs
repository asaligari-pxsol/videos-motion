// Exploración de los menús del 11 (30/09): qué ofrece cada ítem del rail.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (t) => ["click", { contains: t, maxX: 112 }];
const ITEMS = ["CRM", "Reservas", "Operaci", "Marketing", "Adminis", "Servicios", "RMS", "Huesped", "Pxsol IA", "Hotel Ads"];
export const ESCENARIOS = {
  explora30: ITEMS.flatMap((t, i) => [["abrir", PMS], rail(t), ["shot", `m${i}`]]),
};
