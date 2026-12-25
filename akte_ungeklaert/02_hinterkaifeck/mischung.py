# Mischt Stimme, Musik, Atmosphäre und Effekte, Lautheit -14 LUFS, schreibt Untertitel (.srt) und die fertige MP4
import os, json, numpy as np, soundfile as sf, subprocess
from scipy.signal import butter, sosfilt
H_ = os.path.dirname(os.path.abspath(__file__)); A = os.environ['AI']; Z = json.load(open(A + '/zeiten.json')); WOERTER = Z['woerter']; ENDE = Z['ende']; SR = 48000; N = int(ENDE * SR)
def ab(phrase, v=-.1):
    p = phrase.split()
    for i in range(len(WOERTER)):
        if [w[0].strip('.,:?!') for w in WOERTER[i:i + len(p)]] == p: return WOERTER[i][1] + v
    raise SystemExit('fehlt: ' + phrase)
B = os.path.abspath(H_ + '/../../sfx_basis')  # vorhandene Geräusche des Kanals
def L(n):
    if not n.startswith('_'): return sf.read(f'{A}/ton/{n}.wav')[0].astype('f4')
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{B}/{n[1:]}.mp3', '-ar', '48000', '-ac', '2', '-f', 'f32le', '-'], capture_output=True).stdout; x = np.frombuffer(r, 'f4').reshape(-1, 2); return x / np.abs(x).max()
v = sf.read(A + '/stimme.wav')[0].astype('f4'); v = v[:N]; v = np.pad(v, (0, N - len(v)))
v = sosfilt(butter(2, 65, 'high', fs=SR, output='sos'), v); v += .22 * sosfilt(butter(1, [90, 180], 'band', fs=SR, output='sos'), v) + .28 * sosfilt(butter(1, 4500, 'high', fs=SR, output='sos'), v)
e = np.sqrt(np.convolve(v ** 2, np.ones(2400) / 2400, 'same') + 1e-9); v *= np.minimum(1, (.09 / e) ** .35) * 1.0; v /= np.abs(v).max() / .8
akt = np.convolve((e > .012).astype('f4'), np.ones(int(.35 * SR)) / int(.35 * SR), 'same'); duck = 1 - .5 * np.clip(akt * 1.4, 0, 1)
bus = np.zeros((N + 9 * SR, 2), 'f4')
def leg(n, at, g):
    i = int(max(0, at) * SR); s = L(n) if isinstance(n, str) else n; s = s[:max(0, len(bus) - i)]; bus[i:i + len(s)] += s * g
kurve = np.ones(N, 'f4')
for u, o in [('In der Nacht', 'Er erzählt'), ('Die Tiere', 'Und im Dach'), ('Bewiesen', 'Was glaubst')]: kurve[int(ab(u) * SR):int(ab(o) * SR)] = .4
kurve = np.convolve(np.pad(kurve, 7200, 'edge'), np.ones(14401) / 14401, 'valid')[:N]
M = L('musik')[:N]; tt = np.arange(N) / SR; mord = ab('ermordet') + .45; w4 = ab('Vier Tage')
still = 1 - .93 * np.clip((tt - mord) / .15, 0, 1) * np.clip((w4 - tt) / .3, 0, 1) - .55 * np.clip((tt - ab('hörte er')) / .3, 0, 1) * np.clip((ab('Er ging mit') - tt) / .3, 0, 1)
leg(M * (duck * still)[:, None], 0, .30); leg(L('wind')[:N] * (kurve * (1 - .3 * np.clip(akt, 0, 1)))[:, None], 0, .15)
leg('einschlag', 0, .55)
for i in range(4): leg('_schritte', .25 + i * 99, .2)
leg('_whoosh', ab('Keine führt') + .1, .1); leg('einschlag', ab('Keine führt') + .3, .3); leg('_swish1', ab('Bayern'), .1); leg('einschlag', ab('Der einsame Hof'), .35); leg('_schritte', ab('Bauer Andreas'), .2)
h = ab('hörte er')
for i in range(6): leg('tritt', h + .1 + i * .62, .5); leg(f'knarren{i % 3 + 1}', h + .15 + i * .62, .13)
for i in range(4): leg('knarren3', ab('Er ging mit') + i * .45, .16)
leg('sog', ab('Und sah') - .9, .2); leg('puls', ab('Und sah') + .55, .55); leg('glocke', ab('niemanden') + .35, .2)
leg('_pop', ab('Er erzählt') + .1, .13); leg('_schritte', ab('Hilfe will'), .16)
a0 = ab('Am nächsten Abend'); dd = w4 - a0
for i in range(6): leg('_pop', a0 + dd * .42 + i * .3, .2); leg('puls', a0 + dd * .42 + i * .3, .16)
leg('einschlag', ab('ermordet') + .02, .55); leg('glocke', mord, .3)
dt = ab('Aus dem Kamin') - w4
for i in range(4): leg('_seite', w4 + i * dt / 4, .18)
leg('knarren2', ab('Die Tiere'), .18); leg('_schritte', ab('Die Tiere') + .1, .16); leg('sog', ab('noch da') - 1.5, .28); leg('einschlag', ab('noch da') + .05, .6); leg('puls', ab('noch da') + .5, .4)
leg('_schritte', ab('Dann durchsucht'), .2); leg('knarren1', ab('Dann durchsucht') + .6, .18); leg('papier', ab('Im Stroh'), .3); leg('papier', ab('Im Stroh') + .4, .22); leg('einschlag', ab('Mulden') + .1, .35)
leg('_swish2', ab('Ein Seil'), .14); leg('knarren2', ab('Ein Seil') + .4, .22)
for i in range(2): leg('knarren3', ab('Und im Dach') + .5 + i * .45, .24); leg('tritt', ab('Und im Dach') + .8 + i * .45, .4)
leg('_whoosh', ab('Von dort sieht'), .1); leg('sog', ab('Hat er die') - 1.5, .2); leg('einschlag', ab('Hat er die'), .5); leg('puls', ab('Hat er die') + .7, .5)
leg('einschlag', ab('Bewiesen') + .4, .45)
for i in range(10): leg('_pop', ab('Über hundert') + .05 + i * .11, .08)
leg('_seite', ab('Hunderttausend'), .25); leg('_tuer_zu', ab('Kein Täter') + .05, .3); leg('_swish1', ab('Jahrzehnte später'), .1)
for i in range(4): leg('_pop', ab('Jahrzehnte später') + .4 + i * .22, .11)
leg('einschlag', ab('Alle einigen') + .85, .4); leg('einschlag', ab('Den Namen') + .8, .5); leg('glocke', ab('Was glaubst') - .15, .25); leg('puls', WOERTER[-1][2] + .3, .5)
x = bus[:N] + v[:, None] * .95; x[-int(.6 * SR):] *= np.linspace(1, 0, int(.6 * SR))[:, None]; x /= max(1, np.abs(x).max() / .98); sf.write(A + '/mix.wav', x, SR)
def ts(t): t = max(0, t); return f'{int(t//3600):02d}:{int(t//60)%60:02d}:{int(t)%60:02d},{int(t*1000)%1000:03d}'
c = []; zl = []
for i, w in enumerate(WOERTER):
    c.append(w)
    if w[0][-1] in '.?!' or len(' '.join(q[0] for q in c)) > 34 or (w[0][-1] in ',:' and len(c) > 2): zl.append(c); c = []
if c: zl.append(c)
open(H_ + '/7_untertitel.srt', 'w').write('\n'.join(f"{i+1}\n{ts(q[0][1])} --> {ts(min(q[-1][2]+.2, zl[i+1][0][1] if i+1 < len(zl) else 9e9))}\n{' '.join(y[0] for y in q)}\n" for i, q in enumerate(zl)))
ziel = 'I=-14:TP=-1.2:LRA=11'; r = subprocess.run(['ffmpeg', '-hide_banner', '-i', A + '/mix.wav', '-af', f'loudnorm={ziel}:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; j = json.loads(r[r.rindex('{'):])
af = f"loudnorm={ziel}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000"
if os.path.exists(A + '/stumm.mp4'):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A + '/stumm.mp4', '-i', A + '/mix.wav', '-af', af, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '14M', '-bufsize', '28M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', H_ + '/AKTE_UNGEKLAERT_02_HINTERKAIFECK.mp4'], check=True)
print('fertig', ENDE)
