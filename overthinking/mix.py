import json, subprocess
D='/home/user/kopfsache-kanal/overthinking'; S='/home/user/kopfsache-kanal/sfx_basis'
END=24.0
SIT=[0.5,5.4,9.8,14.2]; ANS=0.9; TH=[1.1,1.9,2.7]; T_END,T_SHARE,T_LOOP=18.6,21.0,23.6
fx=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for i,t in enumerate(SIT):
    if i: fx.append((f'{S}/swish1.mp3' if i%2 else f'{S}/swish2.mp3',t-0.3,0.09))
    fx.append((f'{S}/benachrichtigung.mp3' if i<3 else f'{S}/grillen.mp3',t+0.2,0.12 if i<3 else 0.10))
    fx.append((f'{S}/ding.mp3',t+ANS,0.10))                 # OHNE: ruhig
    for k,d in enumerate(TH): fx.append((f'{S}/pop.mp3',t+d,0.15+0.03*k))
    fx.append((f'{S}/puls.mp3',t+TH[2],0.20))               # MIT: Panik
    if i==2: fx.append((f'{S}/zaehler.mp3',t+TH[1],0.12))
fx+=[(f'{S}/swish1.mp3',T_END-0.24,0.11),(f'{S}/ding.mp3',T_END+0.4,0.2),(f'{S}/swish2.mp3',T_SHARE-0.24,0.11),
     (f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish1.mp3',T_LOOP-0.24,0.11)]
ins=['-i','/home/user/kopfsache-kanal/video_001/musik/klavier.mp3']
fc=[f'[0]aresample=48000,volume=0.55,afade=t=in:d=0.2,afade=t=out:st={END-0.6}:d=0.6,atrim=0:{END}[m]']; lab=['[m]']
for k,(f,t,v) in enumerate(fx):
    ins+=['-i',f]; ms=int(max(t,0)*1000); n=k+1
    extra=',atrim=0:3.6,afade=t=out:st=2.6:d=1.0' if 'grillen' in f else (',atrim=0:1.2' if 'zaehler' in f else '')
    fc.append(f'[{n}]aresample=48000,aformat=channel_layouts=stereo,volume={v}{extra},adelay={ms}|{ms},apad,atrim=0:{END}[s{k}]'); lab.append(f'[s{k}]')
fc.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0[mix]')
raw=f'{D}/build/mix_roh.wav'
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[mix]','-ar','48000','-ac','2',raw],check=True)
m=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(m[m.rfind('{'):m.rfind('}')+1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',f'{D}/build/mix.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_OVERTHINKING.mp4'],check=True)
print('ok',END)
