# Hoja de contacto de capturas: python scripts/hoja.py salida.png patron1 [patron2...]
import sys, glob
from PIL import Image, ImageDraw
out, pats = sys.argv[1], sys.argv[2:]
files = [f for p in pats for f in sorted(glob.glob(p))]
W, H, cols = 640, 360, 3
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (W * cols, (H + 24) * rows), "white")
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB").resize((W, H))
    x, y = (i % cols) * W, (i // cols) * (H + 24)
    sheet.paste(im, (x, y + 24)); d.text((x + 6, y + 6), f.split("/")[-1].split("\\")[-1], fill="black")
sheet.save(out); print(len(files), "->", out)
