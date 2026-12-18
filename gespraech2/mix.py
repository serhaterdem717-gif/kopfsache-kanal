import json, subprocess
D='/home/user/kopfsache-kanal/gespraech2'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+1.5,2)
# Sound-Design: jedes Geräusch gehört zu einer sichtbaren Aktion.
SW=lambda i,k=1:(f'{S}/swish{k}.mp3',ws(i)-0.24,0.11)
fx=[
 (f'{D}/sfx/tief.mp3',0.0,0.20),
 (f'{S}/pop.mp3',0.05,0.18),                 # Gedankenwolke
 SW(7,2),
]+[(f'{S}/pop.mp3',ws(i)-0.12,0.2) for i in (7,12,16)]+[   # drei Gedanken
 (f'{S}/puls.mp3',ws(16)-0.1,0.3),
 SW(21,1),
]+[(f'{S}/seite.mp3',ws(i),0.14) for i in (27,29,31)]+[    # Zurückspulen
 SW(32,2),
 (f'{S}/benachrichtigung.mp3',ws(35)-0.15,0.22),           # Nachricht von Mia
 (f'{S}/puls.mp3',ws(43)-0.15,0.3),                         # Zweifel
 (f'{S}/pop.mp3',ws(43)-0.15,0.2),
 SW(48,1),
]+[(f'{S}/puff.mp3',x,0.24) for x in (ws(51),ws(53)+0.2,ws(55)+0.2)]+[   # ABGESAGT-Stempel
 SW(62,2),
]+[(f'{S}/tippen.mp3',ws(69)+k*0.11,0.12) for k in range(7)]+[            # Balken
 (f'{S}/ding.mp3',ws(70),0.22),              # Herz
 SW(74,1),
]+[(f'{S}/tippen.mp3',ws(75)+k*0.35,0.18) for k in range(5)]+[            # Fehler-Liste
 (f'{S}/ding.mp3',ws(81),0.2),               # „schön!“
 SW(86,2),
 (f'{S}/ding.mp3',ws(91),0.24),              # dazugehören
 SW(95,1),
 (f'{S}/pop.mp3',ws(104),0.2),               # „War ich komisch?“ (Schleife)
]
ins=['-i',f'{D}/build/stimme.wav','-i','/home/user/kopfsache-kanal/video_001/musik/klavier.mp3']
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
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_GESPRAECH_V2.mp4'],check=True)
print('ok',END)
