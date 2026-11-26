"""Arma fondo fijo (JPG) + GIFs de entrada (se reproducen una vez y quedan fijos) por hoja.
Entrada: sheets/sNN.png (Figma, escala 1.5): fila0 fondo, fila1 contenido/negro, fila2 contenido/blanco,
fila3 visual/negro, fila4 visual/blanco. meta.json con los rectángulos de cada ítem (en px 1x)."""
import json, math, sys, os
import numpy as np
from PIL import Image

# Uso: python build_motion.py <carpeta_de_trabajo> [n.º de hoja ...]
#   La carpeta tiene meta.json y sheets/sNN.png; escribe out/sNN_bg.jpg, out/sNN_c.gif, out/sNN_v.gif y out/layout.json.
os.chdir(sys.argv[1])

S = 1.5
W, H = int(1920 * S), int(1080 * S)
FPS = 20
OUT = 'out'
os.makedirs(OUT, exist_ok=True)
meta = json.load(open('meta.json', encoding='utf8'))
only = set(int(a) for a in sys.argv[2:]) if len(sys.argv) > 2 else None


def ease(p):
    p = min(1.0, max(0.0, p))
    return 1 - (1 - p) ** 3


def layer(sheet, row_b, row_w):
    B = sheet[row_b * H:(row_b + 1) * H].astype(np.float32)
    Wt = sheet[row_w * H:(row_w + 1) * H].astype(np.float32)
    a = 1.0 - (Wt - B).mean(axis=2) / 255.0
    a = np.clip(a, 0, 1)
    return B, a  # B = color premultiplicado (sobre negro)


def voronoi_masks(rects, shape):
    hh, ww = shape
    ys, xs = np.mgrid[0:hh, 0:ww]
    d = []
    for (x, y, w, h) in rects:
        dx = np.maximum(np.maximum(x - xs, 0), xs - (x + w))
        dy = np.maximum(np.maximum(y - ys, 0), ys - (y + h))
        d.append(np.hypot(dx, dy))
    d = np.stack(d)
    lab = d.argmin(axis=0)
    return [(lab == i) for i in range(len(rects))]


def shift(arr, dy):
    """desplaza hacia abajo dy px (entero), rellenando con 0"""
    if dy <= 0:
        return arr
    out = np.zeros_like(arr)
    out[dy:] = arr[:-dy]
    return out


def make_gif(name, bg, items, region, rise, dur, starts, scale_from=1.0, wipe=None, dither="bayer:bayer_scale=4", fps=None):
    FPS = fps or globals()["FPS"]
    """items: lista de (Bpremult, alpha) recortados a region; bg recortado a region."""
    x0, y0, x1, y1 = region
    T = max(s + dur for s in starts)
    n = int(math.ceil(T * FPS)) + 1
    frames, painted = [], np.zeros(bg.shape[:2], bool)
    for k in range(n):
        t = k / FPS
        out = bg.copy()
        acc = np.zeros(bg.shape[:2], np.float32)
        for (Bi, ai), s in zip(items, starts):
            p = ease((t - s) / dur)
            if p <= 0:
                continue
            if wipe:
                ys_, xs_ = np.where(ai > 1 / 255)
                if len(xs_) == 0:
                    continue
                soft = 60 * S
                if wipe == 'up':
                    yb, ht = ys_.max(), ys_.max() - ys_.min()
                    L = yb - p * (ht + soft)
                    yy = np.arange(ai.shape[0], dtype=np.float32)[:, None]
                    msk = np.clip((yy - L) / soft, 0, 1) * np.ones((1, ai.shape[1]), np.float32)
                else:
                    xl, wd = xs_.min(), xs_.max() - xs_.min()
                    L = xl + p * (wd + soft)
                    xx = np.arange(ai.shape[1], dtype=np.float32)[None, :]
                    msk = np.clip((L - xx) / soft, 0, 1) * np.ones((ai.shape[0], 1), np.float32)
                if p >= 1:
                    msk = np.ones_like(ai)
                out = Bi * msk[..., None] + (1 - ai[..., None] * msk[..., None]) * out
                acc = np.maximum(acc, ai * msk)
                continue
            dy = int(round((1 - p) * rise))
            Bs, As = shift(Bi, dy), shift(ai, dy)
            if scale_from != 1.0 and p < 1:
                sc = scale_from + (1 - scale_from) * p
                hh, ww = As.shape
                im = Image.fromarray(np.dstack([Bs, As[..., None] * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
                im2 = im.resize((max(1, int(ww * sc)), max(1, int(hh * sc))), Image.LANCZOS)
                canvas = Image.new('RGBA', (ww, hh), (0, 0, 0, 0))
                canvas.paste(im2, ((ww - im2.width) // 2, hh - im2.height))
                arr = np.asarray(canvas).astype(np.float32)
                Bs, As = arr[..., :3], arr[..., 3] / 255.0
            out = Bs * p + (1 - As[..., None] * p) * out
            acc = np.maximum(acc, As * p)
        vis = acc > (1.5 / 255)
        painted |= vis
        transparent = ~painted
        frames.append((out.clip(0, 255).astype(np.uint8), transparent))
    path = os.path.join(OUT, name)
    picks = [frames[-1][0], frames[int(len(frames) * 0.55)][0], frames[int(len(frames) * 0.75)][0]]
    last = Image.fromarray(np.concatenate(picks, axis=0), 'RGB')
    palimg = last.quantize(colors=255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    pal = palimg.getpalette()[:765] + [0, 0, 0]
    palimg.putpalette(pal + [0] * (768 - len(pal)))
    outs = []
    for rgb, tr in frames:
        q = Image.fromarray(rgb, 'RGB').quantize(palette=palimg, dither=Image.Dither.NONE)
        idx = np.array(q)
        idx[tr] = 255
        pq = Image.fromarray(idx.astype(np.uint8), 'P')
        pq.putpalette(pal)
        outs.append(pq)
    durs = [int(1000 / FPS)] * len(outs)
    durs[-1] = 60000
    outs[0].save(path, save_all=True, append_images=outs[1:], duration=durs, disposal=1,
                 transparency=255, optimize=False)
    return path, n


summary = []
for m in meta:
    i = m['i']
    if only and i not in only:
        continue
    sheet = np.asarray(Image.open(f'sheets/s{i:02d}.png').convert('RGB'))
    bg = sheet[0:H].astype(np.float32)
    Image.fromarray(sheet[0:H]).save(os.path.join(OUT, f's{i:02d}_bg.jpg'), quality=92, subsampling=0)
    rec = {'i': i, 'title': m['title'], 'gifs': []}
    groups = [('c', m['c'], 1, 2), ('v', m['v'], 3, 4)]
    has_c = len(m['c']) > 0
    for key, its, rb, rw in groups:
        if not its:
            continue
        B, a = layer(sheet, rb, rw)
        ys, xs = np.where(a > 1 / 255)
        if len(xs) == 0:
            continue
        rise = int((0 if key == 'c' else 40) * S)
        x0, x1 = max(0, xs.min() - 2), min(W, xs.max() + 3)
        y0, y1 = max(0, ys.min() - 2), min(H, ys.max() + 3 + rise)
        reg = (x0, y0, x1, y1)
        Bc, ac, bgc = B[y0:y1, x0:x1], a[y0:y1, x0:x1], bg[y0:y1, x0:x1]
        if key == 'c':
            rects = [((r['x'] * S) - x0, (r['y'] * S) - y0, r['w'] * S, r['h'] * S) for r in its]
            order = sorted(range(len(rects)), key=lambda k: (round(rects[k][1] / 40), rects[k][0]))
            masks = voronoi_masks(rects, ac.shape)
            items = [(Bc * masks[k][..., None], ac * masks[k]) for k in order]
            starts = [0.15 + j * 0.13 for j in range(len(items))]
            path, n = make_gif(f's{i:02d}_c.gif', bgc, items, reg, 0, 0.6, starts, wipe=('right' if m.get('rows') else 'up'), dither='none')
        else:
            st = 0.25 + (0.12 * min(len(m['c']), 4) if has_c else 0.0)
            path, n = make_gif(f's{i:02d}_v.gif', bgc, [(Bc, ac)], reg, rise, 0.6, [st], fps=(12 if (x1-x0)*(y1-y0) > 600000 else 15))
        rec['gifs'].append({'file': os.path.basename(path), 'x': x0 / S, 'y': y0 / S, 'w': (x1 - x0) / S, 'h': (y1 - y0) / S,
                            'frames': n, 'kb': os.path.getsize(path) // 1024})
    summary.append(rec)
    print(i, [(g['file'], g['frames'], g['kb']) for g in rec['gifs']], flush=True)

prev = []
if os.path.exists(os.path.join(OUT, 'layout.json')):
    prev = [r for r in json.load(open(os.path.join(OUT, 'layout.json'), encoding='utf8')) if not any(r['i'] == s['i'] for s in summary)]
json.dump(sorted(prev + summary, key=lambda r: r['i']), open(os.path.join(OUT, 'layout.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
