"""Cama musical original para los assets del Motor (05/10/2026, segunda versión).

Compuesta y sintetizada acá: sin samples ni temas de terceros. Pedido: SIN LEADS,
ambiental pero con onda, sonidos redondos, «menos es más», que atraiga; referencia de color:
el spiritual jazz de Gondwana Records (Matthew Halsall) — armonía modal, arpa en arpegios,
contrabajo en ostinato, escobillas. Va debajo de la voz en off: deja libres los
medios (1–4 kHz) y no tiene melodía al frente.

Fa mayor, 120 bpm exactos (1 tiempo = 15 frames, 1 compás = 2 s): los cortes del video caen en
tiempos fuertes. Lo que suena con la imagen (desde public/musica/<id>.json, scripts/eventos.ts)
es parte de la banda, en tono y en tiempo, nunca un efecto encima:
  clic         → una nota de arpa/kalimba del acorde, paneada donde está el cursor
  cajón        → una subida corta de arpa
  confirmación → dos notas de Rhodes campana, suaves
  portada      → arpa y pad solos; la banda entra con la primera pantalla
  «Y además»   → la batería se va (queda el shaker) y cada tarjeta suena con una nota de arpa
  cierre       → glissando de arpa al acorde final, que queda sonando sobre la placa

Uso: python scripts/musica.py <id> [semilla]   (lee public/musica/<id>.json, escribe <id>.wav)
"""
import json
import sys
import wave

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
ID = sys.argv[1]
rng = np.random.default_rng(int(sys.argv[2]) if len(sys.argv) > 2 else 1)
TL = json.load(open(f"public/musica/{ID}.json", encoding="utf8"))
FPS = TL["fps"]
DUR = TL["total"] / FPS
BEAT = 0.5
BAR = 4 * BEAT
SW = 0.58  # swing apenas

sec = lambda f: f / FPS
pasos = TL["pasos"]
p_cierre = next(p for p in pasos if p["placa"] == "cierre")
p_ademas = next((p for p in pasos if p["placa"] == "ademas"), None)
BAR_CIERRE = round(sec(p_cierre["desde"]) / BAR)
BREAK = (round(sec(p_ademas["desde"]) / BAR), round(sec(p_ademas["hasta"]) / BAR)) if p_ademas else (-1, -1)
INTRO = 2

N = int(SR * (DUR + 5))
BUS = {k: np.zeros((N, 2)) for k in ("pad", "arpa", "teclas", "bajo", "bateria")}


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(n):
    return np.arange(n) / SR


def pos(bar, beat):
    b = int(np.floor(beat + 1e-9))
    fr = beat - b
    if abs(fr - 0.5) < 1e-6:
        fr = SW
    return (bar * 4 + b + fr) * BEAT


def add(bus, sig, t, pan=0.0, g=1.0, hum=0.0):
    t += rng.normal(0, hum) if hum else 0
    i = int(round(t * SR))
    if i >= N:
        return
    if i < 0:
        sig, i = sig[-i:], 0
    sig = sig[: N - i]
    a = (np.clip(pan, -1, 1) + 1) * np.pi / 4
    BUS[bus][i:i + len(sig), 0] += sig * g * np.cos(a)
    BUS[bus][i:i + len(sig), 1] += sig * g * np.sin(a)


def env(n, a, d, rel_at=None, rel=0.1):
    t = tt(n)
    e = np.minimum(t / a, 1.0) * np.exp(-t / d)
    if rel_at is not None:
        e *= np.clip(1 - (t - rel_at) / rel, 0, 1)
    return e


# ── Instrumentos (todos redondos: senos y pocos armónicos) ───────────────────────────────────
def arpa(m, vel=1.0, dec=1.6):
    f = mtof(m)
    n = int((dec * 2.2) * SR)
    t = tt(n)
    s = np.zeros(n)
    for k, a in ((1, 1.0), (2, 0.32), (3, 0.12), (4, 0.05)):
        s += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * k / dec)
    s *= np.minimum(t / 0.002, 1)
    return s * vel


def kalimba(m, vel=1.0):
    f = mtof(m)
    n = int(1.4 * SR)
    t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.5) + 0.18 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / 0.05)
    return s * np.minimum(t / 0.002, 1) * vel


def rhodes(m, dur, vel=1.0, cents=0.0, idx0=0.7):
    f = mtof(m) * 2 ** (cents / 1200)
    n = int((dur + 1.5) * SR)
    t = tt(n)
    idx = idx0 * np.exp(-t / 0.25) + 0.12
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    s *= 1 + 0.08 * np.sin(2 * np.pi * 3.8 * t)
    return s * env(n, 0.006, 1.8, dur, 0.4) * vel


def wurli(m, dur, vel=1.0):
    f = mtof(m)
    n = int((dur + 1.0) * SR)
    t = tt(n)
    idx = 0.9 * np.exp(-t / 0.08) + 0.3
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    s = np.tanh(1.1 * s + 0.12) - np.tanh(0.12)
    s *= 1 - 0.2 * (0.5 + 0.5 * np.sin(2 * np.pi * 5.2 * t))
    return s * env(n, 0.005, 1.1, dur, 0.2) * vel


def pad(notas, dur, cents):
    n = int((dur + 1.2) * SR)
    t = tt(n)
    s = np.zeros(n)
    for m in notas:
        f = mtof(m) * 2 ** (cents / 1200)
        ph = rng.uniform(0, 6.28)
        s += np.sin(2 * np.pi * f * t + ph) + 0.18 * np.sin(2 * np.pi * 3 * f * t + ph) / 3
    s *= 1 + 0.05 * np.sin(2 * np.pi * 0.23 * t + rng.uniform(0, 6))
    e = np.minimum(t / 0.9, 1) * np.clip(1 - (t - dur) / 1.1, 0, 1)
    return s * e / len(notas)


def bajo(m, dur, vel=1.0):
    f = mtof(m)
    n = int((dur + 0.4) * SR)
    t = tt(n)
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.3)
    s += 0.025 * rng.standard_normal(n) * np.exp(-t / 0.006)
    return s * env(n, 0.008, 1.0, dur * 0.9, 0.08) * vel


_lp_hat = butter(2, [5500, 11000], "bp", fs=SR, output="sos")
_brush = butter(2, [700, 3800], "bp", fs=SR, output="sos")
_ride = butter(2, [4500, 10000], "bp", fs=SR, output="sos")


def shaker(vel=1.0):
    n = int(0.09 * SR)
    t = tt(n)
    return sosfilt(_lp_hat, rng.standard_normal(n)) * np.minimum(t / 0.012, 1) * np.exp(-t / 0.025) * vel


def escobilla(vel=1.0):
    n = int(0.35 * SR)
    t = tt(n)
    return sosfilt(_brush, rng.standard_normal(n)) * np.minimum(t / 0.02, 1) * np.exp(-t / 0.09) * vel


def ride(vel=1.0):
    n = int(0.9 * SR)
    t = tt(n)
    return sosfilt(_ride, rng.standard_normal(n)) * np.exp(-t / 0.35) * np.minimum(t / 0.002, 1) * vel


def bombo(vel=1.0):
    n = int(0.35 * SR)
    t = tt(n)
    f = 52 + 30 * np.exp(-t / 0.025)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16) * vel


# ── Armonía modal (8 compases) ──────────────────────────────────────────────────────────────
#            raíz   pad (medios graves)       arpa (tonos del arpegio)             Rhodes
C = {
    "Fmaj9":  (41, [53, 57, 60, 64], [60, 64, 67, 69, 72, 76, 79], [57, 60, 64, 67]),
    "Dm11":   (38, [50, 53, 57, 60], [57, 60, 62, 65, 67, 69, 72], [53, 57, 60, 64]),
    "Bbmaj9": (46, [50, 53, 57, 60], [60, 62, 65, 69, 72, 74, 77], [57, 60, 62, 65]),
    "Gm11":   (43, [50, 53, 58, 60], [58, 60, 62, 65, 67, 70, 72], [53, 58, 60, 65]),
    "C9sus":  (36, [53, 55, 58, 62], [58, 60, 62, 65, 67, 70, 74], [55, 58, 62, 65]),
}
PROG = ["Fmaj9", "Fmaj9", "Dm11", "Dm11", "Bbmaj9", "Bbmaj9", "Gm11", "C9sus"]


def acorde(bar):
    if bar >= BAR_CIERRE:
        return "Fmaj9"
    if bar == BAR_CIERRE - 1:
        return "C9sus"
    return PROG[bar % 8]


acorde_en = lambda t: acorde(int(t // BAR))

# Patrón de arpa: subidas y bajadas en corcheas, con silencios para que respire
ARP = [0, 2, 4, 6, 5, 3, None, 1]
ARP_B = [1, 3, 5, None, 6, 4, 2, None]
# Ostinato del contrabajo: raíz · quinta · octava · séptima/aproximación (en corcheas con aire)
OST = [(0, 0, 1.4), (1.5, 7, 0.45), (2, 12, 0.9), (3, 10, 0.45), (3.5, 7, 0.45)]

for bar in range(BAR_CIERRE):
    ch = acorde(bar)
    raiz, pv, av, rv = C[ch]
    intro = bar < INTRO
    brk = BREAK[0] <= bar < BREAK[1]
    # Pad: un acorde por compás, estéreo por desafinación
    for cents, pan in ((-6, -0.7), (6, 0.7)):
        add("pad", pad(pv, BAR, cents), bar * BAR, pan, 0.16)
    # Arpa
    pat = ARP if bar % 2 == 0 else ARP_B
    for i, k in enumerate(pat):
        if k is None:
            continue
        pan = 0.6 * np.sin(2 * np.pi * (bar * 8 + i) / 32)
        add("arpa", arpa(av[k], rng.uniform(0.55, 0.85)), pos(bar, i * 0.5), pan, 0.13, hum=0.006)
    if intro:
        continue
    # Contrabajo en ostinato
    for b, iv, d in OST:
        nota = raiz + (11 if iv == 10 and "maj" in ch else iv)  # séptima mayor en los maj
        if bar == BAR_CIERRE - 1 and b == 3.5:
            nota = 40  # mi → fa del cierre
        add("bajo", bajo(nota, d * BEAT, 0.95 if b == 0 else 0.75), pos(bar, b), 0, 0.5, hum=0.004)
    # Rhodes: acorde en 1 y respuesta en el «y» del 2; Wurli muy suave en el 4y
    for hb, hd, v in ((0, 1.4, 0.6), (1.5, 0.5, 0.42)):
        for j, m in enumerate(rv):
            for cents, pan in ((-5, -0.5), (5, 0.5)):
                add("teclas", rhodes(m, hd * BEAT, v, cents), pos(bar, hb) + j * 0.007, pan, 0.07)
    if bar % 2 == 1:
        for m in rv[2:]:
            add("teclas", wurli(m + 12, 0.4 * BEAT, 0.5), pos(bar, 3.5), 0.35, 0.05)
    # Sin batería (05/10: «los drums están despegados… sacalos directamente»).

# ── Lo que suena con la imagen ──────────────────────────────────────────────────────────────
for i, p in enumerate(pasos):
    t0 = sec(p["desde"])
    if p["placa"] == "ademas":
        av = C[acorde_en(t0)][2]
        for j, d in enumerate((10, 18, 26)):  # tarjetas a 10/18/26 frames (placas.tsx)
            add("arpa", arpa(av[3 + j] + 12, 0.8), t0 + sec(d), -0.5 + j * 0.5, 0.12)
        continue
    if p["placa"]:
        continue
    if p["trans"] == "panel":
        av = C[acorde_en(t0)][2]
        for j, k in enumerate((2, 3, 4, 5)):
            add("arpa", arpa(av[k] + 12, 0.6), t0 + j * 0.06, 0.4, 0.09)
    if p["img"] in ("motor-confirmada", "motor-reservas", "motor-promosOk"):
        rv = C[acorde_en(t0)][3]
        add("teclas", rhodes(rv[2] + 24, 0.6, 0.7, 0, 1.6), t0 + 0.02, 0.25, 0.06)
        add("teclas", rhodes(rv[3] + 24, 0.8, 0.6, 0, 1.6), t0 + BEAT / 2, 0.4, 0.05)
    if p["clic"] is not None:
        tc = sec(p["clic"])
        av = C[acorde_en(tc)][2]
        pan = ((p["x"] or 960) / 1920) * 1.2 - 0.6
        add("arpa", kalimba(av[rng.integers(3, 7)] + 12, 0.7), tc, pan, 0.09)

# Cierre: glissando de arpa hacia el acorde final, que queda sonando
t_fin = sec(p_cierre["desde"])
resto = DUR - t_fin
gl = C["Fmaj9"][2] + [m + 12 for m in C["Fmaj9"][2]]
for j, m in enumerate(gl):
    add("arpa", arpa(m, 0.6, 2.4), t_fin - 0.5 + j * 0.04, -0.6 + j * 0.09, 0.1)
for cents, pan in ((-6, -0.7), (6, 0.7)):
    add("pad", pad(C["Fmaj9"][1], resto - 1.0, cents), t_fin, pan, 0.18)
for j, m in enumerate(C["Fmaj9"][3] + [69]):
    for cents, pan in ((-5, -0.5), (5, 0.5)):
        add("teclas", rhodes(m, resto * 0.8, 0.55, cents), t_fin + j * 0.03, pan, 0.07)
add("bajo", bajo(29, resto * 0.6, 1.0), t_fin, 0, 0.5)
add("bajo", bajo(41, resto * 0.6, 0.6), t_fin, 0, 0.5)

# ── Mezcla: ecualización por bus (medios libres para la voz) y una sala amplia ──────────────
EQ = {
    "pad": [butter(2, 1800, "lp", fs=SR, output="sos"), butter(1, 120, "hp", fs=SR, output="sos")],
    "arpa": [butter(2, 6000, "lp", fs=SR, output="sos"), butter(1, 220, "hp", fs=SR, output="sos")],
    "teclas": [butter(2, 3500, "lp", fs=SR, output="sos"), butter(1, 150, "hp", fs=SR, output="sos")],
    "bajo": [butter(2, 900, "lp", fs=SR, output="sos")],
    "bateria": [butter(2, 11000, "lp", fs=SR, output="sos")],
}
ENVIO = {"pad": 0.3, "arpa": 0.42, "teclas": 0.25, "bajo": 0.05, "bateria": 0.18}
n_ir = int(2.8 * SR)
ir = rng.standard_normal((n_ir, 2)) * np.exp(-tt(n_ir) / 0.75)[:, None]
ir[: int(0.02 * SR)] = 0  # pre-delay
ir = sosfilt(butter(2, 4500, "lp", fs=SR, output="sos"), ir, axis=0)
ir /= np.sqrt(np.sum(ir ** 2, axis=0))
seco = np.zeros((N, 2))
envio = np.zeros((N, 2))
for k, x in BUS.items():
    for sos in EQ[k]:
        x = sosfilt(sos, x, axis=0)
    seco += x
    envio += ENVIO[k] * x
st = seco.copy()
for c in range(2):
    st[:, c] += fftconvolve(envio[:, c], ir[:, c])[:N]
st = st[: int(SR * DUR)]
st = sosfilt(butter(2, 35, "hp", fs=SR, output="sos"), st, axis=0)
n = len(st)
st *= (np.minimum(np.arange(n) / (0.05 * SR), 1) * np.clip((n - np.arange(n)) / (2.0 * SR), 0, 1))[:, None]
# Cama: −20 LUFS aprox. (RMS −22 dBFS), techo −3 dBFS. Se sube o baja bajo la voz.
st *= 10 ** (-22 / 20) / (np.sqrt(np.mean(st ** 2)) + 1e-9)
st = np.tanh(st * 1.1) / 1.1
st *= min(1.0, 10 ** (-3 / 20) / np.max(np.abs(st)))

out = f"public/musica/{ID}.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((st * 32767).astype("<i2").tobytes())
print(f"{out}: {DUR:.2f}s · cierre en compás {BAR_CIERRE} · break {BREAK}")
