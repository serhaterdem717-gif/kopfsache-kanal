# Baut Test-Varianten des Videos aus vorhandenen Bildern und Stimmen (keine neuen Credits).
# Aufruf: python3 compose2.py v1|v2|v3 [vorschau]
import json, subprocess, sys, numpy as np
from PIL import Image

W, H, FPS = 1080, 1920, 30
D = '/home/user/kopfsache-kanal/video_001'
AMBER = '&H6FC8FF&'


def sh(*a, **k):
    return subprocess.run(list(a), check=True, **k)


def dur(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                                capture_output=True, text=True).stdout)


def lead(mp3):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', '48000', '-f', 's16le', '-'],
                         capture_output=True).stdout
    a = np.abs(np.frombuffer(raw, np.int16).astype(float)) / 32768
    return np.argmax(a > 10 ** (-45 / 20)) / 48000


def words(lid):
    """Wörter mit Zeiten relativ zur getrimmten WAV."""
    d = json.load(open(f'{D}/stimme/{lid}.json'))
    a = d['alignment']
    off = lead(f'{D}/stimme/{lid}.mp3')
    out, cur, inb, s, e = [], '', False, 0, 0
    for c, t0, t1 in zip(a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']):
        if c == '[':
            inb = True
        if inb:
            inb = c != ']'
            continue
        if c == ' ':
            if cur:
                out.append((cur, s - off, e - off))
            cur = ''
            continue
        if not cur:
            s = t0
        cur += c
        e = t1
    if cur:
        out.append((cur, s - off, e - off))
    return out


# Ken-Burns-Voreinstellungen je Bild: z0, z1, (cx0,cy0), (cx1,cy1)
KB = {
    1: (1.00, 1.10, (0.50, 0.52), (0.40, 0.58)),
    2: (1.08, 1.00, (0.55, 0.62), (0.52, 0.55)),
    3: (1.00, 1.09, (0.48, 0.50), (0.56, 0.42)),
    4: (1.10, 1.02, (0.50, 0.48), (0.50, 0.52)),
    5: (1.00, 1.08, (0.45, 0.50), (0.55, 0.48)),
    6: (1.00, 1.12, (0.50, 0.50), (0.52, 0.40)),
}
# Belichtung (Gamma < 1 hellt auf) – die alten Bilder waren auf dem Handy zu dunkel
GAMMA = {1: 0.62, 2: 0.70, 3: 0.85, 4: 0.68, 5: 0.80, 6: 1.0}

# Segmente: (Stimme, Bild, Text-y, Textblöcke [(Wortindex, Text)], Pause danach, Schnitt-Wort)
SEG = {
    'l1': (1, 700, [(0, 'Du bist nicht {*}faul.')]),
    'l2': (2, 600, [(0, 'Du stehst morgens auf,'), (4, 'obwohl sich alles in dir\\N{*}schwer anfühlt.')]),
    'l3': (3, 1250, [(0, 'Du lächelst,'), (2, 'damit {*}niemand nachfragt.')]),
    'l4': (4, 1300, [(0, 'Und abends fragst du dich,'), (5, 'warum du wieder\\N{*}nichts geschafft hast.')]),
    'l5': (5, 1280, [(0, 'Aber du hast den ganzen Tag\\N{*}gekämpft.'), (7, 'Nur hat es niemand gesehen.')]),
    'l6': (6, 1270, [(0, 'Sei heute ein bisschen\\N{*}sanfter mit dir.')]),
    'l7': (6, 1270, [(0, 'Und wenn es nicht\\Nbesser wird:'), (5, 'Rede mit jemandem.'), (8, 'Du musst das\\N{*}nicht alleine tragen.')]),
}

# Varianten: Liste von (Segment, Pause danach, Optionen)
VAR = {
    # V1: gleiche Reihenfolge, aber hell, Stimme ab Bild 1, riesiger Text Wort für Wort, Zoom-Ruck
    'v1': dict(hook=('l1', 1, 760, 'Du bist\\Nnicht {*}faul.', None, None),
               kicker='für alle, die heute müde sind',
               seq=[('l1', 0.45), ('l2', 0.45), ('l3', 0.5), ('l4', 0.75), ('l5', 0.7), ('l6', 0.4), ('l7', 0)]),
    # V2: Frage an den Zuschauer zuerst, Gesicht sichtbar (Bild 4)
    'v2': dict(hook=('lq', 4, 1180, 'Ständig müde,\\Nobwohl du {*}nichts\\N{*}gemacht hast?', None, [0, 3, 4, 5, 8, 9, 10]),
               kicker=None,
               seq=[('lq', 0.5), ('l1', 0.45), ('l2', 0.45), ('l3', 0.5), ('l5', 0.7), ('l6', 0.4), ('l7', 0)]),
    # V3: Mitten im Gefühl starten – stärkstes Bild (Fenster) und stärkster Satz, ohne "Aber"
    'v3': dict(hook=('l5x', 5, 1150, 'Du hast den\\Nganzen Tag\\N{*}gekämpft.', 6, None),
               kicker=None,
               seq=[('l5x', 0.6), ('l1', 0.45), ('l2', 0.45), ('l3', 0.5), ('l4', 0.7), ('l6', 0.4), ('l7', 0)]),
}


def prep_audio():
    """l5x = l5 ohne das Wort 'Aber'."""
    w = words('l5')
    cut = (w[0][2] + w[1][1]) / 2
    if not __import__('os').path.exists(f'{D}/build/l5x.wav'):
        sh('ffmpeg', '-v', 'error', '-y', '-ss', f'{cut:.3f}', '-i', f'{D}/build/l5.wav', '-af', 'afade=t=in:d=0.015',
           f'{D}/build/l5x.wav')
    return cut


def seg_words(sid, cut5):
    if sid == 'l5x':
        return [(a, s - cut5, e - cut5) for a, s, e in words('l5')[1:]]
    return words(sid)


def seg_info(sid):
    if sid == 'lq':
        return (4, 1180, [])
    if sid == 'l5x':
        return (5, 1150, [(0, 'Du hast den ganzen Tag\\N{*}gekämpft.'), (6, 'Nur hat es niemand gesehen.')])
    return SEG[sid]


def build(vname, preview=False):
    V = VAR[vname]
    cut5 = prep_audio()
    # Zeitplan – Stimme startet in Bild 1
    t = 0.0
    plan = []
    for sid, pause in V['seq']:
        wav = f'{D}/build/{sid}.wav'
        img, ty, chunks = seg_info(sid)
        ws = [(a, s + t, e + t) for a, s, e in seg_words(sid, cut5)]
        plan.append(dict(sid=sid, wav=wav, t=t, img=img, ty=ty, chunks=chunks, words=ws, end=t + dur(wav)))
        t += dur(wav) + pause
    END7 = plan[-1]['end']
    TOTAL = round(END7 + 3.3, 2)

    # Bildschnitte: Bildwechsel kurz vor dem Satz, wenn sich das Bild ändert
    cuts, imgs_seq, ty_seq = [0.0], [plan[0]['img']], [plan[0]['ty']]
    for p in plan[1:]:
        if p['img'] != imgs_seq[-1]:
            cuts.append(p['t'] - 0.25)
            imgs_seq.append(p['img'])
            ty_seq.append(p['ty'])
    cuts.append(TOTAL)
    XF = [0] + [0.5] * (len(imgs_seq) - 1)

    src = {k: Image.open(f'{D}/bilder/b{k}.png').convert('RGB') for k in set(imgs_seq)}
    SW, SH = next(iter(src.values())).size
    lut = {k: (255 * (np.arange(256) / 255) ** GAMMA[k]).astype(np.float32) for k in src}

    def ease(x):
        return x * x * (3 - 2 * x)

    def frame_of(i, t):
        k = imgs_seq[i]
        a, b = cuts[i], cuts[i + 1] + 0.5
        u = ease(min(max((t - a) / (b - a), 0), 1))
        z0, z1, c0, c1 = KB[k]
        z = z0 + (z1 - z0) * u
        if i == 0:  # Zoom-Ruck in der ersten Sekunde: startet nah, zieht weich auf
            z *= 1 + 0.16 * (1 - ease(min(t / 0.7, 1)))
        cx = (c0[0] + (c1[0] - c0[0]) * u) * SW
        cy = (c0[1] + (c1[1] - c0[1]) * u) * SH
        s = (SW / W) / z
        cx = min(max(cx, W * s / 2), SW - W * s / 2)
        cy = min(max(cy, H * s / 2), SH - H * s / 2)
        im = np.asarray(src[k].transform((W, H), Image.AFFINE, (s, 0, cx - W * s / 2, 0, s, cy - H * s / 2),
                                         resample=Image.BICUBIC))
        return lut[k][im]

    def band(y):
        g = np.exp(-((np.arange(H) - y) / 260.0) ** 2)[:, None, None]
        return (1 - 0.38 * g).astype(np.float32)

    bands = [band(y) for y in ty_seq]
    endband = band(1180)
    yy = np.linspace(0, 1, H)[:, None]
    xx = np.linspace(0, 1, W)[None, :]
    vign = (1 - 0.30 * np.clip(((xx - 0.5) ** 2 * 1.2 + (yy - 0.5) ** 2) * 2.2, 0, 1))[..., None].astype(np.float32)
    rng = np.random.default_rng(7)
    n_img = len(imgs_seq)

    def render(t):
        i = max(j for j in range(n_img) if cuts[j] <= t)
        f = frame_of(i, t) * bands[i]
        if i > 0 and t < cuts[i] + XF[i] / 2:
            m = ease((t - cuts[i] + XF[i] / 2) / XF[i])
            f = frame_of(i - 1, t) * bands[i - 1] * (1 - m) + f * m
        elif i + 1 < n_img and t >= cuts[i + 1] - XF[i + 1] / 2:
            m = ease((t - cuts[i + 1] + XF[i + 1] / 2) / XF[i + 1])
            f = f * (1 - m) + frame_of(i + 1, t) * bands[i + 1] * m
        if t > END7 - 0.2:
            m = ease(min((t - END7 + 0.2) / 1.0, 1))
            f = f * (1 - 0.40 * m) * (1 - (1 - endband) * m)
        f = f * vign
        f += rng.normal(0, 4.5, (H, W, 1)).astype(np.float32)
        return np.clip(f * min(1, (TOTAL - t) / 0.6), 0, 255).astype(np.uint8)

    # ---------- Text ----------
    def ts(x):
        x = max(x, 0)
        return f'{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}'

    def mark(s, hide=False):
        out, i = '', 0
        while i < len(s):
            if s.startswith('{*}', i):
                j = i + 3
                k = s.find('\\N', j)
                k = len(s) if k < 0 else k
                out += '{\\c' + AMBER + '}' + s[j:k] + '{\\c&HFFFFFF&}'
                i = k
            else:
                out += s[i]
                i += 1
        return out

    ev = []

    def dlg(a, b, txt, style, pos, fad=(260, 220), extra=''):
        ev.append(f'Dialogue: 0,{ts(a)},{ts(b)},{style},,0,0,0,,{{\\fad({fad[0]},{fad[1]})\\pos({pos[0]},{pos[1]}){extra}}}{txt}')

    hook_sid, _, hy, htxt, hook_chunk_end, hmap = V['hook']
    for pi, p in enumerate(plan):
        w = p['words']
        if pi == 0:
            # Haken: großer Text, Wort für Wort. Alle Wörter stehen fest; noch nicht gesprochene sind unsichtbar.
            toks = htxt.replace('\\N', ' \\N ').split(' ')
            real = [x for x in toks if x not in ('', '\\N')]
            nw = len(real)
            # Zeiten: erstes Wort ab Bild 1, sonst wenn gesprochen
            idx = hmap or list(range(nw))
            times = [0.0] + [w[min(idx[j], len(w) - 1)][1] - 0.05 for j in range(1, nw)]
            hend = (w[hook_chunk_end][1] - 0.1) if hook_chunk_end else (p['end'] + 0.15)
            for j in range(nw):
                a = times[j]
                b = times[j + 1] if j + 1 < nw else hend
                parts, c, amber = [], 0, False
                for x in toks:
                    if x == '\\N':
                        parts.append('\\N')
                        continue
                    if x == '':
                        continue
                    word = x.replace('{*}', '')
                    if x.startswith('{*}'):
                        amber = True
                    col = AMBER if amber else '&HFFFFFF&'
                    if c <= j:
                        a0 = '\\alpha&HFF&\\t(0,140,\\alpha&H00&)' if (c == j and j > 0) else '\\alpha&H00&'
                        parts.append('{' + a0 + '\\c' + col + '}' + word)
                    else:
                        parts.append('{\\alpha&HFF&}' + word)
                    if x.endswith(('.', '?', ',')) and '{*}' not in x:
                        pass
                    if word.endswith(('.', '?')):
                        amber = False
                    c += 1
                txt = ' '.join(parts).replace(' \\N ', '\\N')
                dlg(a, b, txt, 'H', (W // 2, hy), fad=(0, 0 if j + 1 < nw else 220))
            if V['kicker']:
                dlg(0.0, times[-1] + 0.9, V['kicker'], 'K', (W // 2, hy - 175), fad=(0, 220))
            chunks = [c for c in p['chunks'] if hook_chunk_end is not None and c[0] >= hook_chunk_end]
        else:
            chunks = p['chunks']
        for n, (wi, txt) in enumerate(chunks):
            a = w[wi][1] - 0.08
            nxt = [c for c in chunks if c[0] > wi]
            b = (w[nxt[0][0]][1] - 0.1) if nxt else (w[-1][2] + 0.4)
            if pi == len(plan) - 1 and not nxt:
                b = END7 + 0.15
            dlg(a, b, mark(txt), 'T', (W // 2, p['ty']))
    last = plan[-1]['words']
    dlg(last[5][1], TOTAL, 'Hilfe rund um die Uhr – kostenlos & anonym:\\N{\\b1}TelefonSeelsorge 0800 111 0 111', 'S',
        (W // 2, 1455), fad=(400, 0))
    dlg(END7 + 0.35, TOTAL, 'Schick das jemandem,\\Nder das heute\\N{\\c' + AMBER + '}hören muss.', 'E', (W // 2, 1180),
        fad=(500, 0))
    ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: H,Inter Bold,{170 if vname == 'v1' else 132},&H00FFFFFF,&H00FFFFFF,&H00000000,&H60000000,0,0,0,0,100,100,0,0,1,0,6,5,50,50,0,1
Style: T,Inter Medium,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H70000000,0,0,0,0,100,100,0,0,1,0,4,5,70,70,0,1
Style: K,Inter Medium,56,&H10FFFFFF,&H00FFFFFF,&H00000000,&H70000000,0,0,0,0,100,100,1,0,1,0,4,5,60,60,0,1
Style: S,Inter,40,&H10FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,0,3,5,80,80,0,1
Style: E,Inter SemiBold,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,0,0,0,0,100,100,0,0,1,0,5,5,70,70,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n'
    ass_path = f'{D}/build/text_{vname}.ass'
    open(ass_path, 'w').write(ass)

    # ---------- Audio ----------
    ins, flt = [], []
    for k, p in enumerate(plan):
        ins += ['-i', p['wav']]
        ms = int(p['t'] * 1000)
        flt.append(f'[{k}]adelay={ms}|{ms},apad[v{k}]')
    ins += ['-i', f'{D}/musik/klavier.mp3']
    n = len(plan)
    vm = ''.join(f'[v{k}]' for k in range(n))
    fc = ';'.join(flt) + (
        f';{vm}amix=inputs={n}:normalize=0,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,'
        f'equalizer=f=3500:t=q:w=1:g=1.5,pan=stereo|c0=c0|c1=c0,atrim=0:{TOTAL}[voc];'
        f'[{n}]aresample=48000,volume=0.20,afade=t=out:st={TOTAL - 2.2}:d=2.2,atrim=0:{TOTAL}[mus];'
        f'[voc][mus]amix=inputs=2:normalize=0[mix]')
    raw = f'{D}/build/mix_{vname}_roh.wav'
    sh('ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', fc, '-map', '[mix]', '-ar', '48000', '-ac', '2', raw)
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json',
                        '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(m[m.rfind('{'):m.rfind('}') + 1])
    mix = f'{D}/build/mix_{vname}.wav'
    sh('ffmpeg', '-v', 'error', '-y', '-i', raw, '-af',
       f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
       f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', mix)
    print(vname, 'Länge', TOTAL, 'Schnitte', [round(c, 2) for c in cuts], flush=True)

    # ---------- Video ----------
    times = ([x / 10 for x in range(0, 25)] + [x * 0.5 for x in range(5, int(TOTAL * 2))]) if preview else None
    out = f'{D}/build/vorschau_{vname}.mp4' if preview else f'{D}/PSYCHE_001_TEST_{vname.upper()}.mp4'
    if preview:
        # Vorschau: ausgewählte Zeitpunkte als Einzelbilder mit Text
        frames = [round(x * FPS) for x in times]
    else:
        frames = range(int(round(TOTAL * FPS)))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r',
                          str(FPS), '-i', '-', '-i', mix, '-vf', f'ass={ass_path}', '-c:v', 'libx264', '-preset',
                          'veryfast' if preview else 'slow', '-crf', '17', '-maxrate', '14M', '-bufsize', '28M',
                          '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '256k', '-shortest',
                          '-movflags', '+faststart', out], stdin=subprocess.PIPE)
    if preview:
        # Für die Vorschau jedes Bild an seiner echten Zeit ausgeben, dazwischen schwarz – schnell zu rendern
        blank = np.zeros((H, W, 3), np.uint8).tobytes()
        want = set(frames)
        for fi in range(int(round(TOTAL * FPS))):
            p.stdin.write(render(fi / FPS).tobytes() if fi in want else blank)
    else:
        for fi in frames:
            p.stdin.write(render(fi / FPS).tobytes())
            if fi % 300 == 0:
                print(vname, 'Bild', fi, flush=True)
    p.stdin.close()
    p.wait()
    print(vname, 'fertig', out, p.returncode, flush=True)
    return out, times


if __name__ == '__main__':
    build(sys.argv[1], preview='vorschau' in sys.argv)
