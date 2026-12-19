import json, subprocess
D='/home/user/kopfsache-kanal/rucksack'; S='/home/user/kopfsache-kanal/sfx_basis'
END=20.2
T0=[0.0,2.0,3.8,5.4,6.8]; T_HEAVY,T_FRIEND,T_TRUTH,T_FLY,T_LIGHT,T_SHARE,T_LOOP=8.8,11.0,12.9,13.5,14.7,17.0,19.8
fx=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t in T0:
    fx+=[(f'{S}/pop.mp3',t+0.6,0.16),(f'{S}/tuer_zu.mp3',t+1.25,0.10)]   # Antwort, Stein plumpst
fx+=[(f'{S}/swish1.mp3',T_HEAVY-0.24,0.11),(f'{S}/puls.mp3',T_HEAVY+0.1,0.24),
     (f'{S}/swish2.mp3',T_FRIEND-0.24,0.11),(f'{S}/schritte.mp3',T_FRIEND,0.10),(f'{S}/pop.mp3',T_FRIEND+0.4,0.16),
     (f'{S}/swish1.mp3',T_TRUTH-0.24,0.11),(f'{S}/pop.mp3',T_TRUTH,0.18),(f'{S}/whoosh.mp3',T_FLY,0.16),
     (f'{S}/ding.mp3',T_LIGHT,0.22),(f'{S}/swish2.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),
     (f'{S}/swish1.mp3',T_LOOP-0.24,0.11)]
ins=['-i','/home/user/kopfsache-kanal/video_001/musik/klavier.mp3']
fc=[f'[0]aresample=48000,volume=0.55,afade=t=in:d=0.2,afade=t=out:st={END-0.6}:d=0.6,atrim=0:{END}[m]']; lab=['[m]']
for k,(f,t,v) in enumerate(fx):
    ins+=['-i',f]; ms=int(max(t,0)*1000); n=k+1
    extra=',atrim=0:1.2,afade=t=out:st=0.8:d=0.4' if 'schritte' in f else ''
    fc.append(f'[{n}]aresample=48000,aformat=channel_layouts=stereo,volume={v}{extra},adelay={ms}|{ms},apad,atrim=0:{END}[s{k}]'); lab.append(f'[s{k}]')
fc.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0[mix]')
raw=f'{D}/build/mix_roh.wav'
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[mix]','-ar','48000','-ac','2',raw],check=True)
m=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(m[m.rfind('{'):m.rfind('}')+1])
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',f'{D}/build/mix.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/video_stumm.mp4','-i',f'{D}/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{D}/KOPFSACHE_RUCKSACK.mp4'],check=True)
print('ok',END)
