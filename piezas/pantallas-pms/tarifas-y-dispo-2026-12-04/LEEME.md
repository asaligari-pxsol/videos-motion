# Tarifas y Disponibilidad nueva (Channel Manager) · pantallas reales del PMS

**Qué es:** la app nueva de Tarifas y Disponibilidad del Channel Manager, con el editor masivo de 4 pasos. Está en producción desde el 30/11/2026. Se capturó el 04/12/2026 de la cuenta demo, sin guardar nada: el editor se recorrió vacío y se cerró con «Cerrar sin guardar».

**Para qué se usa:** cualquier placa, mail, brochure, landing o video que muestre esta pantalla. Las capturas de esta carpeta reemplazan a las de la versión vieja de Tarifas y Disponibilidad y al mock que se usaba hasta octubre.

> **Regla: no se inventa nada.** No se maquetan pantallas nuevas, no se agregan columnas, botones ni estados, y no se cambian textos. Si hace falta otra vista, se captura del PMS con la herramienta (ver abajo).

## Archivos

| Archivo | Pantalla | Nodo vector en Figma |
|---|---|---|
| `00-grilla.png` | Grilla de tarifas y disponibilidad | `2944:20` |
| `01-edicion-masiva-fechas.png` | Edición masiva · 1 Fechas | `2946:20` |
| `02-edicion-masiva-tarifas.png` | Edición masiva · 2 Tarifas | `2948:20` |
| `03-edicion-masiva-restricciones.png` | Edición masiva · 3 Restricciones | `2949:20` |
| `04-edicion-masiva-revisar.png` | Edición masiva · 4 Revisar (vacío) | `2950:20` |

- **PNG:** 3072×1484 px (2x de una vista de 1536×742), RGB con perfil sRGB.
- **Vector, con texto vivo:** Figma PRODUCTOS, página ✅CHANNEL MANAGER, sección «PMS REAL · Tarifas y Disponibilidad» (`2954:2`). Es la fuente para escalar sin perder nitidez: clonar el frame, `rescale(k)` y recortarlo dentro del marco de la pieza con `clipsContent`.

## Tipografía y color

Son los del PMS, sin tocar: **Public Sans** (pesos 400 a 700), íconos MDI, rojo de acción del botón «Editar» y los colores de estado de la grilla (verde abierta, rojo cerrada, rosa cerrada por la categoría, naranja sin inventario o sin precio). No se recolorean.

## Anonimizado

El hotel aparece como «Hotel Los Álamos», el usuario como «Laura Gómez» y el avatar es un círculo liso. Precios y cupos son los de la demo +9 %. No queda ningún dato real.

## Textos de la pantalla, tal como están en el PMS

- **Barra:** Categorías · Planes tarifarios · Tarifa y dispo · Actualizar · Sincronizar masivamente · Actualizar disponibilidad · Pantalla completa · ⋯ (Excel/CSV, imprimir) · botón rojo **Editar**, que abre la edición masiva. Arriba está el botón **«Versión anterior»**.
- **Referencias:** Abierta · Cerrada / Parada de venta · Cerrada por la categoría · Sin inventario o sin precio · Vinculada · Evento · Restricción (triangulito en la esquina de la celda) · Ver todas.
- **Grilla:** una columna por día y una barra de estado por día. Las filas van por categoría › plan › cantidad de personas, más «Categorías libres totales» e «Inventario» con candado.
- **Edición masiva, 4 pasos:**
  1. Fechas: rango principal, días de la semana y «Agregar rangos».
  2. Tarifas: Escenarios (opcional), Categorías y Planes, «Cargar precios como Nominal / Porcentual», Estado, Inventario y Tarifa.
  3. Restricciones: cerrada para llegada, cerrada para salida, estadía mínima, estadía máxima, temporada alta y política.
  4. Revisar.

  Los botones son «Continuar» y «Revisar y guardar».

**Copy oficial de la novedad** (publicado en el PMS el 30/11): «La rehicimos desde cero: más rápida, más clara y con un diseño parecido al que ya usás en los canales». Se activa con «Probar la nueva versión» y se vuelve con «Versión anterior». Por ahora está disponible solo para hoteles con motor de reservas v8, así que las piezas tienen que aclararlo.

## En motion

- Las pantallas entran enteras o recortadas, nunca encimadas.
- Ningún borde de toma corta texto.
- El zoom va sobre el vector, no sobre el PNG.

Estas reglas son las de video inmersivo de `sistema-pxsol/sistema/`.

## Qué NO se puede hacer

- Deformar, recolorear, borrar o agregar elementos.
- Mezclar estas pantallas con las de la versión vieja en la misma pieza.
- Usar capturas crudas sin anonimizar.
- Agrandar el PNG por encima de 2x: si hace falta más, se usa el vector.

## Cómo se regenera

Con `sistema-pxsol/herramientas/pms-a-figma-vector/` (DOM del PMS → Figma en vector, anonimizado). La sesión del PMS la abre la persona en Chrome, y la herramienta solo lee la pantalla.

Aprobado por Aldana el 04/12/2026.
