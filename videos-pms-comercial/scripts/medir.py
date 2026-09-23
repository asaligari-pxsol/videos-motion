"""Mide saltos en un MP4: diferencia media entre frames consecutivos (0-255, a 320 px de ancho).

Un reencuadre o una transición dan una curva suave; un glitch da un pico aislado de 1 frame.
Uso: python scripts/medir.py out/Plano-16x9.mp4
"""
import subprocess, sys
from PIL import Image, ImageChops, ImageStat

path = sys.argv[1]
W = 320
probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip().split(",")
w, h = int(probe[0]), int(probe[1]); H = round(h * W / w)
p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
prev, d = None, []
while True:
    buf = p.stdout.read(W * H)
    if len(buf) < W * H: break
    fr = Image.frombytes("L", (W, H), buf)
    if prev is not None: d.append(ImageStat.Stat(ImageChops.difference(fr, prev)).mean[0])
    prev = fr
# pico aislado: mucho mayor que sus vecinos a ambos lados
picos = [i + 1 for i in range(1, len(d) - 1) if d[i] > 2.0 and d[i] > 4 * max(d[i - 1], d[i + 1], 0.05)]
quietos = sum(x < 0.05 for x in d) / len(d) * 100
mx = max(d); print(f"{path}: {len(d)+1} frames · {quietos:.0f}% de frames sin cambio · máx {mx:.2f} en f{d.index(mx)+1}")
print("picos aislados:", picos if picos else "ninguno")
