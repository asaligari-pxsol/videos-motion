# Carrusel «Lo que lanzamos en 2026» (Pxsol hoteles)

Diseño aprobado por Aldana el 22/12/2026. El motion se agregó ese mismo día, después de la aprobación. IG, Facebook y LinkedIn.

- **Figma:** archivo `Uw8Q1rKMBZSccxfaq0WvzG`, sección `14057:2`. 9 placas de 1440×1800 y una comodín (`14057:48`) para una novedad de último momento, que va entre la 8 y la 9.
- **Archivos de esta carpeta:** los MP4 son **referencias en baja** (no se publican). Los finales salen de Figma a 1080 de ancho y pasan a BT.709.
- **Duración:** 8 s por placa, en loop.

| Placa | Qué se mueve |
|---|---|
| 1 Portada | El carro de equipaje rueda y vuelve |
| 2 Pxsol IA | El chat se escribe solo |
| 3 PXSOL Pay | Se elige el medio de pago y se confirma |
| 4 Nuevo PMS | El cursor recorre buscador, aplicaciones y cobro |
| 5 Visibilidad | Onda en el pin del mapa; laten los logos |
| 6 Motor | Sube el segundo celular |
| 7 Grupos y Eventos | Entra la luz del atardecer |
| 8 RMS | Crecen las barras y se dibuja la tarifa |
| 9 Cierre | Llega el carro con el regalo |
| Comodín | El celular sale de la caja |

## Técnica

- Motion nativo de Figma (keyframes manuales). Entradas `cubic-bezier(.16,1,.3,1)`, salidas `(.7,0,.84,0)`, recorridos `(.65,0,.35,1)`.
- El titular está siempre visible y quieto. Lo que cruza entre dos placas (la billetera, 3 y 4) no se mueve.
- Chat y botones: pantalla base vacía y cada pieza como PNG a 3x encima, en su posición exacta.
- Luz: la misma foto con otra luz como capa superior, sólo opacidad. La foto no se mueve.
- Celular que sale de la caja: caja completa atrás, celular dentro de un frame con recorte, frente de la caja adelante.
