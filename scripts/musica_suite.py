"""Música original del video «Suite de marketing de PXSOL» (16:9, sin voz en off) · 07/10/2026.

Nace de la del video Studio (scripts/musica_studio.py): mismos instrumentos redondos, misma mezcla
por franjas, mismo «lo que pasa en la imagen suena dentro de la música». Devolución:
«tiene un tono medio depre, busquemos algo con más energía». Lo que cambia y por qué:

  · MODO: de La dórico (menor) a DO MAYOR, progresión I–vi–IV–V luminosa y con impulso hacia
    adelante: Cmaj9 – Am9 – Fmaj9 – G6/9. El V al final de cada vuelta empuja a volver a empezar.
  · BAJO más activo pero igual de cálido y simple (pedido: blusero, pocas notas):
    fundamental con slide, repique en el «y» del 2, quinta en el 3, octava corta en el 4 y la
    nota de paso cromática a la próxima fundamental. Cinco notas: camina, no se queda.
  · ARPA en corcheas constantes desde que entra el bajo (antes, negras y huecos), con un
    adorno de semicorcheas cada cuatro compases. Sigue por debajo de Do5 (regla:
    más arriba satura los parlantes de la PC).
  · PULSO: capa nueva de marimba muy suave en semicorcheas (seno con caída corta, sin ataque
    filoso) sobre fundamental y quinta, centro-derecha. Da el motor rítmico SIN batería: Diseño
    pidió upbeat sin percusión y esto no es percusión, es una voz en tono.
  · Rhodes a contratiempo un poco más presente y con anticipación al compás siguiente.
  · Más brillo sin subir notas: el arpa con más armónicos (pasa-bajos 6,5 kHz), la campana del
    Rhodes más presente (pasa-bajos 4,5 kHz) y el pulso con su parcial de madera. Así se abre la
    franja de 1,5–6 kHz que en Studio estaba casi vacía (era parte de lo «apagado»).

Igual que antes: 120 bpm exactos (1 compás = 60 frames, todos los cortes caen en compás), sin
leads ni melodía al frente, sin samples ni audio de la PC, semilla fija.

Forma (frames → compases):
    0–240      intro: pad + arpa; tipeo y tres tarjetas en notas del acorde
    240        portada: acorde de Rhodes + entra el bajo y el arpa en corcheas
    300–345    los cuatro nodos del mapa: cuatro corcheas de arpa subiendo
    480        entra el Rhodes y el pulso (recorrido del huésped)
    840–1500   Ads, banda completa; guías 900…1380
    1500–1740  respiro (beneficio 0%): pad, bajo largo, Rhodes espaciado, sin pulso
    1740–3900  puentes y productos: cada nodo que se enciende (1800, 2580, 3360) = acorde de
               Rhodes + nota de arpa; guías de Redes, MyLinks y Web
    3900       repaso: la banda entera con un adorno de arpa
    4080       cierre: glissando de arpa al Cmaj9 final, que queda sonando

Uso: python scripts/musica_suite.py   (escribe public/musica/SuiteMarketing.wav)
"""
import wave

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
FPS = 30
rng = np.random.default_rng(20261007)
TOTAL = 4320
DUR_VIDEO = TOTAL / FPS  # 144 s
DUR = DUR_VIDEO + 3.0  # cola de reverb
BEAT = 0.5
BAR = 4 * BEAT
SW = 0.53  # corcheas apenas swingueadas: empuja sin volverse shuffle
N = int(SR * DUR)
BUS = {k: np.zeros((N, 2)) for k in ("pad", "arpa", "teclas", "bajo", "pulso")}

sec = lambda f: f / FPS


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


# ── Instrumentos (redondos: senos y pocos armónicos) ─────────────────────────────────────────
def arpa(m, vel=1.0, dec=1.4):
    f = mtof(m)
    n = int(dec * 2.5 * SR)
    t = tt(n)
    s = np.zeros(n)
    for k, a in ((1, 1.0), (2, 0.42), (3, 0.2), (4, 0.1), (5, 0.05), (6, 0.025)):
        s += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * k / dec)
    s *= np.minimum(t / 0.004, 1)
    return s * vel


def marimba(m, vel=1.0):
    """Pulso: seno con caída corta y un parcial 4:1 que se apaga enseguida (madera, no metal)."""
    f = mtof(m)
    n = int(0.45 * SR)
    t = tt(n)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.11) + 0.3 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.025) + 0.12 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t / 0.012)
    return s * np.minimum(t / 0.003, 1) * vel


def rhodes(m, dur, vel=1.0, cents=0.0, dec=1.6, idx0=0.6):
    f = mtof(m) * 2 ** (cents / 1200)
    n = int((dur + 1.2) * SR)
    t = tt(n)
    idx = idx0 * np.exp(-t / 0.2) + 0.08
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    s += 0.12 * np.sin(2 * np.pi * f * 7.1 * t) * np.exp(-t / 0.04)
    s *= 1 + 0.06 * np.sin(2 * np.pi * 3.2 * t)
    return s * env(n, 0.005, dec, dur, 0.3) * vel


def pad(notas, dur, cents):
    n = int((dur + 1.6) * SR)
    t = tt(n)
    s = np.zeros(n)
    for m in notas:
        f = mtof(m) * 2 ** (cents / 1200)
        ph = rng.uniform(0, 6.28)
        s += np.sin(2 * np.pi * f * t + ph) + 0.12 * np.sin(2 * np.pi * 2 * f * t + ph)
    s *= 1 + 0.05 * np.sin(2 * np.pi * 0.21 * t + rng.uniform(0, 6))
    e = np.minimum(t / 1.0, 1) * np.clip(1 - (t - dur) / 1.5, 0, 1)
    return s * e / len(notas)


def bajo(m, dur, vel=1.0, slide=False):
    f = mtof(m)
    n = int((dur + 0.35) * SR)
    t = tt(n)
    fr = f * (2 ** (-1 / 12 * np.clip(1 - t / 0.06, 0, 1))) if slide else np.full(n, f)
    w = 2 * np.pi * np.cumsum(fr) / SR
    s = np.sin(w) + 0.34 * np.sin(2 * w) * np.exp(-t / 0.18) + 0.11 * np.sin(3 * w) * np.exp(-t / 0.09)
    cuerpo = 0.55 + 0.45 * np.exp(-t / 0.6)
    return s * cuerpo * env(n, 0.008, 2.0, dur * 0.95, 0.07) * vel


# ── Armonía (Do mayor) ───────────────────────────────────────────────────────────────────────
#           raíz bajo  pad (abierto)        Rhodes (sin fundamental)  arpa (7 tonos, ≤ Do5)
C = {
    "Cmaj9": (36, [52, 55, 59, 62], [64, 67, 71, 74], [55, 59, 60, 62, 64, 67, 71]),
    "Am9":   (33, [52, 55, 59, 60], [60, 64, 67, 71], [57, 59, 60, 64, 67, 69, 71]),
    "Fmaj9": (41, [53, 57, 60, 64], [57, 60, 64, 67], [57, 60, 64, 65, 67, 69, 72]),
    "G69":   (43, [50, 55, 59, 64], [59, 62, 64, 69], [55, 59, 62, 64, 67, 69, 71]),
}
PROG = ["Cmaj9", "Am9", "Fmaj9", "G69"]
B_RESP = (25, 29)  # respiro 1500–1740
B_FIN = 68  # 4080


def acorde(bar):
    if bar >= B_FIN:
        return "Cmaj9"
    if bar < B_RESP[0]:
        return PROG[bar % 4]
    if bar < B_RESP[1]:
        return ["Am9", "Am9", "Fmaj9", "G69"][bar - B_RESP[0]]
    return PROG[(bar - B_RESP[1]) % 4]


acorde_f = lambda f: acorde(int(f // 60))

ARP_A = [0, 2, 4, 6, 5, 3, 4, 1]
ARP_B = [1, 3, 5, 6, 4, 2, 3, 5]
ARP_INTRO = [0, None, 3, None, 5, None, 4, None]
ADORNO = [2, 3, 4, 5, 6, 5, 4, 3, 2, 3, 4, 5, 6, 5, 4, 5]  # semicorcheas, una vez cada 4 compases
# bajo: (tiempo, intervalo, duración en tiempos, vel); None = paso cromático a la próxima raíz
OST = [(0, 0, 1.3, 1.0), (1.5, 0, 0.4, 0.55), (2, 7, 0.9, 0.8), (3, 12, 0.4, 0.6), (3.5, None, 0.45, 0.65)]
RH_OFF = [(0.5, 0.6), (1.5, 0.8), (2.5, 0.6), (3.5, 0.85)]
PULSO = [0, 12, 7, 12]  # semicorcheas sobre raíz+octava y quinta, dos octavas arriba del bajo

for bar in range(B_FIN):
    ch = acorde(bar)
    raiz, pv, rv, av = C[ch]
    sig_raiz = C[acorde(bar + 1)][0]
    resp = B_RESP[0] <= bar < B_RESP[1]
    for cents, pan in ((-7, -0.9), (7, 0.9)):
        add("pad", pad(pv, BAR, cents), bar * BAR, pan, 0.10)
    # Arpa
    if bar == 1:
        pass  # el tipeo hace de arpa
    elif bar < 4:
        for i, k in enumerate(ARP_INTRO):
            if k is not None:
                add("arpa", arpa(av[k], rng.uniform(0.5, 0.7)), pos(bar, i * 0.5), 0.4 + rng.uniform(-0.1, 0.1), 0.12, 0.004)
    elif resp:
        for i, k in enumerate(ARP_INTRO):
            if k is not None and i % 4 == 0:
                add("arpa", arpa(av[k], 0.55, 2.0), pos(bar, i * 0.5), 0.45, 0.11, 0.004)
    elif bar % 4 == 3 and bar >= 8:
        for i, k in enumerate(ADORNO):
            add("arpa", arpa(av[k], 0.45 + 0.25 * (i / 15), 1.0), (bar * 4 + i * 0.25) * BEAT, 0.3 + 0.015 * i, 0.10, 0.003)
    else:
        pat = ARP_A if bar % 2 == 0 else ARP_B
        for i, k in enumerate(pat):
            add("arpa", arpa(av[k], rng.uniform(0.55, 0.8)), pos(bar, i * 0.5), 0.4 + rng.uniform(-0.12, 0.12), 0.12, 0.004)
    if bar < 4:
        continue
    # Bajo
    for b, iv, d, v in OST:
        if resp:
            if b != 0:
                continue
            d, v = 3.6, 0.7
        nota = sig_raiz - 1 if iv is None else raiz + iv
        if iv is None and sig_raiz == raiz:
            nota = raiz + 10
        if iv == 12 and raiz + 12 > 50:
            nota = raiz  # el bajo no sube a la franja del Rhodes
        add("bajo", bajo(nota, d * BEAT, v, slide=(b == 0)), pos(bar, b), 0, 0.27, 0.003)
    # Rhodes a contratiempo (desde 480) y pulso de marimba
    if bar >= 8 and not resp:
        for b, v in RH_OFF:
            for j, m in enumerate(rv):
                for cents, pan in ((-4, -0.45), (4, -0.15)):
                    add("teclas", rhodes(m, 0.32 * BEAT, v * rng.uniform(0.9, 1.0), cents), pos(bar, b) + j * 0.004, pan, 0.05)
        for i in range(16):
            acento = 1.0 if i % 4 == 0 else 0.55 if i % 2 == 0 else 0.4
            add("pulso", marimba(raiz + 24 + PULSO[i % 4] - (12 if raiz + 36 > 79 else 0), acento * rng.uniform(0.9, 1.0)), (bar * 4 + i * 0.25) * BEAT, 0.25, 0.05, 0.002)
    elif resp and bar in (26, 28):
        for j, m in enumerate(rv):
            for cents, pan in ((-4, -0.45), (4, -0.15)):
                add("teclas", rhodes(m, 1.5 * BEAT, 0.55, cents), pos(bar, 1.5) + j * 0.012, pan, 0.05)


# ── Lo que pasa en la imagen (en tono, en tiempo, mismo espacio) ─────────────────────────────
def nota_arpa(f, idx, vel=0.75, pan=0.5, g=0.11, dec=1.6):
    add("arpa", arpa(C[acorde_f(f)][3][idx], vel, dec), sec(f), pan, g)


def acorde_rhodes(f, vel=0.6, dur=2.5, g=0.05):
    for j, m in enumerate(C[acorde_f(f)][2]):
        for cents, pan in ((-4, -0.45), (4, -0.15)):
            add("teclas", rhodes(m, dur, vel, cents, dec=2.2), sec(f) + j * 0.015, pan, g)


TIPEO = [0, 1, 2, 3, 4, 3, 2, 3, 4, 5, 4, 3, 2, 1]
for j, k in enumerate(TIPEO):
    f = 60 + j * 3.75
    if f > 110:
        break
    add("arpa", arpa(C[acorde_f(f)][3][k], 0.4 + 0.15 * np.sin(j / 3), 0.9), sec(f), 0.3 + 0.02 * j, 0.09)
for j, f in enumerate((120, 135, 150)):
    nota_arpa(f, 2 + j, 0.8, 0.35 + 0.1 * j)
acorde_rhodes(240, 0.7, 3.0, 0.055)
for j, f in enumerate((300, 315, 330, 345)):  # los cuatro nodos del mapa
    nota_arpa(f, 2 + j, 0.75, 0.3 + 0.1 * j)
for j, f in enumerate((480, 540, 600, 660)):  # etapas del huésped
    nota_arpa(f, 1 + j, 0.7, 0.45)
nota_arpa(720, 5, 0.8, 0.5)
nota_arpa(720, 2, 0.5, 0.35)
GUIAS = [900, 1020, 1140, 1260, 1380, 2040, 2160, 2280, 2400, 2820, 2940, 3060, 3180, 3540, 3660, 3780]
for j, f in enumerate(GUIAS):
    nota_arpa(f, (3, 4, 5, 4)[j % 4], 0.7, 0.55)
nota_arpa(1500, 2, 0.7, 0.45, dec=2.2)
acorde_rhodes(1500, 0.5, 2.5, 0.045)
nota_arpa(1620, 3, 0.6, 0.5, dec=2.2)
nota_arpa(1680, 4, 0.6, 0.55, dec=2.2)
for f in (1800, 2580, 3360):  # puentes: se enciende la herramienta siguiente
    acorde_rhodes(f, 0.6, 1.8, 0.05)
    nota_arpa(f, 6, 0.75, 0.5)
acorde_rhodes(3900, 0.65, 2.5, 0.05)  # repaso

t_fin = sec(B_FIN * 60)
resto = DUR - t_fin
raiz, pv, rv, av = C["Cmaj9"]
for j, m in enumerate(av + [72]):
    add("arpa", arpa(m, 0.55, 2.6), t_fin - 0.32 + j * 0.04, 0.2 + j * 0.03, 0.09)
add("arpa", arpa(64, 0.7, 3.5), t_fin, 0.4, 0.09)
for cents, pan in ((-7, -0.9), (7, 0.9)):
    add("pad", pad(pv, resto - 2.0, cents), t_fin, pan, 0.12)
for j, m in enumerate(rv):
    for cents, pan in ((-4, -0.45), (4, -0.15)):
        add("teclas", rhodes(m, resto - 1.5, 0.6, cents, dec=4.5), t_fin + j * 0.03, pan, 0.055)
add("bajo", bajo(36, resto - 1.0, 0.9), t_fin, 0, 0.27)

# ── Mezcla ───────────────────────────────────────────────────────────────────────────────────
EQ = {
    "pad": [butter(2, 1200, "lp", fs=SR, output="sos"), butter(1, 150, "hp", fs=SR, output="sos")],
    "arpa": [butter(2, 6500, "lp", fs=SR, output="sos"), butter(2, 280, "hp", fs=SR, output="sos")],
    "teclas": [butter(2, 4500, "lp", fs=SR, output="sos"), butter(2, 180, "hp", fs=SR, output="sos")],
    "bajo": [butter(2, 240, "lp", fs=SR, output="sos"), butter(2, 35, "hp", fs=SR, output="sos")],
    "pulso": [butter(2, 6000, "lp", fs=SR, output="sos"), butter(2, 250, "hp", fs=SR, output="sos")],
}
ENVIO = {"pad": 0.3, "arpa": 0.32, "teclas": 0.2, "bajo": 0.03, "pulso": 0.15}
n_ir = int(2.0 * SR)
ir = rng.standard_normal((n_ir, 2)) * np.exp(-tt(n_ir) / 0.5)[:, None]
ir[: int(0.022 * SR)] = 0
ir = sosfilt(butter(2, 4500, "lp", fs=SR, output="sos"), ir, axis=0)
ir = sosfilt(butter(1, 200, "hp", fs=SR, output="sos"), ir, axis=0)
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
st = sosfilt(butter(2, 30, "hp", fs=SR, output="sos"), st, axis=0)

t = tt(N)
F0, F1 = DUR_VIDEO - 2, DUR_VIDEO
gfin = np.interp(t, [0, F0, F1, DUR - 0.05, DUR], [1, 1, 10 ** (-12 / 20), 0.0, 0.0])
gfin = np.where(t < F0, 1.0, gfin)
st *= (np.minimum(t / 0.03, 1) * gfin)[:, None]


def lufs_aprox(x):
    y = sosfilt(butter(2, 60, "hp", fs=SR, output="sos"), x, axis=0)
    y = y + 0.58 * sosfilt(butter(1, 1500, "hp", fs=SR, output="sos"), y, axis=0)
    blk = int(0.4 * SR)
    hop = int(0.1 * SR)
    ms = np.array([np.mean(np.sum(y[i:i + blk] ** 2, axis=1)) for i in range(0, len(y) - blk, hop)])
    lk = -0.691 + 10 * np.log10(ms + 1e-12)
    ms = ms[lk > -70]
    rel = -0.691 + 10 * np.log10(np.mean(ms)) - 10
    ms = ms[-0.691 + 10 * np.log10(ms) > rel]
    return -0.691 + 10 * np.log10(np.mean(ms))


nv = int(SR * DUR_VIDEO)
for _ in range(3):
    st *= 10 ** ((-15 - lufs_aprox(st[:nv])) / 20)
    st = np.where(np.abs(st) > 0.7, np.sign(st) * (0.7 + 0.2 * np.tanh((np.abs(st) - 0.7) / 0.2)), st)
st *= min(1.0, 10 ** (-1.0 / 20) / np.max(np.abs(st)))

# Medición (APRENDIZAJES §9): correlación L/R, energía por bandas, pico y que el respiro baje.
L, Rc = st[:nv, 0], st[:nv, 1]
corr = np.corrcoef(L, Rc)[0, 1]
spec = np.abs(np.fft.rfft(st[:nv].mean(axis=1))) ** 2
fq = np.fft.rfftfreq(nv, 1 / SR)
bandas = {b: spec[(fq >= a) & (fq < z)].sum() / spec.sum() * 100 for b, (a, z) in {"<250": (0, 250), "250-1,5k": (250, 1500), "1,5-6k": (1500, 6000), ">6k": (6000, SR / 2)}.items()}
rms = lambda a, b: 20 * np.log10(np.sqrt(np.mean(st[int(a * SR):int(b * SR)] ** 2)) + 1e-12)

out = "public/musica/SuiteMarketing.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(np.round(st * 32767).astype("<i2").tobytes())
print(f"{out}: {DUR:.2f}s · LUFS aprox {lufs_aprox(st[:nv]):.1f} · pico {20*np.log10(np.max(np.abs(st))):.2f} dBFS")
print(f"correlación L/R {corr:.2f} · bandas " + " · ".join(f"{k} {v:.2f}%" for k, v in bandas.items()))
print(f"RMS Ads {rms(30, 48):.1f} dB · respiro {rms(51, 57):.1f} dB · Redes {rms(66, 82):.1f} dB")
