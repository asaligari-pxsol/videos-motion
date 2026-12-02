# Portadas de destacadas de Instagram — foto + ícono elevado

Receta aprobada el 27/10/2026 (VR orgánicos v2). Las anteriores se rechazaron por «muy
íconos»: un círculo verde con un ícono sobre un fondo liso no dice nada de la marca.

El criterio: *«donde va la línea va el ojo»*.

⚠️ **Es una receta de Pxsol Vacation Rentals (PXVR):** verde jade y aro de vidrio. En **Pxsol
hoteles el glassmorphism está prohibido** (`tokens.md`). Ahí se usa la misma idea —foto cuyas
líneas llevan al centro, velo y disco blanco elevado con sombras en capas—, **sin el aro de
vidrio**, con sombra tintada en ink `#000017` y el ícono en Grafito o rojo de acento según
`tokens.md`. En otras submarcas, ver sus reglas (`VACATION-RENTALS.md`, `AGENCIAS.md`, `RACIMO.md`).

## La receta

1. **Una foto real de la campaña por destacada, que tenga que ver con el tema.** En VR:

   | Destacada | Foto | Ícono |
   |---|---|---|
   | PARA QUIÉN | fachada del edificio | edificio |
   | QUÉ HACE | departamento | check |
   | CÓMO FUNCIONA | pasillo de la posada | llave |
   | DUEÑOS | la casa | personas |
   | DEMO | las cabañas (la misma foto que su story) | calendario |

2. **La foto se elige por sus líneas.** Fugas, simetría, un pasillo o un camino tienen que terminar
   **en el centro, donde va el ícono**. Si una foto no tiene líneas que lleven al centro, se
   descarta o se reencuadra. Vale también, en general, para cualquier elemento sobre una foto:
   va donde convergen sus líneas.

3. **Velo suave** #0A2624: 22 % parejo más un radial que oscurece los bordes (0 en el centro, 45 %
   en los bordes). La foto acompaña y no compite.

4. **Ícono elevado** (en 1080×1920):
   - **Aro de vidrio** de 580 px: blanco al 18 %, borde blanco al 35 % y background blur de 40.
   - **Disco blanco** de 450 px centrado en (540, 960), con **tres sombras en capas**:
     2/5 al 10 %, 12/26 al 16 % y 32/72 al 24 % (color #0A2624).
   - **Ícono Lucide** en verde de marca #10534B, de 236 px. Para escalarlo se usa `rescale`, no
     `resize` (que deja los vectores fuera de lugar).

5. **Probarlo al tamaño real:** se recorta el círculo central de 1080 px y se mira a 154 y a 77 px.
   Con el disco de 400 px el ícono no se leía a 77; con 450 se lee y la foto sigue viéndose.

6. Todo centrado y derecho, sin rotar. Las portadas de destacadas van **en PNG, sin motion**.

## Por qué funciona

El ícono solo es «muy ícono». La foto trae el mundo del producto, el disco elevado sostiene la
lectura en 77 px y las líneas de la foto llevan el ojo al ícono sin esfuerzo.
