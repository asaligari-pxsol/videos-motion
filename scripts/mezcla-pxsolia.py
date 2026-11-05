# Mezcla de música + efectos para el video de adopción Pxsol IA (16:9 inmersivo y reel 9:16).
# Las dos composiciones comparten la línea de tiempo (1362 frames a 30 fps), así que la misma
# pista sirve para las dos.
#
# Música: «Way To Freedom» (compilación «Acoustic Inspiring Travel», Infraction), TEMA 3 de la
# compilación (282,7 s a 428 s). Los videos del 04/11 usaron el tema 1 (9,605 s y 82,475 s).
# La subida del tema 3 (300,0 s) cae en el velo «Corre sola, todos los días.» (frame 518 = 17,27 s).
#
# Efectos: sintetizados (sin samples), suaves, afinados en la tonalidad del tema, ~10-13 dB debajo
# de la música. Mezcla final suave: ≈ −21 LUFS integrado, techo ≤ −6 dBTP (pedido: que no moleste).
#
# Uso: python -X utf8 scripts/mezcla-pxsolia.py <track.mp3> <salida.wav> [<tonica_hz>]
import subprocess, sys, wave
import numpy as np

SR = 48000
FPS = 30
TOTAL_F = 1362
DUR = TOTAL_F / FPS
MUS_DESDE = 282.733          # 300,0 s (subida) − 17,267 s (frame 518)
EJE_DESDE, EJE_LEN = 147, 72


def fr(base):
    """Frame de la línea de tiempo «base» (sin la frase de Producto) → segundos del video final."""
    f = base if base < EJE_DESDE else base + EJE_LEN
    return f / FPS


def leer_musica(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{MUS_DESDE:.3f}", "-t", f"{DUR + 0.5:.3f}", "-i", path,
                          "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()
    n = int(DUR * SR)
    a = a[:n] if len(a) >= n else np.pad(a, ((0, n - len(a)), (0, 0)))
    t = np.arange(n) / SR
    fade_in = np.clip(t / 0.35, 0, 1)
    fade_out = np.clip((DUR - t) / 2.6, 0, 1) ** 1.5
    return a * (fade_in * fade_out)[:, None]


def env(n, att, dec):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(att, 1e-4)) * np.exp(-np.maximum(0, t - att) / dec)


def tono(f0, dur, att=0.004, dec=0.12, armon=(1, 2, 3), amps=(1, 0.35, 0.12)):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum(a * np.sin(2 * np.pi * f0 * h * t) for h, a in zip(armon, amps))
    return s * env(n, att, dec)


def clic(dur=0.06):
    n = int(dur * SR); rng = np.random.default_rng(7)
    ruido = rng.standard_normal(n) * env(n, 0.0008, 0.006)
    # paso alto simple (diferencia) para que suene «tic» y no golpe
    ruido = np.diff(np.concatenate([[0], ruido]))
    return 0.5 * ruido + 0.25 * tono(2600, dur, 0.0005, 0.008, (1,), (1,))


def whoosh(dur=0.7, f_lo=300, f_hi=1800):
    n = int(dur * SR); rng = np.random.default_rng(11)
    r = rng.standard_normal(n)
    # filtro pasabanda barrido: sumamos senoidales moduladas en vez de filtrar ruido largo (más limpio)
    t = np.arange(n) / SR
    fc = f_lo * (f_hi / f_lo) ** (t / dur)
    fase = 2 * np.pi * np.cumsum(fc) / SR
    s = 0.6 * np.sin(fase) * (0.5 + 0.5 * np.abs(r) ** 0.2)
    k = np.hanning(n) ** 1.6
    # suavizado del ruido residual
    s = np.convolve(s, np.ones(24) / 24, mode="same")
    return s * k


def pad_suave(f0, dur=1.2):
    return tono(f0, dur, 0.06, 0.45, (1, 1.5, 2), (1, 0.4, 0.3))


def colocar(buf, s, t, gain_db, pan=0.0):
    g = 10 ** (gain_db / 20)
    i = int(t * SR)
    if i >= len(buf):
        return
    s = s[: len(buf) - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(s), 0] += s * g * l * 1.414
    buf[i:i + len(s), 1] += s * g * r * 1.414


def efectos(n, tonica):
    E = np.zeros((n, 2), dtype=np.float64)
    q = tonica            # tónica
    v = tonica * 1.5      # quinta
    o = tonica * 2        # octava
    lista = []
    def add(nombre, s, base, db, pan=0.0):
        t = fr(base); colocar(E, s, t, db, pan); lista.append((nombre, round(t, 2), db))
    # velos con título: whoosh muy leve al entrar
    for base in (120, 288, 446, 618, 858, 998):
        add(f"whoosh velo {base}", whoosh(0.8), base - 3, -23)
    # tipeo: ticks muy bajos mientras se escribe el pedido
    for k, base in enumerate(range(180, 234, 4)):
        add("tecla", clic(0.03), base, -28, pan=0.15 if k % 2 else -0.15)
    # clics del cursor: enviar, «Hoy» y «Guardar en la base»
    for base in (264, 616, 1162):
        add(f"clic {base}", clic(), base, -22)
    # anillo rojo = decisión humana: un tono suave en la tónica
    for base in (266, 1164):
        add(f"tono decisión {base}", tono(o, 0.6, 0.004, 0.22), base + 1, -29)
    # estados que se encienden en verde: «tick» en la quinta
    for base in (384, 524):
        add(f"tick activa {base}", tono(v * 2, 0.35, 0.002, 0.09), base, -27)
    for i in range(4):
        add(f"tick exitosa {i}", tono(v * 2, 0.25, 0.002, 0.07), 584 + i * 6, -24)
    # recortes que se elevan (pop-outs)
    for base in (352, 500):
        add(f"pop {base}", tono(q * 2, 0.4, 0.01, 0.14, (1, 2), (1, 0.2)), base, -26)
    # filas de la entrega, de a una
    for j in range(4):
        add(f"fila {j}", tono(o * (1 + j * 0.125), 0.22, 0.002, 0.06, (1,), (1,)), 734 + j * 12, -24)
    # tarjeta del total
    add("total", pad_suave(q * 2, 1.4), 796, -27)
    # cierre: logo
    add("cierre", pad_suave(q, 2.2), 1202, -24)
    return E, lista


def main():
    track, out = sys.argv[1], sys.argv[2]
    tonica = float(sys.argv[3]) if len(sys.argv) > 3 else 164.81  # Mi
    M = leer_musica(track).astype(np.float64)
    E, lista = efectos(len(M), tonica)
    # MUS_DB: ganancia de la música (el tema viene a ≈ −8,7 LUFS; −13 dB la deja en ≈ −21,7 LUFS).
    # SFX_DB: corrimiento de todos los efectos respecto de la tabla de arriba.
    import os
    mus_db = float(os.environ.get("MUS_DB", "-12"))
    sfx_db = float(os.environ.get("SFX_DB", "-6"))
    if os.environ.get("SOLO") == "sfx":
        M = M * 0
    if os.environ.get("SOLO") == "musica":
        E = E * 0
    mezcla = M * 10 ** (mus_db / 20) + E * 10 ** (sfx_db / 20)
    mezcla = np.clip(mezcla, -1, 1)
    pcm = (mezcla * 32767).astype("<i2")
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    for nombre, t, db in lista:
        print(f"{t:6.2f}s  {db:>4} dB  {nombre}")


if __name__ == "__main__":
    main()
