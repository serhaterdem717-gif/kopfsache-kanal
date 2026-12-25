# Sprecher mit Qwen3-TTS (lokal, 0 Credits). Jeder Satz einzeln in derselben geklonten Stimme, Pausen nach Drehbuch.
# Aufruf: python sprecher.py REFERENZ.wav AUSGABEORDNER [Satznummern zum Neumachen]
import torch, soundfile as sf, numpy as np, json, sys, os, re, time
from qwen_tts import Qwen3TTSModel
H = os.path.dirname(os.path.abspath(__file__)); A = os.environ['AI']; O = sys.argv[2]; os.makedirs(O, exist_ok=True); neu = set(map(int, sys.argv[3:]))
REF = "Im Dezember wird es früh dunkel auf dem Atlantik. Nur der Wind ist zu hören, und das Knarren von altem Holz. Was hier geschah, weiß bis heute niemand."
abs_ = [a.replace('\n', ' ').strip() for a in open(f'{H}/text.txt').read().split('\n\n')]
teile = []
for i, a in enumerate(abs_):
    s = re.split(r'(?<=[.!?])\s+', a); g = []; c = ''
    for x in s: # kurze Sätze zusammenfassen, damit die Betonung natürlich bleibt
        c = (c + ' ' + x).strip()
        if len(c) > 45: g.append(c); c = ''
    if c: g = g[:-1] + [g[-1] + ' ' + c] if g else [c]
    teile += [(x, j == len(g) - 1) for j, x in enumerate(g)]
json.dump(teile, open(f'{O}/teile.json', 'w'), ensure_ascii=False, indent=1)
torch.set_num_threads(4); m = Qwen3TTSModel.from_pretrained(A + '/ttsbase', device_map='cpu', dtype=torch.float32)
p = m.create_voice_clone_prompt(ref_audio=sys.argv[1], ref_text=REF)
for i, (x, _) in enumerate(teile):
    f = f'{O}/{i:02d}.wav'
    if os.path.exists(f) and i not in neu: continue
    torch.manual_seed(int(time.time()) if i in neu else 100 + i); t = time.time()
    w, sr = m.generate_voice_clone(text=x.replace('Dei Gratia', 'Dee-i Grazia').replace('tausendsiebenhundertein Fässer', 'eintausendsiebenhundertundein Fässer'), language='German', voice_clone_prompt=p, temperature=0.75)
    sf.write(f, w[0], sr); print(i, round(len(w[0]) / sr, 1), 's in', round(time.time() - t), 's', x, flush=True)
