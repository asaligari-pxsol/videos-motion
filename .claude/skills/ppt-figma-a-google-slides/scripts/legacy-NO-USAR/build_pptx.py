"""Arma el .pptx (fondo a sangre + GIFs encima + notas = título) y lo parte en archivos < 6,9 MB,
porque la subida a Drive desde Claude admite hasta 10 MB en base64.
Uso: python build_pptx.py <carpeta_de_trabajo> "<nombre>" """
import json, os, sys
from pptx import Presentation
from pptx.util import Emu

os.chdir(sys.argv[1]); name = sys.argv[2] if len(sys.argv) > 2 else 'PPT'
lay = json.load(open('out/layout.json', encoding='utf8'))
K = 6350  # EMU por px de una hoja de 1920 de ancho (16:9 = 12192000 x 6858000 EMU)
LIM = 6.9e6


def size(r):
    return os.path.getsize(f"out/s{r['i']:02d}_bg.jpg") + sum(os.path.getsize('out/' + g['file']) for g in r['gifs'])


def build(rows, path):
    prs = Presentation(); prs.slide_width = Emu(12192000); prs.slide_height = Emu(6858000)
    for r in rows:
        s = prs.slides.add_slide(prs.slide_layouts[6])
        s.shapes.add_picture(f"out/s{r['i']:02d}_bg.jpg", 0, 0, prs.slide_width, prs.slide_height)
        for g in sorted(r['gifs'], key=lambda g: 0 if g['file'].endswith('_c.gif') else 1):
            s.shapes.add_picture('out/' + g['file'], Emu(round(g['x'] * K)), Emu(round(g['y'] * K)),
                                 Emu(round(g['w'] * K)), Emu(round(g['h'] * K)))
        s.notes_slide.notes_text_frame.text = f"{r['i']:02d} · {r['title']}"
    prs.save(path)


build(lay, f'{name}.pptx')
os.makedirs('partes', exist_ok=True)
chunks, cur, tot = [], [], 0
for r in lay:
    s = size(r)
    if cur and tot + s > LIM:
        chunks.append(cur); cur, tot = [], 0
    cur.append(r); tot += s
chunks.append(cur)
for n, ch in enumerate(chunks, 1):
    p = f'partes/parte{n:02d}.pptx'
    build(ch, p)
    print(p, [r['i'] for r in ch], os.path.getsize(p) // 1024, 'KB')
