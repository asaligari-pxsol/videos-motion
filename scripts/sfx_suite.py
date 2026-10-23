"""Efectos de sonido del video «Suite de marketing» + mezcla con la música (07/10/2026).

Devolución: «faltan efectos que acompañen las acciones visuales: un clic, un sonido cuando
carga algo o cuando aparece un elemento… que el audio y la imagen se sientan conectados». Y de
«bajale un poco la música, en la versión anterior se satura».

Criterio (memoria sobre sonido): los efectos son parte de la banda, no van encima —
afinados a la tonalidad de la música (LiQWYD «It Will Be OK» está en Si mayor: se usa su
pentatónica Si·Do#·Re#·Fa#·Sol#), en el mismo espacio (sala corta compartida), redondos, sin
agudos que piquen y nada «pedorro». Todo sintetizado acá.

Los tiempos salen de la línea de tiempo de src/suite/Suite.tsx (frames del guion a 120 bpm) y se
multiplican por ESCALA (1,2 en la versión LiQWYD a 100 bpm).

Uso: python scripts/sfx_suite.py   → public/musica/SuiteLiqwyd.wav (música + efectos)
"""
import wave

import numpy as np
from scipy.ndimage import maximum_filter1d
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
FPS = 30
import sys
# Versión: «chill» (2BStudio «Chill Electronic Ambient», 120 bpm, Do mayor), «2b» (2BStudio
# «Motion Graphic», 120 bpm, Do menor) — las dos sobre el video original — o «liqwyd» (100 bpm, Si mayor)
VERSION = sys.argv[1] if len(sys.argv) > 1 else "2b"
ESCALA = 1.2 if VERSION == "liqwyd" else 1.0
DUR = (5184 if VERSION == "liqwyd" else 4320) / FPS
N = int(DUR * SR)
rng = np.random.default_rng(20261007)
ARCH = {"2b": "Suite2B", "liqwyd": "SuiteLiqwyd", "chill": "SuiteChill"}[VERSION]
MUSICA = f"public/musica/{ARCH}-musica.wav"
OUT = f"public/musica/{ARCH}.wav"

lp = lambda fc, o=2: butter(o, fc, "lp", fs=SR, output="sos")
hp = lambda fc, o=2: butter(o, fc, "hp", fs=SR, output="sos")
bp = lambda a, b, o=2: butter(o, [a, b], "bp", fs=SR, output="sos")
tt = lambda n: np.arange(n) / SR
mtof = lambda m: 440.0 * 2 ** ((m - 69) / 12)
seg = lambda f: f * ESCALA / FPS

# Pentatónica de Si mayor en registro medio (Fa#4–Sol#5): nada por arriba de ~830 Hz de fundamental
SI, DO_S, RE_S, FA_S, SOL_S = 71, 73, 75, 78, 80
if VERSION == "2b":  # Do menor pentatónica: Do·Mi♭·Fa·Sol·Si♭ (Si♭4–Sol5)
    SI, DO_S, RE_S, FA_S, SOL_S = 72, 70, 75, 77, 79
if VERSION == "chill":  # «Chill Electronic Ambient» (pedido, 07/10): Do mayor, Do·Re·Mi·Sol·La
    SI, DO_S, RE_S, FA_S, SOL_S = 72, 74, 76, 79, 81
FX = np.zeros((N, 2))


def add(sig, t, pan=0.0, g=1.0):
    i = int(round(t * SR))
    if i >= N:
        return
    if sig.ndim == 1:
        a = (np.clip(pan, -1, 1) + 1) * np.pi / 4
        sig = np.stack([sig * np.cos(a), sig * np.sin(a)], axis=1)
    sig = sig[: N - i]
    FX[i:i + len(sig)] += sig * g


# ── Sonidos ──────────────────────────────────────────────────────────────────────────────────
def clic():
    """Clic de mouse suave: transiente corto de madera + un tono muy breve. Sin chasquido."""
    n = int(0.06 * SR)
    t = tt(n)
    x = sosfilt(bp(1800, 6000), rng.standard_normal(n)) * np.exp(-t / 0.0025)
    tono = np.sin(2 * np.pi * 1650 * t) * np.exp(-t / 0.006) * 0.5
    return (x * 0.6 + tono) * np.minimum(t / 0.0005, 1)


def tecla(vel=1.0):
    n = int(0.04 * SR)
    t = tt(n)
    x = sosfilt(bp(2500, 7000), rng.standard_normal(n)) * np.exp(-t / 0.0018)
    cuerpo = np.sin(2 * np.pi * rng.uniform(900, 1100) * t) * np.exp(-t / 0.004) * 0.35
    return (x * 0.5 + cuerpo) * vel


def pop(m):
    """Aparece un elemento: seno que sube una cuarta hasta la nota, caída corta. Redondo."""
    f = mtof(m)
    n = int(0.25 * SR)
    t = tt(n)
    fr = f * 2 ** (-5 / 12 * np.exp(-t / 0.012))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    s = np.sin(ph) + 0.15 * np.sin(2 * ph) * np.exp(-t / 0.03)
    return s * np.minimum(t / 0.002, 1) * np.exp(-t / 0.06)


def campana(m, dec=0.9):
    """Campanita FM suave (índice bajo) para los nodos del mapa."""
    f = mtof(m)
    n = int(dec * 3 * SR)
    t = tt(n)
    idx = 1.2 * np.exp(-t / 0.15)
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 3.5 * t))
    return s * np.minimum(t / 0.002, 1) * np.exp(-t / dec)


def carga(base=SI):
    """«Listo, cargó»: tres notas rápidas que suben (arpegio de 35 ms) con brillo suave."""
    out = np.zeros(int(0.9 * SR))
    for j, m in enumerate((base, base + 4 if base + 4 in (75, 78, 80) else base + 4, base + 7)):
        s = campana(m, 0.35) * (0.7 + 0.15 * j)
        i = int(j * 0.035 * SR)
        out[i:i + len(s)] += s[: len(out) - i]
    return out


def whoosh(dur=0.45, sube=True):
    """Ruido con filtro que barre (300 Hz ↔ 2,4 kHz) y paneo que cruza: entra una ventana."""
    n = int(dur * SR)
    t = tt(n)
    x = rng.standard_normal(n)
    out = np.zeros((n, 2))
    pasos = 12
    for i in range(pasos):
        a, b = i * n // pasos, (i + 1) * n // pasos
        k = (i + 0.5) / pasos
        fc = 300 * (8 ** (k if sube else 1 - k))
        y = sosfilt(bp(fc * 0.6, fc * 1.6), x[a:b])
        pan = -0.6 + 1.2 * k
        ang = (pan + 1) * np.pi / 4
        out[a:b, 0], out[a:b, 1] = y * np.cos(ang), y * np.sin(ang)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    return out * env[:, None]


def zip_(dur=0.5):
    """La línea del mapa que avanza: barrido corto, más agudo y fino que el whoosh."""
    return whoosh(dur, True) * 0.6


def impacto(m=SI - 36):
    """Impacto suave: seno grave que cae (Si1 ≈ 62 Hz) + cola de ruido oscuro. Sin pegada."""
    f = mtof(m)
    n = int(1.4 * SR)
    t = tt(n)
    fr = f * (1 + 0.5 * np.exp(-t / 0.05))
    s = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / 0.45) * np.minimum(t / 0.006, 1)
    cola = sosfilt(lp(700), rng.standard_normal(n)) * np.exp(-t / 0.25) * 0.15
    return s + cola


# ── Línea de tiempo (frames del guion; ver src/suite/Suite.tsx) ─────────────────────────────
# Niveles subidos tras medir contra la música (07/10): clic, tecla e impacto quedaban 17–29 dB abajo.
G = {"clic": 0.65, "tecla": 0.3, "pop": 0.2, "campana": 0.1, "carga": 0.065, "whoosh": 0.09, "zip": 0.07, "impacto": 0.65}

# Gancho: barra de búsqueda, tipeo (una tecla por letra) y las tres tarjetas de OTA
CONSULTA = "hotel bahía serena precio"
add(pop(FA_S), seg(64), 0, G["pop"])
for k in range(1, len(CONSULTA) + 1):
    vel = 0.5 if CONSULTA[k - 1] == " " else rng.uniform(0.75, 1.0)
    add(tecla(vel), seg(70 + 1.8 * k) + rng.normal(0, 0.004), rng.uniform(-0.15, 0.15), G["tecla"])
for j, f in enumerate((120, 135, 150)):
    add(pop((SI, RE_S, FA_S)[j]), seg(f), -0.4 + 0.4 * j, G["pop"])

# Portada: logo, los cuatro nodos del mapa (suben) y la línea que los une
add(impacto(), seg(242), 0, G["impacto"] * 0.7)
for j, f in enumerate((300, 315, 330, 345)):
    add(campana((FA_S - 12, SI, RE_S, FA_S)[j], 0.6), seg(f), -0.5 + j / 3, G["campana"])
add(zip_(seg(40) + 0.1), seg(315), 0, G["zip"])

# Recorrido del huésped: cuatro tarjetas, después Meta y Google
for j, f in enumerate((480, 540, 600, 660)):
    add(whoosh(0.3), seg(f) - 0.08, -0.5 + j / 3, G["whoosh"] * 0.7)
    add(pop((SI, DO_S, RE_S, FA_S)[j]), seg(f + 4), -0.5 + j / 3, G["pop"])
add(pop(RE_S), seg(732), -0.4, G["pop"])
add(pop(FA_S), seg(746), 0.2, G["pop"])


def producto(a, entra, guias, cargas=()):
    """Escena de producto: cápsula, ventana que entra y carga, y cada guía (clic + tarjeta)."""
    add(pop(SI), seg(a + 2), -0.6, G["pop"])
    add(whoosh(0.45), seg(a + entra) - 0.1, 0, G["whoosh"])
    add(carga(SI), seg(a + entra + 14), 0, G["carga"])
    for j, d in enumerate(guias):
        add(clic(), seg(a + d), -0.1, G["clic"])
        add(pop((RE_S, FA_S, SOL_S, FA_S, RE_S)[j % 5]), seg(a + d + 12), 0.5, G["pop"])
    for c in cargas:
        add(carga(RE_S), seg(a + c), 0, G["carga"])


producto(840, 6, [60, 180, 300, 420, 540], cargas=[420])           # Ads (cambia a Analytics)
producto(1920, 60, [120, 240, 360, 480])                          # Redes
producto(2700, 60, [120, 240, 360, 480])                          # MyLinks
producto(3480, 6, [60, 180, 300], cargas=[170, 290])              # Web y motor

# Beneficio: el 0% cae con un impacto; los renglones, una tecla suave cada uno
add(impacto(), seg(1504), 0, G["impacto"])
for f in (1590, 1635, 1680):
    add(pop(FA_S), seg(f), 0, G["pop"] * 0.6)

# Puentes: la línea avanza (zip) y se enciende la herramienta siguiente (campana que sube)
for a, m in ((1740, RE_S), (2520, FA_S), (3300, SOL_S)):
    add(zip_(0.5), seg(a + 46), 0, G["zip"])
    add(campana(m), seg(a + 60), 0.2, G["campana"])

# Repaso: el mapa completo = acorde de campanas
for j, m in enumerate((SI, RE_S, FA_S)):
    add(campana(m, 1.2), seg(3904) + j * 0.03, -0.3 + 0.3 * j, G["campana"] * 0.8)

# Cierre: logo con impacto suave; la caja del asesor entra con un clic
add(impacto(), seg(4082), 0, G["impacto"] * 0.8)
# La música ya está terminando: clic y pop del cierre más suaves
add(clic(), seg(4200), 0, G["clic"] * 0.35)
add(pop(SI), seg(4204), 0, G["pop"] * 0.5)

# Sala corta compartida (0,6 s) para que los efectos estén «en el mismo espacio» que la música
n_ir = int(0.6 * SR)
ir = rng.standard_normal((n_ir, 2)) * np.exp(-tt(n_ir) / 0.15)[:, None]
ir[: int(0.01 * SR)] = 0
ir = sosfilt(lp(6000), ir, axis=0)
ir /= np.sqrt(np.sum(ir ** 2, axis=0))
fx = FX.copy()
for c in range(2):
    fx[:, c] += 0.25 * fftconvolve(FX[:, c], ir[:, c])[:N]
fx = sosfilt(hp(150), sosfilt(lp(10000), fx, axis=0), axis=0)


# ── Mezcla con la música ─────────────────────────────────────────────────────────────────────
def leer(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype(float) / 32767
    return np.pad(x, ((0, max(0, N - len(x))), (0, 0)))[:N]


def lufs(x):
    y = sosfilt(hp(60), x, axis=0)
    y = y + 0.58 * sosfilt(butter(1, 1500, "hp", fs=SR, output="sos"), y, axis=0)
    blk, hop_ = int(0.4 * SR), int(0.1 * SR)
    ms = np.array([np.mean(np.sum(y[i:i + blk] ** 2, axis=1)) for i in range(0, len(y) - blk, hop_)])
    ms = ms[-0.691 + 10 * np.log10(ms + 1e-12) > -70]
    rel = -0.691 + 10 * np.log10(np.mean(ms)) - 10
    ms = ms[-0.691 + 10 * np.log10(ms) > rel]
    return -0.691 + 10 * np.log10(np.mean(ms))


def limitador(x, techo_db, look=0.005, rel=0.08):
    techo = 10 ** (techo_db / 20)
    la = int(look * SR)
    pk = maximum_filter1d(np.max(np.abs(x), axis=1), size=2 * la + 1)
    need = np.minimum(1.0, techo / (pk + 1e-12))
    hop = 48
    nb = len(need) // hop
    nb_min = need[: nb * hop].reshape(nb, hop).min(axis=1)
    r_c = np.exp(-hop / SR / rel)
    g = np.empty(nb)
    acc = 1.0
    for i, v in enumerate(nb_min):
        acc = v if v < acc else r_c * acc + (1 - r_c) * v
        g[i] = acc
    gl = np.minimum(np.interp(np.arange(len(x)), np.arange(nb) * hop + hop / 2, g), need)
    return x * gl[:, None]


mus = leer(MUSICA)
# Música más baja que antes («se satura»): −18 LUFS de cama, y antes de sumarla se le baja
# el pico con el limitador a −4 dBFS (el master original del tema llega a +0,8 dBFS).
mus *= 10 ** ((-18 - lufs(mus)) / 20)
mus = limitador(mus, -4.0)
mezcla = (mus + fx) * 10 ** (2 / 20)  # todo junto a ~−16 LUFS, lejos de saturar
mezcla = limitador(mezcla, -1.5)

with wave.open(OUT, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(np.round(np.clip(mezcla, -1, 1) * 32767).astype("<i2").tobytes())

pk = lambda x: 20 * np.log10(np.max(np.abs(x)) + 1e-12)
print(f"{OUT}: música {lufs(mus):.1f} LUFS (pico {pk(mus):.1f}) · efectos pico {pk(fx):.1f} dBFS · mezcla {lufs(mezcla):.1f} LUFS, pico {pk(mezcla):.1f} dBFS")
