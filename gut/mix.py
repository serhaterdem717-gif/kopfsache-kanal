import json, subprocess
D='/home/user/kopfsache-kanal/gut'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+1.5,2)
# Sound-Design: jedes Geräusch gehört zu einer sichtbaren Aktion.
SW=lambda i,k=1:(f'{S}/swish{k}.mp3',ws(i)-0.24,0.11)
fx=[
 (f'{D}/sfx/tief.mp3',0.0,0.20),            # Start
 (f'{S}/pop.mp3',ws(4)-0.15,0.22),          # Antwort-Blase „Mir geht's gut“
 SW(7,2),
]+[(f'{S}/pop.mp3',ws(i)-0.12,0.2) for i in (7,10,11,13,14,15)]+[   # Frage/Antwort-Blasen
 (f'{S}/puls.mp3',ws(14)-0.1,0.3),          # 3/3, Schweißtropfen
 SW(17,1),
]+[(f'{S}/benachrichtigung.mp3',ws(17)+k*0.22,0.10) for k in range(5)]+[   # 5 Nachrichten
]+[(f'{S}/tippen.mp3',ws(22)-0.1+k*0.05,0.12) for k in range(15)]+[        # Antwort tippen
 (f'{S}/ding.mp3',ws(22)+0.68,0.18),        # gesendet
 SW(25,2),
]+[(f'{S}/puff.mp3',ws(26)+k*0.55+0.25,0.22) for k in range(5)]+[          # Kisten fallen
 (f'{S}/schritte.mp3',ws(35),0.12),         # Freunde gehen
 SW(38,1),
 (f'{S}/puls.mp3',ws(42)-0.1,0.34),         # Sturm innen
 (f'{S}/whoosh.mp3',ws(42)-0.05,0.12),
 SW(46,2),
]+[(f'{S}/tippen.mp3',ws(46)+k*0.5,0.09) for k in range(int((ws(57)-ws(46))/0.5))]+[   # Tage zählen
 SW(58,1),
 (f'{S}/puls.mp3',ws(58)+0.3,0.26),(f'{S}/puls.mp3',ws(58)+1.2,0.22),     # Alarm
 (f'{S}/pop.mp3',ws(62)-0.15,0.2),          # „Ich bin traurig“
 (f'{S}/ding.mp3',ws(66),0.2),              # Alarm beruhigt
 SW(71,2),
 (f'{S}/pop.mp3',ws(72)-0.1,0.2),
 (f'{S}/ding.mp3',ws(74),0.2),              # Herz
 SW(77,1),
 (f'{S}/ding.mp3',ws(83)-0.2,0.24),         # Mut
 SW(84,2),
 (f'{S}/pop.mp3',ws(92)-0.1,0.2),           # „Wie geht's dir?“ (Schleife)
]
import os
C=json.load(open(f'{D}/build/cuts.json')) if os.path.exists(f'{D}/build/cuts.json') else []
def om(t): return t-sum(min(b,t)-a for a,b in C if t>a)
def weg(f,t): return any((a-(0.3 if 'swish' in f else 0))<=t<b for a,b in C)
fx=[(f,om(t),v) for f,t,v in fx if not weg(f,t)]
VOICE=f'{D}/build/stimme.wav'
if C:
    keep=[];s0=0
    for a,b in C: keep.append((s0,a)); s0=b
    keep.append((s0,999))
    fl=';'.join(f'[0]atrim={x}:{y},asetpts=N/SR/TB[k{i}]' for i,(x,y) in enumerate(keep))+';'+''.join(f'[k{i}]' for i in range(len(keep)))+f'concat=n={len(keep)}:v=0:a=1[o]'
    subprocess.run(['ffmpeg','-v','error','-y','-i',VOICE,'-filter_complex',fl,'-map','[o]',f'{D}/build/stimme_kurz.wav'],check=True)
    VOICE=f'{D}/build/stimme_kurz.wav'; END=round(END-sum(b-a for a,b in C),2)
ins=['-i',VOICE,'-i','/home/user/kopfsache-kanal/video_001/musik/klavier.mp3']
fc=[f'[0]highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,equalizer=f=3500:t=q:w=1:g=1.5,aresample=48000,pan=stereo|c0=c0|c1=c0,apad,atrim=0:{END}[v]',
    f'[1]aresample=48000,volume=0.17,afade=t=in:d=0.3,afade=t=out:st={END-0.6}:d=0.6,atrim=0:{END}[m]']
lab=['[v]','[m]']
for k,(f,t,v) in enumerate(fx):
    ins+=['-i',f]; ms=int(max(t,0)*1000); n=k+2
    extra=',afade=t=out:st=3.6:d=1.2' if 'grillen' in f else ''
    fc.append(f'[{n}]aresample=48000,aformat=channel_layouts=stereo,volume={v}{extra},adelay={ms}|{ms},apad,atrim=0:{END}[s{k}]'); lab.append(f'[s{k}]')
fc.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0[mix]')
raw=f'{D}/build/mix_roh.wav'
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[mix]','-ar','48000','-ac','2',raw],check=True)
m=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(m[m.rfind('{'):m.rfind('}')+1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',f'{D}/build/mix.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_GUT.mp4'],check=True)
print('ok',END)
