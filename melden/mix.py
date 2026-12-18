import json, subprocess
D='/home/user/kopfsache-kanal/melden'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+1.5,2)
# Sound-Design: jedes Geräusch gehört zu einer sichtbaren Aktion.
SW=lambda i,k=1:(f'{S}/swish{k}.mp3',ws(i)-0.24,0.11)
fx=[
 (f'{D}/sfx/tief.mp3',0.0,0.20),            # Start
]+[(f'{S}/tippen.mp3',ws(4)-0.1+k*0.16,0.10) for k in range(6)]+[      # Text wird gelöscht
 (f'{S}/puff.mp3',ws(6),0.16),              # „nicht gesendet“
 SW(8,1),
]+[(f'{S}/pop.mp3',ws(i)-0.15,0.2) for i in (11,15,18)]+[            # Gedanken-Blasen
 (f'{S}/puls.mp3',ws(18),0.26),
 SW(24,2),
 (f'{S}/pop.mp3',ws(24)-0.1,0.16),          # Studie
 (f'{S}/whoosh.mp3',ws(27),0.10),           # kleiner Balken
 (f'{S}/ding.mp3',ws(31)+0.3,0.22),         # großer Balken + Herz
 SW(37,1),
 (f'{S}/benachrichtigung.mp3',ws(37)-0.05,0.14),   # „Hab an dich gedacht!“
 (f'{S}/ding.mp3',ws(40),0.2),              # Freude
 SW(43,2),
]+[(f'{S}/tippen.mp3',ws(43)+k*0.09,0.10) for k in range(13)]+[      # tippen
 (f'{S}/whoosh.mp3',ws(48)-0.05,0.12),      # gesendet
 (f'{S}/benachrichtigung.mp3',ws(49)+0.25,0.14),   # Antwort
 SW(50,1),
 (f'{S}/pop.mp3',ws(50)-0.1,0.18),          # Teil 2
 (f'{S}/pop.mp3',ws(55),0.16),              # „…“
 (f'{S}/ding.mp3',ws(58)-0.1,0.2),          # + Folgen
 (f'{S}/swish1.mp3',w[-1][2]+0.26,0.11),    # zurück zum Anfang (Schleife)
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
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_MELDEN.mp4'],check=True)
print('ok',END)
