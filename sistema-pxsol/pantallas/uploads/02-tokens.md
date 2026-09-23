# Tokens de diseño

**Fuente única de verdad: Figma.** No transcribir a mano. Se extraen con el conector y se pegan acá.

Estado: **parcial.** Falta leer las variables del design system (el conector de Figma exige selección activa en la app).

## Design system

El sistema se llama **`DS Shadcn v1 - Pxsol`** — construido sobre shadcn/ui.

- Colección de variables `semantic.colors` sobre escala base **zinc** (el gris neutro por defecto de shadcn)
- Tokens de sidebar completos: `sidebar`, `sidebar-border`, `sidebar-accent`, `sidebar-accent-foreground`, `sidebar-foreground`, `sidebar-primary`, `sidebar-primary-foreground`, `sidebar-ring`
- Component set **Sidebar** (últ. update nov 2025)
- Otras librerías en el archivo: `BrandBook / Roomfares` (jul 2024) y `Wireframe KIT`

**Implicancia:** shadcn es React + Tailwind + variables CSS. Remotion es React. Las pantallas del video se construyen con las mismas primitivas del PMS real, no con una imitación.

## Color

| Token | Hex | Uso | Fuente |
|---|---|---|---|
| `brand/primary` | **#c41414** | Rojo de marca | `theme-color` de pxsol.com |
| `ai/blue` | — | Iconografía de IA | iconos `*-blue.svg` de la web |
| `ai/violet` | — | Iconografía de IA | iconos `*-violet.svg` de la web |
| `bg/light` | — | Fondo de los actos claros | pendiente |
| `bg/dark` | — | Fondo del bloque oscuro (beat 3) | pendiente |
| `text/primary` | — | Titulares | pendiente |
| `text/muted` | — | Palabras secundarias del ciclo | pendiente |

### Nota de dirección de arte — importante

La referencia de ClickUp usa gradientes magenta / violeta / naranja. **Esa paleta no se copia.** El brief pide tomar el 100% del *estilo de animación*: el ritmo, las transiciones, el tratamiento de las tarjetas, el grano, la perspectiva. La paleta es identidad, no animación.

Pxsol es **rojo #c41414** con una capa secundaria **azul / violeta** que la web ya usa para todo lo de IA. Ese es el gradiente: rojo de marca virando a azul-violeta en los actos de IA. Da un mesh igual de premium y no parece una copia de ClickUp.

Además hay una tensión a resolver: el design system es **zinc**, o sea gris neutro y sobrio. Si el PMS es gris y el fondo del video es un gradiente saturado, las tarjetas van a chocar. Se resuelve como lo resuelve la referencia: las tarjetas son **vidrio esmerilado semitransparente**, así el gradiente se filtra a través de la UI y las une.

## Acento por producto

Un color por producto, consistente en todo el video. Es lo que hace legible el mosaico y el vórtice. Los iconos ya existen: `pms1.svg`, `motor1.svg`, `channel1.svg`, `ads1.svg`, `crm1.svg`, `web1.svg` en pxsol.com.

| Producto | Acento |
|---|---|
| PMS | — |
| Motor de Reservas | — |
| Channel Manager | — |
| Pxsol ADS | — |
| CRM Hotelero | — |
| Página Web | — |
| RMS | — |
| Agentes de IA | — |

## Tipografía

| Token | Familia | Peso | Tamaño @1080×1920 |
|---|---|---|---|
| `display/xl` | — | — | Titulares grandes |
| `display/l` | — | — | Titulares secundarios |
| `ui/base` | — | — | Texto dentro de las pantallas recreadas |

Nota: los tamaños del PMS se respetan tal como están en la captura. Los tamaños de titular son propios del video.

## Superficie de tarjeta (vidrio esmerilado)

Valores derivados del análisis de la referencia, a ajustar contra la marca:

```css
background: rgba(255, 255, 255, 0.72);
backdrop-filter: blur(24px);
border-radius: 28px;
border: 1px solid rgba(255, 255, 255, 0.6);
box-shadow:
  0 1px 2px rgba(0,0,0,.04),
  0 8px 24px rgba(0,0,0,.08),
  0 32px 64px rgba(0,0,0,.10);
```

## Grano

Overlay sobre todo el video. Evita el banding en los gradientes.

```
opacidad ~4-6%, blend mode overlay, textura de ruido tileable
```

## Gradiente de fondo

Mesh animado, desplazamiento muy lento (ciclo de ~20 s). Paleta a definir con los colores de marca.
