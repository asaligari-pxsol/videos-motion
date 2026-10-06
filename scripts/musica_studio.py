"""Música original del video «Studio» (16:9, sin voz en off) · 06/10/2026.

Compuesta y sintetizada acá, nota por nota: sin samples, sin temas de terceros y sin ningún audio
de la PC. Pedido: UPBEAT pero SIN drums (ni batería ni percusión de ningún tipo), diseño
de sonido y estéreo pensado, que los elementos NO se pisen, pocas capas, escala menor que relaje y
sea placentera, nada pinchudo y SIN LEADS. Lo que rechazó antes y no se repite: «todo como
monofónico… parece un ringtone» → nada de dientes de sierra, ni melodía al frente, ni efectos
sueltos. Color de referencia: Gondwana Records / Matthew Halsall (modal, arpa en arpegios,
contrabajo en ostinato, mucho aire).

Decisiones:
  · La dórico (A dorian), 120 bpm exactos. 30 fps → 1 tiempo = 15 frames, 1 compás = 60 frames.
  · Progresión de 4 compases sin tensión, toda dentro del modo: Am9 – D9 – Gmaj9 – Em9
    (el D9 con fa# es lo que la hace dórica y luminosa). Voicings abiertos, sin fundamental en las
    teclas (la pone el bajo).
  · CUATRO capas, cada una con su lugar en frecuencia y en el estéreo:
      1. Bajo redondo (seno + un poco de triángulo, pasa-bajos 260 Hz) · centro · 40–250 Hz.
         Ostinato sincopado simple: 1 · «y» del 2 · «y» del 3 · aproximación en el «y» del 4.
      2. Rhodes suave (FM de índice bajo, campana leve) en los contratiempos · 30 % izquierda ·
         200–1500 Hz. Es el «upbeat» sin batería.
      3. Arpa punteada en corcheas rectas, una octava arriba del Rhodes · 40 % derecha ·
         440 Hz–4 kHz, pasa-bajos 5 kHz (nada filoso).
      4. Pad cálido muy bajo, abierto, desafinado ±7 cents y abierto L/R · sólo sostiene.
    Reverb compartida por convolución con IR sintética (2,2 s, oscura), poco envío al bajo.
  · Lo que pasa en la imagen es parte de la banda, en tono, en tiempo y en el mismo espacio:
    tarjetas y recuadros guía = una nota de arpa del acorde (todos caen en tiempos fuertes).
  · Forma (frames):
      0–240      pad + arpa livianos; tipeo 60–110 = semicorcheas de arpa muy suaves en notas
                 del acorde; tarjetas 120/135/150 = tres notas subiendo
      240        portada: acorde de Rhodes + entra el bajo
      360–720    entra el Rhodes a contratiempo; tarjetas 360/420/480/540 suben; título 600
      720–1380   banda completa; guías 780/900/1020/1140/1260
      1380–1620  respiro: pad + bajo suave + Rhodes muy espaciado; acentos 1380/1500/1560
      1620–2940  vuelve completa; guías; cambio de escena 2340 (acorde de Rhodes suave)
      2940–3180  glissando de arpa al Am9 final, que queda sonando y decae
  · Mezcla conservadora: ~−16 LUFS (aprox. con ponderación K simplificada), pico ≤ −1 dBFS,
    fade 104→106 s (queda algo suave sonando al corte) y cola hasta 109 s.

Uso: python scripts/musica_studio.py   (escribe public/musica/Studio.wav; semilla fija)
"""
import wave

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
FPS = 30
rng = np.random.default_rng(20261006)
DUR_VIDEO = 3180 / FPS  # 106 s
DUR = DUR_VIDEO + 3.0  # cola de reverb
BEAT = 0.5
BAR = 4 * BEAT
SW = 0.52  # corcheas casi rectas
N = int(SR * DUR)
BUS = {k: np.zeros((N, 2)) for k in ("pad", "arpa", "teclas", "bajo")}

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
    for k, a in ((1, 1.0), (2, 0.28), (3, 0.09), (4, 0.03)):
        s += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * k / dec)
    s *= np.minimum(t / 0.004, 1)  # ataque de yema, no de uña
    return s * vel


def rhodes(m, dur, vel=1.0, cents=0.0, dec=1.6, idx0=0.55):
    f = mtof(m) * 2 ** (cents / 1200)
    n = int((dur + 1.2) * SR)
    t = tt(n)
    idx = idx0 * np.exp(-t / 0.2) + 0.08
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
    s += 0.06 * np.sin(2 * np.pi * f * 7.1 * t) * np.exp(-t / 0.03)  # campana leve
    s *= 1 + 0.06 * np.sin(2 * np.pi * 3.2 * t)
    return s * env(n, 0.005, dec, dur, 0.35) * vel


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
    """Bajo cálido de dedo (pedido, 06/10: «más cálido y blusero, MUY SIMPLE»):
    fundamental + armónicos suaves que se apagan rápido (el golpe del dedo) y cuerpo que sostiene.
    `slide`: entra deslizando medio tono desde abajo en 60 ms, el gesto blusero."""
    f = mtof(m)
    n = int((dur + 0.35) * SR)
    t = tt(n)
    fr = f * (2 ** (-1 / 12 * np.clip(1 - t / 0.06, 0, 1))) if slide else np.full(n, f)
    w = 2 * np.pi * np.cumsum(fr) / SR
    s = np.sin(w) + 0.32 * np.sin(2 * w) * np.exp(-t / 0.18) + 0.1 * np.sin(3 * w) * np.exp(-t / 0.09)
    cuerpo = 0.55 + 0.45 * np.exp(-t / 0.6)  # pierde un poco de brillo y queda el cuerpo
    return s * cuerpo * env(n, 0.008, 2.0, dur * 0.95, 0.09) * vel


# ── Armonía (La dórico) ──────────────────────────────────────────────────────────────────────
#          raíz bajo  pad (abierto)        Rhodes (sin fundamental)  arpa (7 tonos subiendo)
C = {
    "Am9":   (33, [52, 57, 59, 64], [60, 64, 67, 71], [69, 71, 72, 76, 79, 81, 84]),
    "D9":    (38, [50, 57, 60, 64], [60, 64, 66, 69], [69, 72, 74, 76, 78, 81, 84]),
    "Gmaj9": (31, [50, 55, 57, 62], [59, 62, 66, 69], [67, 69, 71, 74, 78, 79, 83]),
    "Em9":   (40, [52, 55, 59, 62], [55, 59, 62, 66], [66, 67, 71, 74, 76, 79, 83]),
}
# Corrección (06/10): el arpa iba demasiado alta (hasta Do7 en las guías) y, al ser un
# sonido tan redondo, saturaba los parlantes de la PC. Toda el arpa baja una octava: queda entre
# Fa#3 y Do5, y las notas de las guías ya no suben otra octava encima.
C = {k: (r, p, rh, [m - 12 for m in a]) for k, (r, p, rh, a) in C.items()}
PROG = ["Am9", "D9", "Gmaj9", "Em9"]
B_RESP = (23, 27)  # respiro 1380–1620
B_FIN = 49  # 2940


def acorde(bar):
    if bar >= B_FIN:
        return "Am9"
    if bar < B_RESP[0]:
        return PROG[bar % 4]
    if bar < B_RESP[1]:
        return ["Am9", "Am9", "D9", "D9"][bar - B_RESP[0]]
    return PROG[(bar - B_RESP[1]) % 4]  # vuelve a empezar en Am9 (bar 48 = D9 → Am9, IV–i dórico)


acorde_f = lambda f: acorde(int(f // 60))

ARP_A = [0, 2, 4, 6, 5, 3, None, 1]
ARP_B = [1, 3, 5, None, 4, 6, 3, None]
ARP_INTRO = [0, None, 3, None, 5, None, 4, None]  # negras: liviano
# bajo: (tiempo, intervalo, duración en tiempos, vel)
# Tres notas por compás y nada más: la fundamental larga entrando con slide, la quinta en el 3 y,
# en el «y» del 4, la nota de paso medio tono abajo de la próxima fundamental (el giro blues).
OST = [(0, 0, 1.9, 1.0), (2, 7, 1.2, 0.75), (3.5, None, 0.45, 0.6)]
RH_OFF = [(0.5, 0.55), (1.5, 0.75), (2.5, 0.55), (3.5, 0.8)]

for bar in range(B_FIN):
    ch = acorde(bar)
    raiz, pv, rv, av = C[ch]
    sig_raiz = C[acorde(bar + 1)][0]
    resp = B_RESP[0] <= bar < B_RESP[1]
    # 4 · Pad: un acorde por compás, abierto L/R por desafinación
    for cents, pan in ((-7, -0.9), (7, 0.9)):
        add("pad", pad(pv, BAR, cents), bar * BAR, pan, 0.11)
    # 3 · Arpa
    if bar == 1:
        pass  # el tipeo hace de arpa en este compás
    elif bar < 12 and not resp:
        dens = ARP_INTRO if bar < 6 else [k if i % 2 == 0 or i == 5 else None for i, k in enumerate(ARP_A)]
        for i, k in enumerate(dens):
            if k is not None:
                add("arpa", arpa(av[k], rng.uniform(0.5, 0.7)), pos(bar, i * 0.5), 0.4 + rng.uniform(-0.1, 0.1), 0.12, 0.004)
    elif not resp:
        pat = ARP_A if bar % 2 == 0 else ARP_B
        for i, k in enumerate(pat):
            if k is not None:
                add("arpa", arpa(av[k], rng.uniform(0.5, 0.8)), pos(bar, i * 0.5), 0.4 + rng.uniform(-0.12, 0.12), 0.12, 0.004)
    if bar < 4:
        continue
    # 1 · Bajo
    for b, iv, d, v in OST:
        if resp:
            if b != 0:
                continue
            d, v = 3.6, 0.7  # una redonda suave por compás
        nota = sig_raiz - 1 if iv is None else raiz + iv
        if iv is None and sig_raiz == raiz:
            nota = raiz + 12 - 2  # séptima menor arriba si no cambia el acorde
        add("bajo", bajo(nota, d * BEAT, v, slide=(b == 0)), pos(bar, b), 0, 0.27, 0.003)
    # 2 · Rhodes a contratiempo (desde 360)
    if bar >= 6 and not resp:
        for b, v in RH_OFF:
            for j, m in enumerate(rv):
                for cents, pan in ((-4, -0.45), (4, -0.15)):
                    add("teclas", rhodes(m, 0.32 * BEAT, v * rng.uniform(0.9, 1.0), cents), pos(bar, b) + j * 0.004, pan, 0.045)
    elif resp and bar in (24, 26):  # muy espaciado: un acorde en el «y» del 2
        for j, m in enumerate(rv):
            for cents, pan in ((-4, -0.45), (4, -0.15)):
                add("teclas", rhodes(m, 1.5 * BEAT, 0.55, cents), pos(bar, 1.5) + j * 0.012, pan, 0.05)


# ── Lo que pasa en la imagen (en tono, en tiempo, mismo espacio) ─────────────────────────────
def nota_arpa(f, idx, oct=0, vel=0.75, pan=0.5, g=0.11, dec=1.6):
    add("arpa", arpa(C[acorde_f(f)][3][idx] + oct, vel, dec), sec(f), pan, g)


def acorde_rhodes(f, vel=0.6, dur=2.5, g=0.05):
    for j, m in enumerate(C[acorde_f(f)][2]):
        for cents, pan in ((-4, -0.45), (4, -0.15)):
            add("teclas", rhodes(m, dur, vel, cents, dec=2.2), sec(f) + j * 0.015, pan, g)


# tipeo 60–110: semicorcheas muy suaves en tonos del acorde (sube y baja como una frase de arpa)
TIPEO = [0, 1, 2, 3, 4, 3, 2, 3, 4, 5, 4, 3, 2, 1]
for j, k in enumerate(TIPEO):
    f = 60 + j * 3.75
    if f > 110:
        break
    add("arpa", arpa(C[acorde_f(f)][3][k], 0.4 + 0.15 * np.sin(j / 3), 0.9), sec(f), 0.3 + 0.02 * j, 0.09)
# tres tarjetas
for j, f in enumerate((120, 135, 150)):
    nota_arpa(f, 2 + j, 0, 0.8, 0.35 + 0.1 * j)
# portada
acorde_rhodes(240, 0.65, 3.0, 0.055)
# etapas: suben
for j, f in enumerate((360, 420, 480, 540)):
    nota_arpa(f, 1 + j, 0, 0.7, 0.45)
nota_arpa(600, 5, 0, 0.8, 0.5)
nota_arpa(600, 2, 0, 0.5, 0.35)
# guías
GUIAS = [780, 900, 1020, 1140, 1260, 1740, 1860, 1980, 2100, 2220, 2460, 2580, 2700, 2820]
for j, f in enumerate(GUIAS):
    nota_arpa(f, (3, 4, 5, 4)[j % 4], 0, 0.7, 0.55)
# respiro: acentos suaves
nota_arpa(1380, 2, 0, 0.7, 0.45, dec=2.2)
acorde_rhodes(1380, 0.5, 2.5, 0.045)
nota_arpa(1500, 3, 0, 0.6, 0.5, dec=2.2)
nota_arpa(1560, 4, 0, 0.6, 0.55, dec=2.2)
# cambio de escena
acorde_rhodes(2340, 0.5, 2.0, 0.04)

# cierre: glissando corto de arpa al Am9, que queda sonando
t_fin = sec(2940)
resto = DUR - t_fin
raiz, pv, rv, av = C["Am9"]
gl = av + [m + 12 for m in av[:4]]
for j, m in enumerate(gl):
    add("arpa", arpa(m, 0.55, 2.6), t_fin - 0.42 + j * 0.04, 0.2 + j * 0.03, 0.09)
add("arpa", arpa(69, 0.7, 3.5), t_fin, 0.4, 0.09)
for cents, pan in ((-7, -0.9), (7, 0.9)):
    add("pad", pad(pv, resto - 2.0, cents), t_fin, pan, 0.12)
for j, m in enumerate(rv):
    for cents, pan in ((-4, -0.45), (4, -0.15)):
        add("teclas", rhodes(m, resto - 1.5, 0.6, cents, dec=4.5), t_fin + j * 0.03, pan, 0.055)
add("bajo", bajo(33, resto - 1.0, 0.9), t_fin, 0, 0.27)

# ── Mezcla: cada bus en su franja, sala compartida ───────────────────────────────────────────
EQ = {
    "pad": [butter(2, 1200, "lp", fs=SR, output="sos"), butter(1, 150, "hp", fs=SR, output="sos")],
    "arpa": [butter(2, 5000, "lp", fs=SR, output="sos"), butter(2, 300, "hp", fs=SR, output="sos")],
    "teclas": [butter(2, 2200, "lp", fs=SR, output="sos"), butter(2, 180, "hp", fs=SR, output="sos")],
    "bajo": [butter(2, 220, "lp", fs=SR, output="sos"), butter(2, 35, "hp", fs=SR, output="sos")],
}
ENVIO = {"pad": 0.3, "arpa": 0.38, "teclas": 0.22, "bajo": 0.03}
n_ir = int(2.2 * SR)
ir = rng.standard_normal((n_ir, 2)) * np.exp(-tt(n_ir) / 0.55)[:, None]
ir[: int(0.022 * SR)] = 0  # pre-delay
ir = sosfilt(butter(2, 4000, "lp", fs=SR, output="sos"), ir, axis=0)
ir = sosfilt(butter(1, 200, "hp", fs=SR, output="sos"), ir, axis=0)  # sin embarrar graves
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

# envolvente general: fade-in mínimo; fade 104→106 s hasta −12 dB (sigue sonando suave al corte)
# y luego a cero en 109 s
t = tt(N)
gfin = np.interp(t, [0, 104, 106, DUR - 0.05, DUR], [1, 1, 10 ** (-12 / 20), 0.0, 0.0])
gfin = np.where(t < 104, 1.0, gfin)
st *= (np.minimum(t / 0.03, 1) * gfin)[:, None]


def lufs_aprox(x):
    """Ponderación K simplificada (HP 60 Hz + realce suave de agudos) con compuerta −70/−10."""
    y = sosfilt(butter(2, 60, "hp", fs=SR, output="sos"), x, axis=0)
    y = y + 0.58 * sosfilt(butter(1, 1500, "hp", fs=SR, output="sos"), y, axis=0)  # ≈ +4 dB arriba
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
    st *= 10 ** ((-16 - lufs_aprox(st[:nv])) / 20)
    st = np.where(np.abs(st) > 0.7, np.sign(st) * (0.7 + 0.2 * np.tanh((np.abs(st) - 0.7) / 0.2)), st)
st *= min(1.0, 10 ** (-1.0 / 20) / np.max(np.abs(st)))

out = "public/musica/Studio.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(np.round(st * 32767).astype("<i2").tobytes())
print(f"{out}: {DUR:.2f}s · LUFS aprox {lufs_aprox(st[:nv]):.1f} · pico {20*np.log10(np.max(np.abs(st))):.2f} dBFS")
