"""Música del video «Suite de marketing de PXSOL» · versión melodic house (07/10/2026).

Pedido: «tipo Ben Böhmer, esa vibe» (melodic / progressive house), «algo bien hecho,
estéreos pasables, agradable de escuchar, ojo con los picos de volumen de arpegios y leads: que no
se vayan al carajo y que no molesten». Original, compuesta y sintetizada acá nota por nota: no
copia nada de ningún tema ni set, sin samples ni audio de la PC.

El estilo, en esta versión:
  · 120 bpm exactos (el video ya está cortado a 120: 1 compás = 60 frames).
  · La menor, vi–IV–I–V emotivo: Am7 – Fmaj7 – C – G. Bucle de cuatro compases.
  · Bombo en negras redondo (seno con barrido corto, sin click filoso), hi-hat a contratiempo
    filtrado y bajo, clap suave en 2 y 4 con sala. Percusión SÍ (sin bombo esta onda no existe),
    pero amable.
  · Bajo rodante en semicorcheas que esquiva el bombo, mono, grave y redondo.
  · Pads anchos (sierras desafinadas aditivas, limitadas a ~2 kHz) que «respiran» con el bombo
    (sidechain).
  · Arpegio de pluck en semicorcheas que se va abriendo a lo largo del video, con delay de
    corchea con puntillo en ping-pong. NO hay lead ni melodía al frente.

Control de picos (lo que pidió explícitamente):
  · Pluck aditivo (sin aliasing), notas ≤ Re5, velocidad casi pareja; el bus del arpegio pasa por
    un compresor RMS suave (3:1) antes de la mezcla.
  · Graves en mono debajo de 150 Hz; el estéreo vive en pads, arpegio, delay y reverb.
  · Master: limitador con anticipación (5 ms) y techo −1 dBFS; objetivo ~−14 LUFS aprox.
  · Al final imprime picos y sonoridad de corto plazo por bus para verificar que ninguna capa
    salte por encima de la mezcla.

Forma (compases de 60 frames):
    0–3     gancho: pad + arpegio cerrado, sin bombo; barrido de ruido suave en el 3
    4–7     portada: entra bombo, bajo y hi-hat
    8–24    recorrido + Ads: suma clap y shaker; el arpegio se abre
    25–28   respiro (beneficio 0%): breakdown, sin bombo ni bajo; barrido al 29
    29–64   puentes y productos: vuelve completo; antes de cada puente (41, 54) el bombo
            descansa en el último tiempo
    65–67   repaso: lo más abierto
    68–71   cierre: sin bombo, pad y arpegio, acorde final que queda sonando

Uso: python scripts/musica_suite_house.py   (escribe public/musica/SuiteMarketing.wav)
"""
import wave

import numpy as np
from scipy.ndimage import maximum_filter1d
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
FPS = 30
rng = np.random.default_rng(20261007)
TOTAL = 4320
DUR_VIDEO = TOTAL / FPS  # 144 s
DUR = DUR_VIDEO + 3.0
BEAT = 0.5
BAR = 2.0
N = int(SR * DUR)
NBARS = 72
BUSES = ("kick", "hat", "clap", "perc", "tom", "bajo", "pad", "arp", "fx")
BUS = {k: np.zeros((N, 2)) for k in BUSES}


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(n):
    return np.arange(n) / SR


def add(bus, sig, t, pan=0.0, g=1.0):
    """sig mono (n,) o estéreo (n,2)."""
    i = int(round(t * SR))
    if i >= N:
        return
    if sig.ndim == 1:
        a = (np.clip(pan, -1, 1) + 1) * np.pi / 4
        sig = np.stack([sig * np.cos(a), sig * np.sin(a)], axis=1)
    sig = sig[: N - i]
    BUS[bus][i:i + len(sig)] += sig * g


lp = lambda fc, o=2: butter(o, fc, "lp", fs=SR, output="sos")
hp = lambda fc, o=2: butter(o, fc, "hp", fs=SR, output="sos")
bp = lambda a, b, o=2: butter(o, [a, b], "bp", fs=SR, output="sos")

# ── Armonía ──────────────────────────────────────────────────────────────────────────────────
#            raíz bajo  pad                    arpegio (≤ Re5 = 74)
ACORDES = {
    "Am7":   (33, [57, 60, 64, 67], [57, 60, 64, 67, 69, 72]),
    "Fmaj7": (29, [57, 60, 64, 65], [57, 60, 64, 65, 69, 72]),
    "C":     (36, [55, 60, 64, 67], [55, 60, 64, 67, 72, 74]),
    "G":     (31, [55, 59, 62, 67], [55, 59, 62, 67, 71, 74]),
}
PROG = ["Am7", "Fmaj7", "C", "G"]
acorde = lambda bar: "Am7" if bar >= 68 else PROG[bar % 4]

# Secciones
BREAK = range(25, 29)
SIN_BOMBO = set(range(0, 4)) | set(BREAK) | set(range(68, NBARS))
CON_CLAP = lambda b: 8 <= b < 68 and b not in BREAK
DESCANSO = {41, 54}  # el bombo calla en el último tiempo antes de cada puente
# Apertura del arpegio (0 cerrado → 1 abierto), por compás
BRILLO = np.interp(np.arange(NBARS), [0, 4, 8, 24, 25, 28, 29, 64, 65, 67, 68, 71],
                   [0.15, 0.3, 0.45, 0.7, 0.35, 0.5, 0.6, 0.85, 1.0, 1.0, 0.55, 0.4])
NIVEL_ARP = np.interp(np.arange(NBARS), [0, 3, 4, 67, 68, 71], [0.55, 0.65, 1.0, 1.0, 0.75, 0.6])
# Arco: gancho, respiro y cierre más bajos para que la entrada y la vuelta del bombo se sientan.
SECCION = np.ones(NBARS)
SECCION[0:4] = 0.78
SECCION[25:29] = 0.7
SECCION[68:] = 0.7
NIVEL_ARP = NIVEL_ARP * SECCION

# ── Instrumentos ─────────────────────────────────────────────────────────────────────────────
def bombo():
    """Bombo afinado en La (55 Hz, la tónica): cuerpo redondo, golpe de mazo suave (sin click de
    ruido), un poco de saturación para que tenga tono y no sea un seno de laboratorio."""
    n = int(0.45 * SR)
    t = tt(n)
    f = 55 + 70 * np.exp(-t / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t / 0.3) * np.minimum(t / 0.002, 1)
    s += 0.12 * np.sin(2 * ph) * np.exp(-t / 0.05)  # el «toc» del parche, en tono
    return np.tanh(1.6 * s) / np.tanh(1.6)


def resonar(x, notas, q=30.0, mezcla=0.6):
    """Afina un ruido: le suma resonancias angostas en las notas pedidas (filtros pasa-banda de
    Q alto). Así el hat o el snap tienen altura dentro de la tonalidad en vez de un ruido sin
    tono (o, peor, parciales metálicos fuera de la escala, que era lo que sonaba desafinado)."""
    y = np.zeros_like(x)
    for m in notas:
        f = mtof(m)
        if f >= SR / 2 * 0.9:
            continue
        bw = f / q
        y += sosfilt(butter(2, [f - bw / 2, f + bw / 2], "bp", fs=SR, output="sos"), x) * np.sqrt(q)
    y /= max(len(notas), 1)
    return (1 - mezcla) * x + mezcla * y


def hatshaker(notas, vel=1.0, abierto=False):
    """Hat-shaker: ataque blando (6 ms), cuerpo de shaker y resonancias en notas del acorde
    (octavas 7–8). Nada de parciales metálicos inventados."""
    n = int((0.3 if abierto else 0.12) * SR)
    t = tt(n)
    x = sosfilt(bp(3000, 8000), rng.standard_normal(n))
    x = resonar(x, notas, q=25, mezcla=0.65)
    x = sosfilt(lp(8500), x)
    dec = 0.09 if abierto else 0.03
    return x * np.minimum(t / 0.006, 1) * np.exp(-t / dec) * vel


def snap(nota, vel=1.0):
    """Snap (chasquido de dedos) en lugar del clap: muy corto (≈25 ms de cuerpo), ataque de 1,5 ms
    y afinado a una nota del acorde (octava 6). La sala la pone la reverb, no el sonido."""
    n = int(0.12 * SR)
    t = tt(n)
    x = sosfilt(bp(1000, 3500), rng.standard_normal(n))
    x = resonar(x, [nota], q=18, mezcla=0.7)
    x = sosfilt(lp(4000), x)
    return x * np.minimum(t / 0.0015, 1) * np.exp(-t / 0.022) * vel


def rim(m, vel=1.0):
    """Rim con tono: golpe de madera corto (seno de la nota + su quinta inarmónica que se apaga
    rápido) y un poquito de click filtrado. Es melódico: toca notas del acorde."""
    f = mtof(m)
    n = int(0.15 * SR)
    t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.035) + 0.3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.012)
    c = sosfilt(bp(1500, 4000), rng.standard_normal(n)) * np.exp(-t / 0.003) * 0.15
    return (s + c) * np.minimum(t / 0.001, 1) * vel


def tom808(m, vel=1.0):
    """Tom tipo 808: seno puro con una caída de tono chiquita, ataque blando (6 ms) y cola larga.
    Sin armónicos medios ni pegada: suma groove en el grave, no en los medios."""
    f = mtof(m)
    n = int(0.9 * SR)
    t = tt(n)
    fr = f * (1 + 0.06 * np.exp(-t / 0.04))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    return np.sin(ph) * np.minimum(t / 0.006, 1) * np.exp(-t / 0.32) * vel


def bongo(m, vel=1.0):
    """Percusión con tono (tipo bongó/conga): seno que cae un cuarto de tono, en notas del
    acorde. Es lo que ata la batería a la armonía."""
    f = mtof(m)
    n = int(0.35 * SR)
    t = tt(n)
    fr = f * (1 + 0.03 * np.exp(-t / 0.02))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    s = np.sin(ph) + 0.25 * np.sin(1.5 * ph) * np.exp(-t / 0.03)
    return s * np.exp(-t / 0.11) * np.minimum(t / 0.0015, 1) * vel


def bajo(m, dur):
    f = mtof(m)
    n = int((dur + 0.05) * SR)
    t = tt(n)
    w = 2 * np.pi * f * t
    s = np.sin(w) + 0.3 * np.sin(2 * w) * np.exp(-t / 0.08) + 0.12 * np.sin(3 * w) * np.exp(-t / 0.05)
    e = np.minimum(t / 0.004, 1) * np.clip(1 - (t - dur) / 0.04, 0, 1) * (0.7 + 0.3 * np.exp(-t / 0.1))
    return s * e


_pad_cache = {}


def pad(nombre, dur):
    """Sierras desafinadas aditivas (7 voces por nota, armónicos hasta ~2 kHz), abiertas L/R."""
    key = (nombre, dur)
    if key in _pad_cache:
        return _pad_cache[key]
    notas = ACORDES[nombre][1]
    n = int((dur + 1.2) * SR)
    t = tt(n)
    out = np.zeros((n, 2))
    det = np.linspace(-14, 14, 7)  # cents
    for m in notas:
        for j, c in enumerate(det):
            f = mtof(m) * 2 ** (c / 1200)
            ph = rng.uniform(0, 2 * np.pi)
            s = np.zeros(n)
            for k in range(1, 9):
                if f * k > 2200:
                    break
                s += np.sin(2 * np.pi * f * k * t + ph * k) / k * (0.8 ** (k - 1))
            pan = c / 14
            a = (pan + 1) * np.pi / 4
            out[:, 0] += s * np.cos(a)
            out[:, 1] += s * np.sin(a)
    e = np.minimum(t / 0.6, 1) * np.clip(1 - (t - dur) / 1.0, 0, 1)
    out *= e[:, None] / (len(notas) * len(det))
    _pad_cache[key] = out
    return out


_pluck_cache = {}


def pluck(m, brillo):
    """Pluck aditivo: los armónicos altos se apagan antes (como un filtro que se cierra).
    `brillo` 0..1 decide hasta dónde llegan los armónicos y cuánto duran: nunca hay más de
    ~5 kHz y no hay aliasing, así que no hay ataques filosos."""
    bq = round(brillo * 10) / 10
    key = (m, bq)
    if key in _pluck_cache:
        return _pluck_cache[key]
    f = mtof(m)
    n = int(0.6 * SR)
    t = tt(n)
    fmax = 1200 + 3800 * bq
    s = np.zeros(n)
    for k in range(1, 30):
        if f * k > fmax:
            break
        dk = 0.35 / (1 + (k - 1) * (1.4 - 0.9 * bq))
        s += np.sin(2 * np.pi * f * k * t) / k * np.exp(-t / dk)
    s *= np.minimum(t / 0.003, 1)
    s /= np.max(np.abs(s))  # cada nota con el mismo pico: el arpegio no salta
    _pluck_cache[key] = s
    return s


def campana(m):
    """Las guías del video: una nota suave en tono (seno + octava), por debajo del arpegio."""
    n = int(1.6 * SR)
    t = tt(n)
    f = mtof(m)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.3)) * np.exp(-t / 0.6) * np.minimum(t / 0.004, 1)


def barrido(dur, sube=True):
    n = int(dur * SR)
    t = tt(n)
    x = rng.standard_normal((n, 2))
    lo, hi = (400, 5000) if sube else (5000, 400)
    out = np.zeros((n, 2))
    for i in range(8):  # filtro que se mueve por tramos
        a, b = i * n // 8, (i + 1) * n // 8
        fc = lo * (hi / lo) ** ((i + 0.5) / 8)
        out[a:b] = sosfilt(bp(fc * 0.7, min(fc * 1.4, 20000)), x[a:b], axis=0)
    env = (t / dur) ** 2 if sube else (1 - t / dur) ** 2
    return out * env[:, None]


# ── Secuencia ────────────────────────────────────────────────────────────────────────────────
K = bombo()
SWING = 0.015  # s: la segunda semicorchea de cada corchea llega 15 ms tarde (≈56 % de swing)
hum = lambda s=0.003: rng.normal(0, s)


def t16(bar, b, s16):
    """Tiempo de una semicorchea con swing compartido (shaker, bongó, bajo y arpegio)."""
    return bar * BAR + b * BEAT + s16 * BEAT / 4 + (SWING if s16 % 2 else 0.0)


# Arpegio por frases de 4 compases (devolución: «demasiado persistente… hacé
# variaciones y a veces sacalo»). Queda presente ~la mitad del video y cambia de figura.
MODOS = {
    "off": None,
    "espaciado": [(0, 0), (3, 2), (6, 4), (10, 3), (12, 1)],                      # (semicorchea, grado)
    "corcheas": [(i * 2, g) for i, g in enumerate([0, 2, 4, 2, 1, 3, 5, 3])],
    "sincopa": [(0, 0), (3, 2), (6, 4), (8, 1), (11, 3), (14, 5)],                 # 3-3-2
    "plenas": [(i, g) for i, g in enumerate([0, 2, 4, 1, 3, 5, 2, 4, 0, 2, 4, 1, 3, 5, 4, 2])],
}
FRASES = ["espaciado", "corcheas", "off", "espaciado", "plenas", "pregunta", "off", "plenas",
          "off", "sincopa", "corcheas", "off", "pregunta", "espaciado", "plenas", "sincopa",
          "plenas", "espaciado"]  # una por cada 4 compases (la 6 es el respiro: 24 off, 25–28 aparte)


def modo_arp(bar):
    if bar in BREAK:
        return "corcheas_suave"
    f = FRASES[min(bar // 4, len(FRASES) - 1)]
    if f == "pregunta":  # dos compases sí, dos no
        return "sincopa" if bar % 4 < 2 else "off"
    return f


# Percusión con tono: dos figuras que se alternan cada 2 compases (grados del arpegio)
BONGO = [[(3, 2, 0.8), (6, 0, 0.6), (10, 2, 0.7), (11, 4, 0.5), (14, 0, 0.6)],
         [(2, 0, 0.6), (6, 2, 0.8), (9, 4, 0.5), (12, 2, 0.6), (15, 0, 0.5)]]
SHAKER_VEL = [0.35, 0.8, 0.5, 1.0]
# Figuras del rim (semicorchea, grado del acorde): cortas y distintas entre sí
RIMS = [[(6, 0), (10, 2), (11, 1)], [(3, 2), (7, 1)], [(10, 0), (13, 2), (14, 1), (15, 2)], [(5, 1), (9, 0)]]  # acentos en las semicorcheas débiles: el «empuje»
golpes = []  # tiempos de bombo, para el sidechain

for bar in range(NBARS):
    t0 = bar * BAR
    nombre = acorde(bar)
    raiz, _, av = ACORDES[nombre]
    add("pad", pad(nombre, BAR), t0, g=0.55 * SECCION[bar])
    # Arpegio
    modo = modo_arp(bar)
    figura = MODOS["corcheas"][::2] if modo == "corcheas_suave" else MODOS.get(modo)
    if figura:
        br = BRILLO[bar]
        inv = (bar // 4) % 3  # cambia la inversión entre frases
        for j, (s16, g) in enumerate(figura):
            m = av[(g + inv) % len(av)]
            v = NIVEL_ARP[bar] * (1.0 if s16 % 4 == 0 else 0.85) * rng.uniform(0.93, 1.0)
            if modo == "corcheas_suave":
                v *= 0.75
            add("arp", pluck(m, br), t16(bar, s16 // 4, s16 % 4) + hum(0.002), 0.55 * np.sin(j * 1.3), 0.16 * v)
    drums = bar not in SIN_BOMBO
    lleno = CON_CLAP(bar)
    if drums:
        for b in range(4):
            if bar in DESCANSO and b == 3:
                continue
            add("kick", K, t0 + b * BEAT, 0, 0.9)
            golpes.append(t0 + b * BEAT)
        # Notas para afinar la percusión: los tonos del acorde que suena
        tonos = [x % 12 for x in av]
        hat_notas = [96 + tonos[0], 96 + tonos[2], 108 + tonos[0]]  # octavas 7–8
        for b in range(4):
            # hat-shaker a contratiempo; abierto en el último contratiempo cada 4 compases
            abierto = lleno and b == 3 and bar % 4 == 3
            add("hat", hatshaker(hat_notas, rng.uniform(0.85, 1.0), abierto), t0 + b * BEAT + BEAT / 2 + hum(), 0.12, 0.3)
            if lleno:
                for s16 in (1, 3):  # sólo las semicorcheas débiles, muy bajas: el empuje del swing
                    add("hat", hatshaker(hat_notas, SHAKER_VEL[s16] * rng.uniform(0.8, 1.0)), t16(bar, b, s16) + hum(), -0.35, 0.1)
        if lleno:
            # Snap en 2 y 4, afinado a la quinta del acorde (octava 6)
            for b in (1, 3):
                add("clap", snap(84 + tonos[2], rng.uniform(0.9, 1.0)), t0 + b * BEAT + hum(0.002), 0, 0.22)
            for s16, g, v in BONGO[(bar // 2) % 2]:
                if bar >= 14:
                    add("perc", bongo(av[g] - 12 if av[g] > 64 else av[g], v), t16(bar, s16 // 4, s16 % 4) + hum(), 0.4 if g else -0.4, 0.13)
            # Rim melódico: aparece de vez en cuando (no en loop), con figuras distintas
            if bar >= 12 and bar % 8 in (2, 5):
                fig = RIMS[(bar // 8 + (bar % 8 == 5)) % len(RIMS)]
                for s16, g in fig:
                    add("perc", rim(72 + tonos[g], rng.uniform(0.75, 0.95)), t16(bar, s16 // 4, s16 % 4) + hum(), 0.45, 0.09)
            # Toms 808: groove en el grave, afinados a raíz y quinta (octava 2, 82–130 Hz)
            r2 = 40 + (tonos[0] - 4) % 12  # raíz entre Mi2 y Re#3
            q2 = r2 + 7 if r2 + 7 <= 52 else r2 - 5
            if bar % 4 == 3:  # fin de frase: pequeño relleno que baja
                for s16, m in ((10, q2 + 5 if q2 + 5 <= 52 else q2), (12, q2), (14, r2)):
                    add("tom", tom808(m, 0.9), t16(bar, s16 // 4, s16 % 4), 0, 0.3)
            elif bar % 2 == 1:
                for s16, m in ((7, r2), (11, q2)):
                    add("tom", tom808(m, 0.75), t16(bar, s16 // 4, s16 % 4), 0, 0.3)
    # Bajo rodante (con el mismo swing): esquiva el bombo
    if 4 <= bar < 68 and bar not in BREAK:
        for b in range(4):
            for s16 in (2, 3):
                m = raiz + (12 if (b == 3 and s16 == 3) else 0)
                add("bajo", bajo(m, BEAT / 4 * 0.85), t16(bar, b, s16), 0, 0.42 * (1.0 if s16 == 2 else 0.85))
    if bar in BREAK:
        add("bajo", bajo(raiz, BAR * 0.95), t0, 0, 0.3)

# Barridos de ruido antes de que entre (o vuelva) el bombo
add("fx", barrido(BAR), 3 * BAR, g=0.05)
add("fx", barrido(BAR), 28 * BAR, g=0.06)

# Guías del video: una campana suave en tono, siempre por debajo del arpegio
GUIAS = [900, 1020, 1140, 1260, 1380, 2040, 2160, 2280, 2400, 2820, 2940, 3060, 3180, 3540, 3660, 3780,
         300, 315, 330, 345, 1800, 2580, 3360]
for j, f in enumerate(GUIAS):
    av = ACORDES[acorde(int(f // 60))][2]
    add("fx", campana(av[(2, 3, 4, 3)[j % 4]]), f / FPS, 0.25, 0.07)

# Cierre: el acorde de Am queda sonando
t_fin = 68 * BAR
add("pad", pad("Am7", DUR - t_fin - 1.5), t_fin + BAR * 0, g=0.25)  # se suma al del compás

# ── Sidechain: pad, bajo y arpegio respiran con el bombo ─────────────────────────────────────
tt_all = tt(N)
duck = np.ones(N)
for g in golpes:
    i = int(g * SR)
    n = min(int(0.4 * SR), N - i)
    duck[i:i + n] = np.minimum(duck[i:i + n], 1 - 0.55 * np.exp(-tt(n) / 0.11))
# Ataque de 5 ms para que el ducking no haga click
duck = sosfilt(lp(200, 1), duck)
for k, prof in (("pad", 1.0), ("arp", 0.6), ("bajo", 0.8)):
    BUS[k] *= (1 - prof * (1 - duck))[:, None]


# ── Dinámica ─────────────────────────────────────────────────────────────────────────────────
def compresor(x, umbral_db, ratio, ataque=0.005, rel=0.12, hop=48):
    """Compresor RMS por bloques (1 ms) con ataque/liberación; ganancia interpolada."""
    m = np.sqrt(np.mean(x[: len(x) // hop * hop].reshape(-1, hop, 2) ** 2, axis=(1, 2)) + 1e-12)
    lvl = 20 * np.log10(m)
    red = np.maximum(0, lvl - umbral_db) * (1 - 1 / ratio)
    a_c, r_c = np.exp(-hop / SR / ataque), np.exp(-hop / SR / rel)
    g = np.zeros_like(red)
    acc = 0.0
    for i, r in enumerate(red):
        c = a_c if r > acc else r_c
        acc = c * acc + (1 - c) * r
        g[i] = acc
    gl = 10 ** (-np.repeat(g, hop) / 20)
    gl = np.concatenate([gl, np.full(len(x) - len(gl), gl[-1])])
    return x * gl[:, None]


def limitador(x, techo_db=-1.0, look=0.005, rel=0.08):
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
    gl = np.interp(np.arange(len(x)), np.arange(nb) * hop + hop / 2, g)
    gl = np.minimum(gl, need)  # nunca por encima de lo necesario
    return x * gl[:, None]


# ── Mezcla ───────────────────────────────────────────────────────────────────────────────────
EQ = {
    "kick": [lp(9000), hp(30)],
    "hat": [lp(9000), hp(3000)],
    "clap": [lp(4500), hp(700)],
    "tom": [lp(400), hp(45)],
    "perc": [lp(4000), hp(150)],
    "bajo": [lp(320), hp(32)],
    "pad": [lp(2400), hp(160)],
    "arp": [lp(5500), hp(260)],
    "fx": [lp(7000), hp(250)],
}
NIVEL = {"kick": 0.3, "hat": 1.3, "clap": 2.6, "perc": 1.4, "tom": 0.55, "bajo": 0.45, "pad": 1.5, "arp": 2.0, "fx": 1.0}
ENVIO = {"kick": 0.04, "hat": 0.2, "clap": 0.55, "perc": 0.3, "tom": 0.05, "bajo": 0.0, "pad": 0.25, "arp": 0.3, "fx": 0.4}

for k in BUSES:
    x = BUS[k]
    for sos in EQ[k]:
        x = sosfilt(sos, x, axis=0)
    BUS[k] = x * NIVEL[k]
# Bus de batería: saturación suave tipo cinta, para que suene a instrumento y no a muestra pegada
bat = BUS["kick"] + BUS["hat"] + BUS["clap"] + BUS["perc"] + BUS["tom"]
ref_b = np.max(np.abs(bat)) + 1e-12
for k in ("kick", "hat", "clap", "perc", "tom"):
    BUS[k] = np.tanh(1.4 * BUS[k] / ref_b) / np.tanh(1.4) * ref_b
# El arpegio pasa por su compresor antes de entrar a la mezcla: así no salta nunca.
ref = np.sqrt(np.mean(BUS["arp"] ** 2))
BUS["arp"] = compresor(BUS["arp"], 20 * np.log10(ref) + 2, 3.0, 0.004, 0.15)
# Delay ping-pong de corchea con puntillo, oscuro, sólo del arpegio
d = int(0.375 * SR)
eco = np.zeros((N, 2))
src = BUS["arp"].mean(axis=1)
fb = 0.32
for rep in range(1, 5):
    off = d * rep
    if off >= N:
        break
    lado = 0 if rep % 2 else 1
    eco[off:, lado] += src[: N - off] * fb ** rep
eco = sosfilt(lp(3000), sosfilt(hp(400), eco, axis=0), axis=0) * 0.55

# Reverb compartida (sala de 2,4 s, oscura)
n_ir = int(2.4 * SR)
ir = rng.standard_normal((n_ir, 2)) * np.exp(-tt(n_ir) / 0.6)[:, None]
ir[: int(0.02 * SR)] = 0
ir = sosfilt(lp(5000), ir, axis=0)
ir = sosfilt(hp(250), ir, axis=0)
ir /= np.sqrt(np.sum(ir ** 2, axis=0))
seco = sum(BUS[k] for k in BUSES) + eco
envio = sum(ENVIO[k] * BUS[k] for k in BUSES) + 0.3 * eco
st = seco.copy()
for c in range(2):
    st[:, c] += 0.55 * fftconvolve(envio[:, c], ir[:, c])[:N]

# Graves en mono debajo de 150 Hz (bombo y bajo bien centrados)
mid = st.mean(axis=1)
side = (st[:, 0] - st[:, 1]) / 2
side = sosfilt(hp(150, 4), side)
st = np.stack([mid + side, mid - side], axis=1)
st = sosfilt(hp(28), st, axis=0)

# Envolvente general: fade 142→144 s a −12 dB y cola hasta 147 s
F0, F1 = DUR_VIDEO - 2, DUR_VIDEO
gfin = np.where(tt_all < F0, 1.0, np.interp(tt_all, [F0, F1, DUR - 0.05, DUR], [1, 10 ** (-12 / 20), 0, 0]))
st *= (np.minimum(tt_all / 0.02, 1) * gfin)[:, None]


def lufs(x):
    y = sosfilt(hp(60), x, axis=0)
    y = y + 0.58 * sosfilt(butter(1, 1500, "hp", fs=SR, output="sos"), y, axis=0)
    blk, hop_ = int(0.4 * SR), int(0.1 * SR)
    ms = np.array([np.mean(np.sum(y[i:i + blk] ** 2, axis=1)) for i in range(0, len(y) - blk, hop_)])
    lk = -0.691 + 10 * np.log10(ms + 1e-12)
    ms = ms[lk > -70]
    rel = -0.691 + 10 * np.log10(np.mean(ms)) - 10
    ms = ms[-0.691 + 10 * np.log10(ms) > rel]
    return -0.691 + 10 * np.log10(np.mean(ms))


def corto_plazo(x, win=3.0, hop_s=0.5):
    """Sonoridad de corto plazo (ventana 3 s) aproximada, en dB."""
    y = sosfilt(hp(60), x, axis=0)
    blk, hop_ = int(win * SR), int(hop_s * SR)
    return np.array([10 * np.log10(np.mean(np.sum(y[i:i + blk] ** 2, axis=1)) + 1e-12) for i in range(0, len(y) - blk, hop_)])


nv = int(SR * DUR_VIDEO)
# Compresión de bus suave (pega la mezcla) y limitador
st = compresor(st, 20 * np.log10(np.sqrt(np.mean(st[:nv] ** 2))) + 3, 2.0, 0.01, 0.2)
for _ in range(3):
    st *= 10 ** ((-14 - lufs(st[:nv])) / 20)
    antes = st.copy()
    st = limitador(st, -1.0)
_red = 20 * np.log10(np.max(np.abs(antes[:nv])) / 10 ** (-1 / 20))
print(f"limitador: hasta {max(_red, 0):.1f} dB de reducción en el pico más alto")
st = limitador(st, -1.0)

out = "public/musica/SuiteMarketing.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(np.round(np.clip(st, -1, 1) * 32767).astype("<i2").tobytes())

# ── Medición ─────────────────────────────────────────────────────────────────────────────────
pico = 20 * np.log10(np.max(np.abs(st)))
_a = sosfilt(hp(200, 4), st[:nv], axis=0)
corr = np.corrcoef(_a[:, 0], _a[:, 1])[0, 1]  # arriba de 200 Hz: abajo es mono a propósito
cp = corto_plazo(st[:nv])
print(f"{out}: {DUR:.1f}s · LUFS aprox {lufs(st[:nv]):.1f} · pico {pico:.2f} dBFS · correlación L/R >200 Hz {corr:.2f}")
print(f"corto plazo: máx {cp.max():.1f} dB, mediana {np.median(cp):.1f} dB → salto máx {cp.max() - np.median(cp):.1f} dB")
mix_cp = corto_plazo(seco[:nv])
for k in ("arp", "pad", "bajo", "kick", "hat", "clap", "perc", "tom"):
    b = corto_plazo(BUS[k][:nv])
    dif = b - mix_cp
    act = b > mix_cp.max() - 40
    print(f"  {k:5s} vs mezcla: máx {dif[act].max() if act.any() else float('nan'):+.1f} dB · pico bus {20*np.log10(np.max(np.abs(BUS[k]))+1e-12):+.1f} dBFS")
spec = np.abs(np.fft.rfft(st[:nv].mean(axis=1))) ** 2
fq = np.fft.rfftfreq(nv, 1 / SR)
print("bandas: " + " · ".join(f"{n} {spec[(fq >= a) & (fq < z)].sum() / spec.sum() * 100:.2f}%" for n, (a, z) in
                               {"<150": (0, 150), "150-1,5k": (150, 1500), "1,5-6k": (1500, 6000), ">6k": (6000, 24000)}.items()))
