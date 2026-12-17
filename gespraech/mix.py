import json, subprocess
D='/home/user/kopfsache-kanal/gespraech'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+1.5,2)
# Sound-Design: jedes Geräusch gehört zu einer sichtbaren Aktion.
T1=ws(23)-0.65+0.75     # Finger tippt auf Folgen (vor der Auflösung)
fx=[
 (f'{D}/sfx/tief.mp3',0.0,0.22),            # Einschlag beim Start
 (f'{S}/pop.mp3',0.05,0.22),                # weiße Gedankenblase
 (f'{S}/pop.mp3',ws(5)-0.1,0.22),           # Frage 1
 (f'{S}/pop.mp3',ws(8)-0.1,0.24),           # Frage 2
 (f'{S}/puls.mp3',ws(13)-0.1,0.34),         # Frage 3 + Herzschlag
 (f'{S}/swish1.mp3',ws(17)-0.14,0.12),      # Wechsel Folgen
 (f'{S}/tippen.mp3',T1,0.42),(f'{S}/ding.mp3',T1+0.06,0.24),   # Folgen getippt
 (f'{S}/swish2.mp3',ws(25)-0.14,0.12),      # Wechsel Studie
]+[(f'{S}/tippen.mp3',ws(31)+k*0.11,0.14) for k in range(7)]+[   # Balken zählt hoch
 (f'{S}/ding.mp3',ws(34),0.26),             # rotes Herz
 (f'{S}/pop.mp3',ws(38),0.22),              # weißes Herz (Wechsel davor still)
 (f'{S}/ding.mp3',ws(45),0.20),             # Figur jubelt
 (f'{S}/swish1.mp3',ws(48)-0.14,0.12),      # Wechsel Kommentar
 (f'{S}/tippen.mp3',ws(49),0.32),(f'{S}/tippen.mp3',ws(49)+0.35,0.32),   # J, A getippt
]
ins=['-i',f'{D}/build/stimme.wav','-i','/home/user/kopfsache-kanal/video_001/musik/klavier.mp3']
fc=[f'[0]highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,equalizer=f=3500:t=q:w=1:g=1.5,aresample=48000,pan=stereo|c0=c0|c1=c0,apad,atrim=0:{END}[v]',
    f'[1]aresample=48000,volume=0.17,afade=t=in:d=0.3,afade=t=out:st={END-1.8}:d=1.8,atrim=0:{END}[m]']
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
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_GESPRAECH.mp4'],check=True)
print('ok',END)
