"""luz-foto-apagar.py <foto.jpg> <zonas.json> <salida-apagada.jpg> [--debug vista.jpg]

Recurso «luz y sombra sobre la foto» (MOTION-PROMO.md). Apaga las luces chicas de una foto
(guirnaldas, lamparitas, velas, carteles con focos) para animarlas encendiéndose en Figma.

- zonas.json: lista de rectángulos [x, y, w, h] en píxeles de la foto, donde están las luces.
  Fuera de esas zonas no se toca nada (así no se apagan reflejos ni el farol de la pared).
- Detecta las luces con un top-hat sobre la luminancia, se queda con las manchas de 4 px o más
  (las más chicas son hojas brillantes), las borra con inpaint TELEA y baja el halo cálido
  alrededor con una máscara difuminada.
- La foto original queda como la versión «encendida». En Figma: la foto apagada abajo y tramos
  de la original en CROP encima (herramientas/figma-motion-luz.js).

Parámetros finos por variable de entorno: TOPHAT (25), UMBRAL (45), MIN_LUZ (150),
MIN_AREA (4), HALO (0.45). Regla: cada tramo de Figma tiene que tapar también el halo,
unos 70 px alrededor de cada luz a 1792 px de ancho.
"""
import json, os, sys
import cv2
import numpy as np

foto, zonas, salida = sys.argv[1], sys.argv[2], sys.argv[3]
debug = sys.argv[sys.argv.index('--debug') + 1] if '--debug' in sys.argv else None
E = lambda k, d: float(os.environ.get(k, d))

im = cv2.imread(foto)
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
k = int(E('TOPHAT', 25))
th = cv2.morphologyEx(g, cv2.MORPH_TOPHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
R = np.zeros_like(g)
for x, y, w, h in json.load(open(zonas)):
    R[y:y + h, x:x + w] = 255
m = ((th > E('UMBRAL', 45)) & (g > E('MIN_LUZ', 150)) & (R > 0)).astype(np.uint8) * 255
n, lab, st, _ = cv2.connectedComponentsWithStats(m)
keep = np.isin(lab, [i for i in range(1, n) if st[i, 4] >= E('MIN_AREA', 4)]).astype(np.uint8) * 255
md = cv2.dilate(keep, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
off = cv2.inpaint(im, md, 9, cv2.INPAINT_TELEA)
halo = cv2.GaussianBlur(cv2.dilate(keep, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41))).astype(np.float32) / 255, (0, 0), 25)
halo = np.clip(halo * 1.6, 0, 1)[..., None]
off = (off.astype(np.float32) * (1 - E('HALO', 0.45) * halo)).astype(np.uint8)
cv2.imwrite(salida, off, [cv2.IMWRITE_JPEG_QUALITY, 95])
print(f'luces apagadas: {int((st[1:, 4] >= E("MIN_AREA", 4)).sum())}')
if debug:
    cv2.imwrite(debug, np.hstack([cv2.resize(im, None, fx=0.35, fy=0.35), cv2.resize(off, None, fx=0.35, fy=0.35)]))
