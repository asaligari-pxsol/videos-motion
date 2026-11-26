# Arma una PPT EDITABLE para Google Slides: texto y formas nativas + recortes PNG a 2x. Sin hojas pegadas como imagen.
import sys, os, copy
from pptx import Presentation
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR, MSO_AUTO_SIZE
from pptx.oxml.ns import qn
from lxml import etree
from PIL import Image, ImageFont
# Se corre DESDE la carpeta del proyecto: ahí están spec.py, img/ y WorkSans.ttf
sys.path.insert(0, os.getcwd())
import importlib; S = importlib.import_module(os.environ.get('SPEC', 'spec')).S

HERE = os.getcwd(); IMG = os.path.join(HERE, 'img')
E = 6350  # EMU por px (1920 px = 12192000 EMU)
px = lambda v: Emu(int(round(v * E)))
FONT_REG = ImageFont.truetype(os.path.join(HERE, 'WorkSans.ttf'), 23)

STYLE = {  # estilo Figma -> (nombre de fuente para Slides, cursiva)
 'Light': ('Work Sans Light', False), 'Light Italic': ('Work Sans Light', True),
 'Regular': ('Work Sans', False), 'Italic': ('Work Sans', True),
 'Medium': ('Work Sans Medium', False), 'SemiBold': ('Work Sans SemiBold', False)}

bgcache = {}
def bg_pixel(bg, x, y):
    if bg not in bgcache: bgcache[bg] = Image.open(os.path.join(IMG, bg + '.png')).convert('RGB')
    im = bgcache[bg]; return im.getpixel((min(int(x*2), im.width-1), min(int(y*2), im.height-1)))
def blend(hexc, a, under):
    c = [int(hexc[i:i+2], 16) for i in (1, 3, 5)]
    return '%02x%02x%02x' % tuple(round(c[i]*a + under[i]*(1-a)) for i in range(3))

def add_shadow(shape, alpha=0.11, blur=30, dist=12):
    spPr = shape._element.spPr
    eff = etree.SubElement(spPr, qn('a:effectLst'))
    sh = etree.SubElement(eff, qn('a:outerShdw'), blurRad=str(blur*E), dist=str(dist*E), dir='5400000', algn='t', rotWithShape='0')
    clr = etree.SubElement(sh, qn('a:srgbClr'), val='1A1A1A'); etree.SubElement(clr, qn('a:alpha'), val=str(int(alpha*100000)))

def round_rect(slide, x, y, w, h, r, fill=None, fill_alpha=1.0, line=None, line_alpha=1.0, line_w=1.0, shadow=False):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, px(x), px(y), px(w), px(h))
    s.adjustments[0] = min(0.5, r / min(w, h))
    if fill:
        s.fill.solid(); s.fill.fore_color.rgb = RGBColor.from_string(fill.lstrip('#'))
        if fill_alpha < 1:
            sf = s.fill._xPr.find(qn('a:solidFill'))[0]; etree.SubElement(sf, qn('a:alpha'), val=str(int(fill_alpha*100000)))
    else: s.fill.background()
    if line:
        s.line.color.rgb = RGBColor.from_string(line.lstrip('#')); s.line.width = px(line_w)
        if line_alpha < 1:
            sf = s.line._get_or_add_ln().find(qn('a:solidFill'))[0]; etree.SubElement(sf, qn('a:alpha'), val=str(int(line_alpha*100000)))
    else: s.line.fill.background()
    if shadow: add_shadow(s)
    s.text_frame.text = ''
    return s

def add_img(slide, name, x, y, w=None, h=None):
    p = os.path.join(IMG, name + '.png')
    if w is None:
        im = Image.open(p); w, h = im.width/2, im.height/2
    slide.shapes.add_picture(p, px(x), px(y), px(w), px(h))

def add_text(slide, t, bg):
    x, y, w, h, al, txt, segs = t
    tb = slide.shapes.add_textbox(px(x), px(y), px(w + 4), px(max(h, 10)))
    tf = tb.text_frame; tf.word_wrap = True; tf.auto_size = MSO_AUTO_SIZE.NONE
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = MSO_ANCHOR.TOP
    under = bg_pixel(bg, x + 10, y + 10)
    lines = txt.split('\n'); pos = 0
    for li, line in enumerate(lines):
        para = tf.paragraphs[0] if li == 0 else tf.add_paragraph()
        para.alignment = {'L': PP_ALIGN.LEFT, 'C': PP_ALIGN.CENTER, 'R': PP_ALIGN.RIGHT}.get(al, PP_ALIGN.LEFT)
        lstart, lend = pos, pos + len(line)
        for s0, s1, st, sz, col, op, lh in segs:
            a, b = max(s0, lstart), min(s1, lend)
            if a >= b: continue
            r = para.add_run(); r.text = txt[a:b]
            fam, ital = STYLE.get(st, ('Work Sans', False))
            r.font.name = fam; r.font.italic = ital; r.font.size = Pt(sz * 0.5)
            r.font.color.rgb = RGBColor.from_string(blend(col, op, under) if op < 1 else col.lstrip('#'))
            para.line_spacing = round((lh if lh else sz * 1.17) / (sz * 1.2), 3)
        pos = lend + 1
    return tb

FONT_24 = ImageFont.truetype(os.path.join(HERE, 'WorkSans.ttf'), 24)
def pill(slide, x, y, txt, dark):
    tw = (FONT_24 if dark else FONT_REG).getlength(txt)
    w = 47 + tw + 30
    round_rect(slide, x, y, w, 38, 19, line='#ffffff' if dark else '#1a1a1a', line_alpha=0.6 if dark else 0.24, line_w=1.25)
    d = slide.shapes.add_shape(MSO_SHAPE.OVAL, px(x + 27), px(y + 14), px(9), px(9))
    d.fill.solid(); d.fill.fore_color.rgb = RGBColor.from_string('D20A11'); d.line.fill.background()

prs = Presentation(); prs.slide_width = Emu(12192000); prs.slide_height = Emu(6858000)
blank = prs.slide_layouts[6]
order = sys.argv[1].split(',') if len(sys.argv) > 1 else sorted(S)
for k in order:
    s = S[k]; sl = prs.slides.add_slide(blank); dark = s.get('dark', False)
    sl.shapes.add_picture(os.path.join(IMG, s['bg'] + '.jpg'), 0, 0, Emu(12192000), Emu(6858000))
    for c in s.get('cards', []):
        x, y, w, h = c[:4]; r = c[4] if len(c) > 4 else 16
        round_rect(sl, x, y, w, h, r, fill='#fefdfb', shadow=True)
    for x, y, w, h, col in s.get('bars', []):
        round_rect(sl, x, y, w, h, 15, fill=col)
    if 'panel' in s:
        x, y, w, h = s['panel']; round_rect(sl, x, y, w, h, 24, fill='#ffffff', fill_alpha=0.06, line='#ffffff', line_alpha=0.14)
    for im in s.get('imgs', []):
        add_img(sl, im[0], *im[1:])
    if 'logo' in s: add_img(sl, *s['logo'])
    else: add_img(sl, '3839' if dark else '3826', 60, 878)
    for x, y, txt, dk in s.get('pills', []):
        pill(sl, x, y, txt, dk)
    ptxt = {p[2] for p in s.get('pills', [])}
    for t in s['t']:
        if t[5] in ptxt: t = [t[0], t[1] - 5] + t[2:]
        add_text(sl, t, s['bg'])
    sl.notes_slide.notes_text_frame.text = k + ' · ' + s['t'][2][5].replace('\n', ' ') if len(s['t']) > 2 else k
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'Webinar Uruguay 2027 - EDITABLE.pptx')
prs.save(out); print(out, os.path.getsize(out)//1024, 'KB')
