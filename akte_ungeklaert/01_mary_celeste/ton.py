# Musik + Geräusche komplett selbst synthetisiert (0 Credits, keine fremden Rechte). Aufruf: python ton.py AUSGABEORDNER
import numpy as np, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
O = sys.argv[1]; os.makedirs(O, exist_ok=True); SR = 48000; R = np.random.default_rng(1872)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def t(s): return np.arange(int(s * SR)) / SR
def langsam(n, f): # weiche Zufallskurve 0..1
    k = int(n / SR * f) + 4; return np.interp(np.arange(n) / n * (k - 1), np.arange(k), R.random(k))
def hall(x, s=3.5, dunkel=2600):
    n = int(s * SR); out = []
    for _ in range(2):
        ir = lp(R.standard_normal(n), dunkel) * np.exp(-np.arange(n) / SR * 6.9 / s); ir /= np.sqrt((ir**2).sum()); out.append(fftconvolve(x, ir))
    return np.stack(out, 1)
def save(name, x, peak=0.89):
    if x.ndim == 1: x = np.stack([x, x], 1)
    x = x / np.abs(x).max() * peak; wavfile.write(f'{O}/{name}.wav', SR, (x * 32767).astype(np.int16)); print(name, round(len(x) / SR, 1), 's')

# --- Meer + Wind + knarrendes Holz (96 s)
N = 96 * SR; st = []
for ch in range(2):
    n = R.standard_normal(N)
    meer = lp(n, 420) * 3 * (0.35 + langsam(N, 0.22)) + bp(n, 500, 2600) * 0.35 * langsam(N, 0.3) ** 2
    w = R.standard_normal(N); wind = bp(w, 260, 520) * (0.2 + langsam(N, 0.35)) + bp(w, 700, 950) * 0.6 * langsam(N, 0.25) ** 3
    st.append(meer * 0.5 + wind * 0.5)
save('meer', hp(np.stack(st, 1).T, 45).T)
def knarren(d, f):
    n = int(d * SR); ph = np.cumsum(np.interp(np.arange(n) / n, [0, .3, .7, 1], [28, 60, 44, 20]) * (1 + .25 * (langsam(n, 30) - .5))) / SR
    imp = np.zeros(n); imp[1:] = np.diff(np.floor(ph)) * (0.5 + R.random(n - 1)); x = sum(bp(imp, a * f, a * f * 1.12) * g for a, g in [(1, 1), (2.3, .7), (3.9, .4), (6.1, .2)])
    return x * np.sin(np.pi * np.arange(n) / n) ** .6
for i, (d, f) in enumerate([(1.3, 240), (1.8, 190), (0.9, 310)]): save(f'knarren{i+1}', hall(np.pad(knarren(d, f), (0, SR)), 1.2) * .5 + np.pad(knarren(d, f), (0, SR + int(1.2 * SR) - 1))[:, None] * .5)

# --- Einschlag, Sog, Glocke, Herz, Wasser, Papier
x = t(3); save('einschlag', hall(np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-x * 14)) / SR) * np.exp(-x * 2.2) + lp(R.standard_normal(len(x)), 900) * np.exp(-x * 22) * 1.5, 3) + 0)
x = t(1.6); save('sog', bp(R.standard_normal(len(x)), 300, 3000) * (x / 1.6) ** 3 * np.minimum(1, (1.6 - x) / .04))
x = t(5); g = sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * d) for f, a, d in [(311, 1, .8), (622 * 1.004, .6, 1.2), (746, .5, 1.5), (933, .3, 2.2), (1340, .25, 3.5), (1770, .15, 5)]); save('glocke', hall(g * np.minimum(1, x / .002), 3))
x = t(2.4); w = sum(np.where(x > s, np.sin(2 * np.pi * (500 + 900 * R.random()) * (x - s) * (1 + 2.5 * (x - s))) * np.exp(-(x - s) * 38), 0) * R.random() for s in np.sort(R.random(26)) * 1.9); save('wasser', hall(w + bp(R.standard_normal(len(x)), 300, 1400) * .12 * np.sin(np.pi * x / 2.4), 1.4))
x = t(.55); save('papier', hp(R.standard_normal(len(x)), 1800) * (langsam(len(x), 45) ** 3) * np.sin(np.pi * x / .55))
x = t(1.1); save('puls', sum(np.where(x > s, np.sin(2 * np.pi * 47 * (x - s)) * np.exp(-(x - s) * 13), 0) * g for s, g in [(0, 1), (.28, .7)]))

# --- Musik: dunkler Drone in d-Moll + tiefes Cello + einzelne Klaviertöne, wird zur Mitte dichter (96 s)
x = t(96); mu = np.zeros((N, 2))
for ch in range(2):
    for f, a in [(36.71, .8), (73.42, 1), (110, .45), (146.83, .25)]:
        for det in (-.18, .13, .31): mu[:, ch] += a * np.sin(2 * np.pi * (f + det * (1 if ch else -1)) * x + R.random() * 6) * (.55 + .45 * langsam(N, .12))
def cello(f, d):
    y = t(d); v = 1 + .004 * np.sin(2 * np.pi * 5.1 * y) * np.minimum(1, y / 1.5); ph = 2 * np.pi * np.cumsum(f * v) / SR
    s = sum(np.sin(k * ph) / k ** 1.25 for k in range(1, 14)); return lp(s, 900) * np.minimum(1, y / 1.3) * np.minimum(1, (d - y) / 1.6)
def klav(f, d=5):
    y = t(d); return sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * y) * np.exp(-y * (.7 + .45 * k)) / k ** 1.4 for k in range(1, 9)) * np.minimum(1, y / .004)
dry = np.zeros(N + 8 * SR)
def put(s, at, g): i = int(at * SR); dry[i:i + len(s)] += s[:max(0, len(dry) - i)] * g
for at, f, g in [(6, 73.42, .5), (13, 87.31, .55), (20, 82.41, .5), (27, 69.3, .6), (34, 73.42, .7), (41, 116.54, .6), (48, 110, .75), (55, 103.83, .8), (62, 98, .75), (69, 73.42, .55), (77, 69.3, .5), (84, 73.42, .5)]: put(cello(f, 7.6), at, g)
for at, f, g in [(3, 293.66, .5), (10, 349.23, .4), (17, 277.18, .45), (24, 440, .35), (31, 293.66, .45), (38, 466.16, .4), (45, 415.3, .45), (52, 349.23, .5), (59, 277.18, .5), (66, 293.66, .45), (73, 220, .5), (80, 277.18, .4), (86, 146.83, .6)]: put(klav(f), at, g)
mu = mu * .22 + hall(dry, 4.5, 3200)[:N] * .5 + dry[:N, None] * .25
mu *= np.minimum(1, x / 1.2)[:, None]; save('musik', mu)
