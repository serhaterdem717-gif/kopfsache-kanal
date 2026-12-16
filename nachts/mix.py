import json, subprocess
D='/home/user/kopfsache-kanal/nachts'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+1.5,2)
# Sound-Design: jedes Geräusch gehört zu einer sichtbaren Aktion. Nicht jeder Wechsel bekommt ein Wusch.
T1=ws(4)+0.9            # Finger tippt auf Folgen (Szene 2)
T2=ws(46)+0.8           # Finger tippt auf Folgen (Ende)
fx=[
 (f'{D}/sfx/tief.mp3',0.0,0.35),            # Einschlag beim Start
 (f'{S}/puls.mp3',0.0,0.45),                # Herzschlag: schreckt hoch
 (f'{S}/puls.mp3',0.85,0.35),               # zweiter Herzschlag
 (f'{S}/grillen.mp3',0.0,0.22),             # Nacht
 (f'{S}/swish1.mp3',ws(4)-0.14,0.13),       # Wechsel Erinnerung
 (f'{S}/tippen.mp3',T1,0.40),(f'{S}/ding.mp3',T1+0.06,0.20),   # Folgen getippt
 (f'{S}/tuer_zu.mp3',ws(6)+0.2,0.13),       # Aufprall beim Stolpern (nach „einen“, vor „peinlichen“)
 (f'{S}/pop.mp3',ws(7)+0.05,0.18),(f'{S}/pop.mp3',ws(7)+0.2,0.16),(f'{S}/pop.mp3',ws(7)+0.35,0.14),  # Leute schauen
 (f'{S}/swish2.mp3',ws(9)-0.14,0.12),       # Wechsel Dunkel
 (f'{S}/zaehler.mp3',ws(15),0.16),          # Uhr springt 02:47 → 02:48
 (f'{S}/swish1.mp3',ws(16)-0.14,0.12),      # Wechsel Studie
 (f'{S}/vergessen.mp3',ws(22),0.22),        # kleiner Balken „mild“: Druck fällt ab
 (f'{S}/ding.mp3',ws(30),0.26),             # Herz (Wechsel davor bewusst still)
 (f'{S}/swish2.mp3',ws(38)-0.14,0.12),      # Wechsel Foto
 (f'{S}/ausloeser.mp3',ws(43),0.35),        # Foto-Blitz
 (f'{S}/frage.mp3',ws(44),0.24),            # rotes Fragezeichen
 (f'{S}/tippen.mp3',T2,0.40),(f'{S}/ding.mp3',T2+0.06,0.22),   # Folgen getippt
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
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_NACHTS.mp4'],check=True)
print('ok',END)
