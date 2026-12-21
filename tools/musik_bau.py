# Baut ORDNER/szene.html aus tools/musik_kopf.html + ORDNER/szenen.js + tools/musik_schluss.js
# und mischt Ton aus ORDNER/fx.py (END, FX=[(datei, zeit, lautstaerke)], OUT).
# Aufruf: python3 tools/musik_bau.py ORDNER html|mix
import sys, json, subprocess, runpy, os
R = '/home/user/kopfsache-kanal'; D = f'{R}/{sys.argv[1]}'; S = f'{R}/sfx_basis'
if sys.argv[2] == 'html':
    pre = "let BG_IN = null, BG_OUT = null, PUNCH_Z = 1.05;\n"
    sz = open(f'{D}/szenen.js').read()
    if os.path.exists(f'{D}/build/marken.json'):
        pre += 'const M = ' + open(f'{D}/build/marken.json').read() + ';\nWORDS = ' + open(f'{D}/build/woerter.json').read() + ';\n'
    if '// FARBSTIL' in sz: pre += open(f'{R}/tools/farb_stil.js').read()
    open(f'{D}/szene.html', 'w').write(open(f'{R}/tools/musik_kopf.html').read() + pre + sz + open(f'{R}/tools/musik_schluss.js').read())
    print('html ok')
else:
    g = runpy.run_path(f'{D}/fx.py', init_globals={'S': S, 'D': D})
    END, FX, OUT = g['END'], g['FX'], g['OUT']; vol = g.get('MUSIK', 0.55)
    voice = os.path.exists(f'{D}/build/stimme.wav') and g.get('STIMME', True)
    if voice: vol = g.get('MUSIK', 0.22)
    ins = ['-i', f'{R}/video_001/musik/klavier.mp3']
    fc = [f'[0]aresample=48000,volume={vol},afade=t=in:d=0.2,afade=t=out:st={END-0.6}:d=0.6,atrim=0:{END}[m]']; lab = ['[m]']
    for k, (f, t, v) in enumerate(FX):
        ins += ['-i', f]; ms = int(max(t, 0) * 1000)
        extra = ',atrim=0:3.6,afade=t=out:st=2.6:d=1.0' if 'grillen' in f else (',atrim=0:1.2' if ('zaehler' in f or 'schritte' in f) else '')
        fc.append(f'[{k+1}]aresample=48000,aformat=channel_layouts=stereo,volume={v}{extra},adelay={ms}|{ms},apad,atrim=0:{END}[s{k}]'); lab.append(f'[s{k}]')
    if voice:
        k = len(FX); ins += ['-i', f'{D}/build/stimme.wav']
        fc.append(f'[{k+1}]aresample=48000,aformat=channel_layouts=stereo,volume=1.0,apad,atrim=0:{END}[v]'); lab.append('[v]')
    fc.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0[mix]')
    raw = f'{D}/build/mix_roh.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[mix]', '-ar', '48000', '-ac', '2', raw], check=True)
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(m[m.rfind('{'):m.rfind('}') + 1])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', f'{D}/build/mix.wav'], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{D}/build/video_stumm.mp4', '-i', f'{D}/build/mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', f'{D}/{OUT}'], check=True)
    print('mix ok', END)
