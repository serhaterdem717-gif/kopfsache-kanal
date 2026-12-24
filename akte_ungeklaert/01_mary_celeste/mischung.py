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
for u, o in [('Das Ziel', 'An Bord sind'), ('Im Laderaum', 'Als Männer'), ('Vorräte', 'Aber das Beiboot'), ('Der letzte Eintrag', 'nahe der Insel'), ('Im Rumpf', 'Glaubte Briggs'), ('Oder fürchtete', 'Von den zehn')]: kurve[int(ab(u) * SR):int(ab(o) * SR)] = .35
kurve[int(ab('Danach') * SR):int(ab('Warum verlässt') * SR)] = .03; kurve = np.convolve(np.pad(kurve, 7200, 'edge'), np.ones(14401) / 14401, 'valid')[:N]
M = L('musik')[:N]; st = ab('Danach'); en = ab('Warum verlässt'); tt = np.arange(N) / SR
still = 1 - .93 * np.clip((tt - st) / .15, 0, 1) * np.clip((en - tt) / .5, 0, 1)  # Stille nach „Danach: nichts“
leg(M * (duck * still)[:, None], 0, .30); leg(L('meer')[:N] * (kurve * (1 - .3 * np.clip(akt, 0, 1)))[:, None], 0, .16)
leg('einschlag', 0, .5)
for i in range(10): leg('_puff', .3 + i * .08, .10 + .03 * (i % 3)); leg('_pop', .3 + i * .08, .07)
leg('_swish1', ab('Zwischen'), .1); leg('knarren1', ab('Niemand steht') - .1, .22); leg('sog', ab('Es ist die') - 1.5, .18); leg('einschlag', ab('Es ist die'), .4)
leg('_schritte', ab('Einen Monat'), .16); leg('_seite', ab('Das Ziel') - .1, .2)
for p in ('Kapitän Benjamin', 'seine Frau', 'seine zweijährige'): leg('_pop', ab(p) + .1, .14)
leg('_schritte', ab('und sieben'), .2); leg('_zaehler', ab('Im Laderaum') + .1, .12); leg('knarren3', ab('Im Laderaum') + .3, .2)
leg('wasser', ab('Als Männer'), .3); leg('wasser', ab('Als Männer') + 1.5, .22); leg('_schritte', ab('finden sie'), .2); leg('_frage', ab('finden sie') + 1.35, .14)
leg('knarren2', ab('Vorräte'), .18); leg('_schritte', ab('Vorräte'), .14); leg('knarren3', ab('Die Sachen'), .14); leg('_swish2', ab('Keine klaren'), .08)
leg('einschlag', ab('Aber das Beiboot'), .4); leg('_seite', ab('Der letzte Eintrag') - .1, .25)
for i in range(4): leg('papier', ab('Der letzte Eintrag') + .5 + i * .42, .13)
leg('sog', st - 1.55, .26); leg('puls', st + 1.3, .5); leg('einschlag', en, .3); leg('_schritte', en + .3, .14); leg('_pop', en + 1.7, .12)
for i in range(2): leg('knarren3', ab('Eine Pumpe') + i * .35, .16)
leg('einschlag', ab('Eine Pumpe') + .75, .32); leg('wasser', ab('Im Rumpf'), .32); leg('_pop', ab('Glaubte Briggs'), .13)
leg('puls', ab('Oder fürchtete') + .2, .4); leg('einschlag', ab('Oder fürchtete') + 1.35, .6)
for i in range(9): leg('_pop', ab('Neun Fässer') + .25 + i * .13, .09)
leg('_seite', ab('Bewiesen') - .05, .2); leg('einschlag', ab('Bewiesen') + .6, .5); leg('einschlag', ab('Erfunden') + .1, .55)
leg('wasser', ab('Von den zehn') + .2, .25); leg('glocke', ab('Was glaubst') - .15, .25); leg('glocke', WOERTER[-1][2] + .3, .18)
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
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A + '/stumm.mp4', '-i', A + '/mix.wav', '-af', af, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '14M', '-bufsize', '28M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', H_ + '/AKTE_UNGEKLAERT_01_MARY_CELESTE.mp4'], check=True)
print('fertig', ENDE)
