# Arma la carpeta PARA NEXUS de una landing: assets renombrados para Marketing → Archivos, HTML con URLs absolutas
# de marketing-asset, vendor JS/CSS inline, y una variante sin menú ni footer globales.
# Uso: python para_nexus.py <carpeta landing> <prefijo> <carpeta salida>
import os, re, sys, shutil

LAND, PREF, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
BASE = "https://www.pxsol.com/api/marketing-asset/"
src = open(os.path.join(LAND, "index.html"), encoding="utf-8").read()

# 1) vendor inline
def inline_js(m):
    p = os.path.join(LAND, m.group(1))
    return "<script>/* " + os.path.basename(m.group(1)) + " (inline para Nexus) */\n" + open(p, encoding="utf-8").read() + "\n</script>"
src = re.sub(r'<script src="(vendor/[^"]+\.js)"></script>', inline_js, src)
def inline_css(m):
    p = os.path.join(LAND, m.group(1))
    return "<style>/* " + os.path.basename(m.group(1)) + " (inline para Nexus) */\n" + open(p, encoding="utf-8").read() + "\n</style>"
src = re.sub(r'<link[^>]+href="(vendor/[^"]+\.css)"[^>]*>', inline_css, src)
assert "vendor/" not in src, re.findall(r'.{40}vendor/.{40}', src)[:3]

# 2) assets → nombres planos con prefijo
up = os.path.join(OUT, "SUBIR A ARCHIVOS")
os.makedirs(up, exist_ok=True)
usados = {}
def plano(rel):
    nombre = rel.replace("assets/", "").replace("agentes/solos/", "solo-").replace("agentes/", "").replace("img/", "").replace("fotos/", "foto-")
    return f"{PREF}-{nombre}"
LOOK = r"""(?<=["'(])"""
for rel in sorted(set(re.findall(LOOK + r"assets/[A-Za-z0-9_\-/]+\.(?:webp|png|jpg|jpeg|svg|gif|mp4)", src))):
    usados[rel] = plano(rel)
# rutas dinámicas armadas en JS: 'assets/agentes/solos/'+g.k+'.webp'
dinam = "assets/agentes/solos/"
if dinam + "'" in src:
    for f in os.listdir(os.path.join(LAND, "assets/agentes/solos")):
        usados[dinam + f] = plano(dinam + f)
    src = src.replace('"' + dinam + "'", '"' + BASE + PREF + "-solo-'")
for rel, nom in sorted(usados.items(), key=lambda x: -len(x[0])):
    shutil.copy2(os.path.join(LAND, rel), os.path.join(up, nom))
    src = re.sub(LOOK + re.escape(rel), BASE + nom, src)
quedan = re.findall(r'(?:src|href)="(?!https?:|mailto:|tel:|#|data:)[^"]+"', src)
assert not quedan, quedan[:5]

# SEO para pxsol.com: sacar el noindex de la versión de prueba y avisar si faltan las etiquetas Open Graph
src = re.sub(r'<meta[^>]+name="robots"[^>]*>\s*', '', src)
if 'og:image' not in src:
    print("⚠️ Falta og:image: agregar la portada 1200×630 (<prefijo>-portada-1200x630.png) y las etiquetas og:title/og:description.")
open(os.path.join(OUT, "index-nexus · con menú y footer.html"), "w", encoding="utf-8").write(src)

# 3) variante sin los módulos globales (por si Nexus ya inyecta menú y footer)
s = src
a = s.index("<!-- Menú v2 REAL"); b = s.index("<main>")
s = s[:a] + "<!-- [menú global de Nexus] -->\n" + s[b:]
a = s.index("<!-- Footer global REAL"); b = s.index("</script></div></div>", a) + len("</script></div></div>")
s = s[:a] + "<!-- [footer global de Nexus] -->" + s[b:]
assert 'data-pxsol-global="header"' not in s and 'data-pxsol-global="footer"' not in s
open(os.path.join(OUT, "index-nexus · SIN menú ni footer.html"), "w", encoding="utf-8").write(s)

print(len(usados), "assets")
for rel, nom in sorted(usados.items()):
    print(" ", nom, "←", rel)
