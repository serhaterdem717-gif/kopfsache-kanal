# Wind und dumpfe Dielenschritte (selbst erzeugt). Übrige Klänge: ../01_mary_celeste/ton.py
import numpy as np, sys
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000; R = np.random.default_rng(1922); N = 96 * SR
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
z = lambda f: np.interp(np.arange(N) / SR, np.arange(int(96 * f) + 3) / f, R.random(int(96 * f) + 3))
def save(n, x): wavfile.write(f'{sys.argv[1]}/{n}.wav', SR, (x / np.abs(x).max() * .89 * 32767).astype('<i2'))
save('wind', np.stack([(lambda w: bp(w, 180, 420) * (.25 + z(.3)) + bp(w, 520, 760) * .9 * z(.25) ** 2 + bp(w, 1100, 1350) * .5 * z(.4) ** 4)(R.standard_normal(N)) for _ in range(2)], 1))
t = np.arange(int(.5 * SR)) / SR; x = np.sin(2 * np.pi * (62 * t + 30 / 25 * (1 - np.exp(-25 * t)))) * np.exp(-t * 13) + bp(R.standard_normal(len(t)), 120, 700) * np.exp(-t * 40) * .8; save('tritt', np.stack([x, x], 1))
