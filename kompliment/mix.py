import json, subprocess
D='/home/user/kopfsache-kanal/kompliment'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+1.5,2)
# Sound-Design: jedes Geräusch gehört zu einer sichtbaren Aktion.
SW=lambda i,k=1:(f'{S}/swish{k}.mp3',ws(i)-0.24,0.11)
fx=[
 (f'{D}/sfx/tief.mp3',0.0,0.20),            # Start
 (f'{S}/pop.mp3',0.02,0.16),                # Gedanke „Coole Jacke!“
 (f'{S}/puff.mp3',ws(6)-0.1,0.16),          # Mund zu
 SW(8,1),
 (f'{S}/pop.mp3',ws(11)-0.15,0.2),          # „Das ist komisch.“
 (f'{S}/puls.mp3',ws(13),0.24),             # Schweiß
 SW(14,2),
 (f'{S}/pop.mp3',ws(16),0.18),              # „Äh … danke?“
 SW(18,1),
 (f'{S}/pop.mp3',ws(18)-0.1,0.16),          # Studie
 (f'{S}/whoosh.mp3',ws(21),0.10),
 (f'{S}/ding.mp3',ws(28)+0.4,0.22),         # großer Balken + Herz
 SW(30,2),
 (f'{S}/whoosh.mp3',ws(31),0.10),           # roter Balken
 (f'{S}/puff.mp3',ws(33)+0.2,0.16),         # kleiner Balken
 SW(36,1),
 (f'{S}/pop.mp3',ws(36)-0.1,0.2),           # „Coole Jacke!“ laut
 (f'{S}/pop.mp3',ws(37)+0.3,0.18),          # „Danke!!“
 (f'{S}/ding.mp3',ws(39),0.2),              # besser fühlen
 SW(44,2),
 (f'{S}/whoosh.mp3',ws(53),0.14),           # Papierflieger
 SW(55,1),
 (f'{S}/pop.mp3',ws(55)-0.1,0.18),          # Teil 3
 (f'{S}/ding.mp3',ws(63)-0.1,0.2),          # + Folgen
 (f'{S}/swish1.mp3',w[-1][2]+0.26,0.11),    # Schleife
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
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_KOMPLIMENT.mp4'],check=True)
print('ok',END)
