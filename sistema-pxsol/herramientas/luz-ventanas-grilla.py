"""luz-ventanas-grilla.py <fachada.jpg> <celdas.json> <salida-dir> [ANCHO ALTO]

Recurso «luz y sombra sobre la foto» (MOTION-PROMO.md): ventanas de una fachada que se encienden
una por una. Las fotos de IA no tienen grilla (las ventanas prendidas suelen estar corridas
15–20 px de las apagadas), así que esto rehace la fachada con TODAS las ventanas sobre una grilla
regular, en dos versiones: toda apagada y toda encendida.

- celdas.json: [{"r": fila, "c": columna, "x": .., "y": .., "lit": 0|1}, ...]. (x, y) es la esquina
  superior izquierda aproximada de cada ventana en píxeles de la foto (alcanza con ±20 px).
  `lit` dice si en la foto original esa ventana está prendida.
- ANCHO ALTO: tamaño de la ventana en la foto (por defecto 64 92, para 1792 px de ancho).

Pasos: template matching sobre bordes Sobel → posición real de cada ventana → grilla lineal
por columna y por fila (ajustada con las apagadas) → fachada apagada (tapa cada celda con una
ventana apagada de verdad, con margen y borde difuminado) → fachada encendida (pega encima una
ventana prendida de verdad en cada celda).

Salida en <salida-dir>: fachada-apagada.jpg, fachada-encendida.jpg, tramos.json (un rectángulo
por celda en píxeles de la foto, para figma-motion-luz.js) y control.jpg (original / apagada /
encendida). Mirar control.jpg antes de subir nada.
"""
import json, os, sys
import cv2
import numpy as np

foto, celdas, out = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (64, 92)
M, F = 26, 16  # margen alrededor de la ventana y ancho del difuminado
os.makedirs(out, exist_ok=True)
img = cv2.imread(foto).astype(np.float32)
g = cv2.cvtColor(img.astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32)
E = cv2.GaussianBlur(cv2.magnitude(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)), (3, 3), 0)
C = json.load(open(celdas))
for c in C:
    c['ex'], c['ey'] = int(c['x']), int(c['y'])

def molde(cs):
    return np.mean([E[c['ey']:c['ey'] + H, c['ex']:c['ex'] + W] for c in cs], 0).astype(np.float32)

apag = [c for c in C if not c['lit']]
T = molde(apag)
for _ in range(3):  # afinar posiciones y molde
    for c in C:
        ex = int(np.median([d['ex'] for d in apag if d['c'] == c['c']] or [c['ex']]))
        ey = int(np.median([d['ey'] for d in apag if d['r'] == c['r']] or [c['ey']]))
        x0, y0 = ex - 28, ey - 28
        m = cv2.matchTemplate(E[y0:y0 + H + 56, x0:x0 + W + 56], T, cv2.TM_CCOEFF_NORMED)
        _, s, _, p = cv2.minMaxLoc(m)
        c['ex'], c['ey'], c['s'] = x0 + p[0], y0 + p[1], s
    T = molde([c for c in C if c['s'] > 0.6])

def ajuste(clave, eje):
    ks = sorted({c[clave] for c in C})
    med = [np.median([c[eje] for c in apag if c[clave] == k] or [c[eje] for c in C if c[clave] == k]) for k in ks]
    p = np.polyfit(ks, med, 1)
    return {k: int(round(np.polyval(p, k))) for k in ks}

gx, gy = ajuste('c', 'ex'), ajuste('r', 'ey')
TW, TH = W + 2 * M, H + 2 * M
a = np.ones((TH, TW), np.float32)
for i in range(F):
    v = (i + 1) / (F + 1)
    a[i, :] = np.minimum(a[i, :], v); a[-1 - i, :] = np.minimum(a[-1 - i, :], v)
    a[:, i] = np.minimum(a[:, i], v); a[:, -1 - i] = np.minimum(a[:, -1 - i], v)
a = a[..., None]
tile = lambda c: img[c['ey'] - M:c['ey'] - M + TH, c['ex'] - M:c['ex'] - M + TW].copy()

def pegar(dst, t, c):
    x, y = gx[c['c']] - M, gy[c['r']] - M
    dst[y:y + TH, x:x + TW] = dst[y:y + TH, x:x + TW] * (1 - a) + t * a

cerca = lambda c, pool: min(pool, key=lambda d: abs(d['r'] - c['r']) * 3 + abs(d['c'] - c['c']))
buenas = [c for c in apag if abs(c['ex'] - gx[c['c']]) < 9 and abs(c['ey'] - gy[c['r']]) < 9] or apag
prend = [c for c in C if c['lit']]
dark = img.copy()
for c in C:
    pegar(dark, tile(cerca(c, [d for d in buenas if d is not c] or buenas)), c)
lit = dark.copy()
for c in C:
    pegar(lit, tile(cerca(c, prend)), c)
cv2.imwrite(f'{out}/fachada-apagada.jpg', dark.astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
cv2.imwrite(f'{out}/fachada-encendida.jpg', lit.astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
json.dump([{'r': c['r'], 'c': c['c'], 'lit': int(c['lit']), 'x': gx[c['c']] - M, 'y': gy[c['r']] - M, 'w': TW, 'h': TH} for c in C],
          open(f'{out}/tramos.json', 'w'))
y0, y1 = min(gy.values()) - 80, max(gy.values()) + H + 80
s = lambda im: cv2.resize(im[y0:y1].astype(np.uint8), None, fx=0.5, fy=0.5)
cv2.imwrite(f'{out}/control.jpg', np.vstack([s(img), s(dark), s(lit)]))
print('grilla x:', gx, '\ngrilla y:', gy)
