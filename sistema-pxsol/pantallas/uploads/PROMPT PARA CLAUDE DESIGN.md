# Actualizar el PMS Pxsol Hoteles — pantallas que faltan

Pegá esto en el proyecto **PMS Pxsol Hoteles** de Claude Design, junto con las imágenes de la
carpeta **«Referencias del video»**.

---

## Prompt

Actualizá `11 Navegador PMS` para que estos estados existan de verdad dentro de la app, con
clics que funcionen. **Transcribí de las capturas del PMS real** (links abajo), no inventes.
Las imágenes de referencia muestran cómo quedaron recreadas en el video comercial: sirven para
ver el resultado esperado dentro del cromo de este proyecto, pero **la fuente es la captura real**.
Mantené los datos del hotel demo (Hotel Internacional, huéspedes ficticios, ARS).

### A · Plano de ocupación

1. **Botón «Ver» → desplegar datos del día.** Al tocarlo, pasa a «Ocultar» (ícono ojo) y bajo
   Hab. libres / Categorías libres aparecen: Sin asignar · Huéspedes · Ingresos (verde) ·
   Salidas (rojo) · una fila por categoría con «libres/total» (CLASICA, SUITE, SUPERIOR) ·
   Ocupación %. Cada fila con su pin a la derecha. Ref.: `01`.
   Real: https://jam.dev/c/a02896d6-6e0a-4a72-b1ca-632ed6717023

2. **Pincel de cada habitación → modal «Editar habitación».** Número y categoría, «Estado de
   housekeeping» (desplegable: Sucia · Limpia · Limpia e inspeccionada · Bloqueada por
   mantenimiento · Fuera de servicio · Sin definir, cada uno con su ícono de color), «Cambio de
   sábanas pendiente» con checkbox, «Distribución de camas configurada» (dobles, individuales,
   cunas con − / +), «Observaciones» y Cancelar / Guardar. Ref.: `02`.
   Real: https://jam.dev/c/78c1586b-8da4-43ed-abbf-b5a3cf55cec1 ·
   estados: https://jam.dev/c/a8655a73-18b5-4b9b-bdab-8a8284e8c764

3. **Ruedita de configuración → modal «Configuración»** con pestañas General · Datos · Detalles
   · Días festivos. Ref.: `03`, `04`.
   - **General** (Afecta a todo el hotel): color de cada instancia y del texto de la pastilla —
     Nueva, Confirmada, Arribos, In House, Salidas, Finalizada, No Shows, Sin asignar, Fines de
     semana, Hoy. Real: https://jam.dev/c/d5e57562-e867-4626-8431-0a3d540ac98d
   - **Datos** (Solo afecta a tu usuario): toggles de qué filas muestra «Ver» y «Días que muestra
     el plano al abrir». Real: https://jam.dev/c/c39b3420-3db9-4f04-9cc4-08ddf5a8fdf2
   - **Detalles**: tamaño de celdas, forma y nombre de la pastilla, orden del nombre, íconos.
     Real: https://jam.dev/c/a5d9d7ba-a759-4475-8b97-1bac356c4cb3
   - **Días festivos** (Afecta a todo el hotel): año, filtro, «Sincronizar año», «Agregar
     festivo», tabla Fecha · Nombre · Tipo · Acciones. Real: https://jam.dev/c/2447ea7c-b224-43c4-9842-18fc09981164

4. **Días de evento pintados en el plano**: los días cargados como festivo/evento se ven con su
   color en la cabecera y la columna. Ref.: `05`.

5. **Arrastrar una reserva** de una habitación a otra (drag & drop) conservando las fechas.
   Ref.: `06` (Arce Julieta de la 107 a la 104).

6. **Filtros del plano** con su desplegable real: Categorías (CLASICA, SUITE, SUPERIOR, Sin
   categoría), Pisos (PB, Piso 1…8), Limpieza (los 6 estados de housekeeping).
   Real: https://jam.dev/c/20774a43-d406-4ee7-84c7-8a4574e09805 ·
   https://jam.dev/c/d898d34e-8f09-4df7-8441-4ec940e10537

### B · Reserva

7. **Clic en una reserva del plano → panel lateral «Reserva #…»**: botón «Ir a la reserva»,
   atajo de doble clic, Titular (nombre, nacionalidad), Reserva (ingreso, salida, noches,
   huéspedes, total, pagado, impago en rojo), Notas. Ref.: `07`.
   Real: https://jam.dev/c/57aa8ec8-2956-4225-be02-53b7413211a3

8. **Ficha completa de la reserva**: cabecera con acciones (editar, mail, calculadora,
   documento, like, WhatsApp, más) y selector de estado; chips (instancia, número, canal);
   nombre y número; Datos de la reserva; Notas; Pago y Facturación (Recalcular reserva, total,
   pagado, pendiente de pagar/facturar, Solicitar cobro, Cobrar reserva); pestañas Historial ·
   Presupuestos · Habitaciones y Huéspedes · Archivos · Pagos · Facturación · Tareas ·
   Programados · Fusionar · Registro · Avanzado. Ref.: `08`.
   Real (video): https://jam.dev/c/513d1fc9-e7a1-48ca-a8b7-b1b17e0c0fae

9. **Evento «Web Check In» en el Historial** con la ficha de cada huésped (nombre, país,
   provincia, ciudad, domicilio, fecha de nacimiento, tipo y número de documento). Ref.: `09`.
   Real (video): https://jam.dev/c/93f68764-f7d3-4bb4-8190-ceec48398cfb (segundo 19)

### C · Web Check-in

10. **Pantalla «Webcheckin»** (Operaciones → Web Check-In): «Web Check-In de Hoy» Pendientes y
    Completos con VER TODO, y «Configuración Avanzada». La configuración tiene pestañas Campos
    del formulario · Ficha de Web Check-In · Políticas y Notificaciones, con las secciones Datos
    personales, Dirección y contacto, Información del viaje y Avanzado. Ref.: `10`.
    Real: https://jam.dev/c/6e93cf39-8a30-4df9-a6eb-18c50aa6047e y el video de arriba.

11. **Vista del huésped (celular)** — ⚠️ **no hay captura real**. En el video se recreó con los
    campos de la «Ficha de Web Check-In». Si producto tiene la pantalla, reemplazarla.

### D · Recreada sin captura (confirmar)

12. **Ajustes automáticos de reservas** — ⚠️ recreada en el video sin captura (ref. `11`),
    aprobada por producto como idea. Si existe la pantalla real, transcribirla.

---

**Al exportar**, mandá el zip como siempre: se copia tal cual al repo de diseño y se actualiza
el inventario.
