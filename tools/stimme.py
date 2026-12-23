# Stimme für Musik-Videos: liest ORDNER/text.txt (mit Marken wie {RAIN}), erzeugt die feste Stimme (ElevenLabs v3),
# kürzt lange Pausen und schreibt build/stimme.wav, build/woerter.json, build/marken.json (Marke -> Startzeit des nächsten Worts).
# Aufruf: python3 tools/stimme.py ORDNER [neu]   (ohne "neu" wird eine vorhandene Aufnahme wiederverwendet = 0 Credits)
import sys, json, base64, subprocess, re, os
R = '/home/user/kopfsache-kanal'; D = f'{R}/{sys.argv[1]}'; os.makedirs(f'{D}/build', exist_ok=True); os.makedirs(f'{D}/stimme', exist_ok=True)
VOICE = '8RvzgBluJfMz6LXU0nj6'; TEMPO = float(os.environ.get('TEMPO', 0.96)); MAXP = 0.45; RAND = 0.2
raw = open(f'{D}/text.txt').read().strip()
toks = re.findall(r'\{(\w+)\}|(\S+)', raw)
TAG = re.compile(r'^\[[^\]]*\]$')  # ElevenLabs-v3-Tags wie [sad] werden gesprochen-gesteuert, aber nicht als Wort gezählt
text = ' '.join(w for m, w in toks if w)
if not os.path.exists(f'{D}/stimme/voll.json') or 'neu' in sys.argv:
    body = json.dumps({"text": text, "model_id": "eleven_v3", "language_code": "de", "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}})
    r = subprocess.run(["curl", "-s", "-X", "POST", f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_192",
                        "-H", "xi-api-key: proxy-managed", "-H", "Content-Type: application/json", "-d", body], capture_output=True)
    d = json.loads(r.stdout)
    if "audio_base64" not in d: print(d); raise SystemExit(1)
    open(f'{D}/stimme/voll.mp3', 'wb').write(base64.b64decode(d["audio_base64"]))
    json.dump({"text": text, "alignment": d["alignment"]}, open(f'{D}/stimme/voll.json', 'w'), ensure_ascii=False)
    print('TTS', len(text), 'Zeichen')
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{D}/stimme/voll.mp3', '-af', 'silencedetect=n=-42dB:d=0.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{D}/stimme/voll.mp3'], capture_output=True, text=True).stdout)
cuts = [(s + RAND, e - RAND) for s, e in zip(st, en) if e - s > MAXP + 0.02 and s > 0.05]
keep = []; p = 0.0
for a, b in cuts: keep.append((p, a)); p = b
keep.append((p, dur))
def remap(t):
    off = 0.0
    for a, b in cuts:
        if t >= b: off += b - a
        elif t > a: return a - off
    return t - off
f = ';'.join(f'[0]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.01:.4f}:d=0.01[k{i}]' for i, (a, b) in enumerate(keep))
f += ';' + ''.join(f'[k{i}]' for i in range(len(keep))) + f'concat=n={len(keep)}:v=0:a=1,atempo={TEMPO}[o]'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/stimme/voll.mp3', '-filter_complex', f, '-map', '[o]', '-ar', '48000', '-ac', '1', f'{D}/build/stimme.wav'], check=True)
a = json.load(open(f'{D}/stimme/voll.json'))['alignment']
words = []; cur = ''; s = e = 0
for c, t0, t1 in zip(a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']):
    if c == ' ':
        if cur: words.append([cur, remap(s) / TEMPO, remap(e) / TEMPO]); cur = ''
        continue
    if not cur: s = t0
    cur += c; e = t1
if cur: words.append([cur, remap(s) / TEMPO, remap(e) / TEMPO])
words = [w for w in words if not TAG.match(w[0])]
marks = {}; i = 0
for m, w in toks:
    if m: marks[m] = round(words[i][1] if i < len(words) else words[-1][2], 3)
    elif not TAG.match(w): i += 1
marks['ENDE'] = round(words[-1][2], 3)
json.dump(words, open(f'{D}/build/woerter.json', 'w'), ensure_ascii=False)
json.dump(marks, open(f'{D}/build/marken.json', 'w'))
print(json.dumps(marks)); print('Länge', round(words[-1][2], 2))
