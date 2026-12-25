# Fügt die Sätze zusammen, prüft jeden per Spracherkennung (Whisper, lokal) und schreibt $AI/stimme.wav + $AI/zeiten.json (Wortzeiten)
import os, json, re, numpy as np, soundfile as sf, librosa, torch, difflib
from transformers import pipeline
A = os.environ['AI']; SR = 48000; T = json.load(open(A + '/sp/teile.json')); asr = pipeline('automatic-speech-recognition', model=A + '/wh', dtype=torch.float32, device='cpu')
norm = lambda s: re.sub(r'[^a-zäöüß0-9]', '', s.lower()); out = [np.zeros(int(.12 * SR))]; pos = .12; W = []; 
PAUSE = {'niemanden.': .6, 'ermordet.': .75, 'da.': .6, 'nicht.': .4}  # nach diesen Wörtern bewusst länger
for i, (s, ende) in enumerate(T):
    y, sr = sf.read(f'{A}/sp/{i:02d}.wav'); y = librosa.resample(y.astype('f4'), orig_sr=sr, target_sr=SR)
    iv = librosa.effects.split(y, top_db=38); a, b = max(0, iv[0][0] - 1200), min(len(y), iv[-1][1] + 3600); y = y[a:b].copy(); y[:480] *= np.linspace(0, 1, 480); y[-2400:] *= np.linspace(1, 0, 2400)
    r = asr(dict(raw=librosa.resample(y, orig_sr=SR, target_sr=16000), sampling_rate=16000), return_timestamps='word', generate_kwargs=dict(language='german', task='transcribe'))
    h = [(c['text'].strip(), c['timestamp'][0], c['timestamp'][1] or len(y) / SR) for c in r['chunks'] if norm(c['text'])]; w = s.split()
    print(f'{i:02d} {len(y)/SR:.1f}s SOLL {s}\n        IST  {r["text"].strip()}', flush=True)
    t = [None] * len(w)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, [norm(x) for x in w], [norm(x[0]) for x in h]).get_opcodes():
        if j2 > j1 and i2 > i1:
            if tag == 'equal' or i2 - i1 == j2 - j1:
                for d in range(i2 - i1): t[i1 + d] = [h[j1 + d][1], h[j1 + d][2]]
            else:
                u, v = h[j1][1], h[j2 - 1][2]; L = [len(x) for x in w[i1:i2]]; c = np.cumsum([0] + L) / sum(L)
                for d in range(i2 - i1): t[i1 + d] = [u + (v - u) * c[d], u + (v - u) * c[d + 1]]
    for k in range(len(w)):
        if t[k] is None: p = t[k - 1][1] if k else 0; t[k] = [p, p + .15]
        W.append([w[k], round(pos + t[k][0], 3), round(pos + t[k][1], 3)])
    p = PAUSE.get(s.split()[-1], .38 if ende else .2); out += [y, np.zeros(int(p * SR))]; pos += len(y) / SR + int(p * SR) / SR
x = np.concatenate(out); sf.write(A + '/stimme.wav', x, SR); json.dump({'woerter': W, 'ende': round(W[-1][2] + 2.2, 2)}, open(A + '/zeiten.json', 'w'), ensure_ascii=False); print('Gesamt', round(W[-1][2], 1), 's')
