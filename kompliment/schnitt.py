# Kürzt lange Pausen in der Sprachaufnahme und rechnet die Wortzeiten um.
import json, subprocess, re
D='/home/user/kopfsache-kanal/kompliment'
import os; os.makedirs(f'{D}/build', exist_ok=True)
log=subprocess.run(['ffmpeg','-hide_banner','-i',f'{D}/stimme/voll.mp3','-af','silencedetect=n=-42dB:d=0.22','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',log)]
en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',log)]
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/stimme/voll.mp3'],capture_output=True,text=True).stdout)
MAXP=0.60; RAND=0.25
TEMPO=0.96  # Stimme etwas langsamer (Tonhöhe bleibt)
cuts=[(s+RAND,e-RAND) for s,e in zip(st,en) if e-s>MAXP+0.02]
keep=[];p=0.0
for a,b in cuts: keep.append((p,a)); p=b
keep.append((p,dur))
def remap(t):
    off=0.0
    for a,b in cuts:
        if t>=b: off+=b-a
        elif t>a: return a-off
    return t-off
f=';'.join(f'[0]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.01:.4f}:d=0.01[k{i}]' for i,(a,b) in enumerate(keep))
f+=';'+''.join(f'[k{i}]' for i in range(len(keep)))+f'concat=n={len(keep)}:v=0:a=1,atempo={TEMPO}[o]'
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/stimme/voll.mp3','-filter_complex',f,'-map','[o]','-ar','48000','-ac','1',f'{D}/build/stimme.wav'],check=True)
a=json.load(open(f'{D}/stimme/voll.json'))['alignment']
words=[];cur='';s=e=0
for c,t0,t1 in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
    if c==' ':
        if cur: words.append((cur,remap(s),remap(e))); cur=''
        continue
    if not cur: s=t0
    cur+=c; e=t1
if cur: words.append((cur,remap(s),remap(e)))
words=[(w,a/TEMPO,b/TEMPO) for w,a,b in words]
json.dump(words,open(f'{D}/build/woerter.json','w'),ensure_ascii=False)
for i,(w,s,e) in enumerate(words): print(i,w,round(s,2),round(e,2))
print('Länge alt',round(dur,2),'neu',round(remap(dur)/TEMPO,2))
