import json, subprocess
D='/home/user/kopfsache-kanal/spotlight'; S='/home/user/kopfsache-kanal/sfx_basis'
w=json.load(open(f'{D}/build/woerter.json')); ws=lambda i:w[i][1]
END=round(w[-1][2]+2.0,2)
wipes=[ws(8)-0.12, ws(15)-0.12, ws(26)-0.12, ws(35)-0.12, ws(50)-0.12, ws(70)-0.12]
fx=[(f'{D}/sfx/tief.mp3',0.0,0.55)]+[(f'{S}/whoosh.mp3',t-0.04,0.22) for t in wipes]+[
 (f'{S}/puff.mp3',ws(9)+0.15,0.35),(f'{S}/pop.mp3',ws(13),0.25),(f'{S}/pop.mp3',ws(21),0.2),
 (f'{S}/pop.mp3',ws(29),0.25),(f'{S}/zaehler.mp3',ws(36),0.18),(f'{S}/zaehler.mp3',ws(43),0.18),
 (f'{D}/sfx/leer.mp3',ws(57),0.4),(f'{S}/pop.mp3',ws(70),0.3),(f'{S}/pop.mp3',ws(75),0.3)]
ins=['-i',f'{D}/build/stimme.wav','-i','/home/user/kopfsache-kanal/video_001/musik/klavier.mp3']
fc=[f'[0]highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,equalizer=f=3500:t=q:w=1:g=1.5,aresample=48000,pan=stereo|c0=c0|c1=c0,apad,atrim=0:{END}[v]',
    f'[1]aresample=48000,volume=0.17,afade=t=in:d=0.3,afade=t=out:st={END-1.8}:d=1.8,atrim=0:{END}[m]']
lab=['[v]','[m]']
for k,(f,t,v) in enumerate(fx):
    ins+=['-i',f]; ms=int(max(t,0)*1000); n=k+2
    extra=',afade=t=out:st=2.6:d=1.2' if 'regen' in f else ''
    fc.append(f'[{n}]aresample=48000,aformat=channel_layouts=stereo,volume={v}{extra},adelay={ms}|{ms},apad,atrim=0:{END}[s{k}]'); lab.append(f'[s{k}]')
fc.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0[mix]')
raw=f'{D}/build/mix_roh.wav'
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[mix]','-ar','48000','-ac','2',raw],check=True)
m=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(m[m.rfind('{'):m.rfind('}')+1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',f'{D}/build/mix.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/PSYCHODOC_SPOTLIGHT.mp4'],check=True)
print('ok',END)
