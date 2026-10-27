"""Prepara logos de terceros para video: rasteriza SVG con Edge headless a 2400 px, recorta a la
tinta y mide la fraccion de tinta (ink). Salida: marca/logos-terceros/listos/ + logos.json.
Uso: python herramientas/prep-logos.py  (Windows, con Edge instalado)."""
import re, json, subprocess, os, shutil, pathlib
from PIL import Image
import tempfile; SP = pathlib.Path(tempfile.mkdtemp())
DL = pathlib.Path(__file__).resolve().parent.parent / "marca/logos-terceros/originales"
PUB = pathlib.Path(__file__).resolve().parent.parent / "marca/logos-terceros/listos"
EDGE = r"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
SRC = {
  "pagos/mercado-pago": DL/"mercado-pago.svg",
  "pagos/visa": DL/"visa.svg",
  "pagos/mastercard": DL/"mastercard.svg",
  "pagos/paypal": DL/"paypal-horizontal-rgb.png",
  "pagos/stripe": DL/"Stripe wordmark - Blurple.svg",
  "pagos/wompi": DL/"wompi-oficial.svg",
  "pagos/payway": DL/"payway-oficial-blanco.svg",  # blanco → azul #0069B5 de la pieza oficial
  "pagos/webpay": DL/"webpay-oficial.svg",
  "pagos/webpay-plus": DL/"webpay-plus-oficial.svg",
  "pagos/izipay": DL/"izipay-oficial.svg",
  "pagos/fiserv": DL/"fiserv-oficial.svg",
  "metabuscadores/google-maps": DL/"google maps.svg",
  "metabuscadores/meta": DL/"Meta_lockup_positive primary_RGB 1.svg",
  "metabuscadores/tripadvisor": DL/"TRIPADVISOR.svg",
  "metabuscadores/trivago": DL/"TRIVAGO.svg",
  "fiscal/arca": DL/"Arca-logo-grande-blanco.svg",
  "fiscal/sii": DL/"SII-lockup-wikimedia.svg",  # vector; el JPG de 163 px se interpolaba
  "fiscal/siigo": DL/"Siigo-logo-siigo.com-azul.svg",  # vector de siigo.com, blanco → #00A3FF
  "fiscal/tra": DL/"Logo-TRA.png",
  "fiscal/factura-lista": DL/"factura lista paraguay.png",
}
def raster_svg(src, key):
    txt = src.read_text(encoding="utf-8")
    if key == "fiscal/arca":  # viene solo en blanco: se pasa a Negro Grafito
        txt = re.sub(r'#FFFFFF', '#1A1A1A', txt, flags=re.I)
    if key == "pagos/payway":  # viene solo en blanco (#f5f7f9): azul medido en la pieza oficial (PDF)
        txt = re.sub(r'#f5f7f9', '#0069B5', txt, flags=re.I)
    vb = [float(x) for x in re.search(r'viewBox="([^"]+)"', txt).group(1).replace(',', ' ').split()]
    W = 2400; H = round(W * vb[3] / vb[2])
    svgp = SP/(key.replace('/', '_')+".svg"); svgp.write_text(txt, encoding="utf-8")
    html = SP/(key.replace('/', '_')+".html")
    html.write_text(f'<html><body style="margin:0;background:transparent"><img src="{svgp.as_uri()}" style="width:{W}px;height:{H}px;display:block"></body></html>', encoding="utf-8")
    out = SP/(key.replace('/', '_')+"_raw.png")
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={SP/'edge'}",
        "--default-background-color=00000000", f"--window-size={W},{H}", f"--screenshot={out}", html.as_uri()],
        check=True, capture_output=True, timeout=60)
    return Image.open(out).convert("RGBA")
meta = {}
for key, src in SRC.items():
    src = src.resolve()
    im = raster_svg(src, key) if src.suffix == ".svg" else Image.open(src).convert("RGBA")
    px = im.load(); w, h = im.size
    # tinta = opaco y que no sea casi blanco (el JPG del SII trae fondo blanco)
    white_bg = src.suffix.lower() in (".jpg", ".jpeg")
    if white_bg:
        for y in range(h):
            for x in range(w):
                r,g,b,a = px[x,y]
                if min(r,g,b) > 245: px[x,y] = (255,255,255,0)
    mask = Image.new("L", im.size); mp = mask.load()
    for y in range(h):
        for x in range(w):
            r,g,b,a = px[x,y]
            mp[x,y] = 255 if a > 128 and min(r,g,b) < 237 else 0
    bbox = mask.getbbox(); im = im.crop(bbox); mask = mask.crop(bbox)
    ink = sum(1 for v in mask.getdata() if v) / (im.size[0]*im.size[1])
    dst = PUB/(key+".png"); dst.parent.mkdir(parents=True, exist_ok=True); im.save(dst)
    meta[key] = {"w": im.size[0], "h": im.size[1], "ink": round(ink, 4)}
    print(key, im.size, round(ink,3))
(PUB/"logos.json").write_text(json.dumps(meta, indent=1))
