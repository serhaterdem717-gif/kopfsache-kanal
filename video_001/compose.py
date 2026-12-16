import json, subprocess, numpy as np, math, sys
from PIL import Image, ImageFilter
W,H,FPS=1080,1920,30
D='/home/user/kopfsache-kanal/video_001'
def lead(i):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'{D}/stimme/l{i}.mp3','-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
    a=np.abs(np.frombuffer(raw,np.int16).astype(float))/32768
    thr=10**(-45/20); idx=np.argmax(a>thr); return idx/48000
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
# word timings
def words(i):
    d=json.load(open(f'{D}/stimme/l{i}.json')); a=d['alignment']; off=lead(i)
    ch=a['characters']; st=a['character_start_times_seconds']; en=a['character_end_times_seconds']
    out=[];cur='';s=None;inb=False
    for c,t0,t1 in zip(ch,st,en):
        if c=='[': inb=True
        if inb:
            if c==']': inb=False
            continue
        if c==' ':
            if cur: out.append((cur,s-off,e-off)); cur=''
            continue
        if not cur: s=t0
        cur+=c; e=t1
    if cur: out.append((cur,s-off,e-off))
    return out
PAUSE={1:0.55,2:0.5,3:0.55,4:0.85,5:0.8,6:0.45}
start={};t=0.15
for i in range(1,8):
    start[i]=t; t+=dur(f'{D}/build/l{i}.wav')+PAUSE.get(i,0)
END7=t; TOTAL=round(END7+3.6,2)
W_={i:[(w,start[i]+a,start[i]+b) for w,a,b in words(i)] for i in range(1,8)}
json.dump({'start':start,'total':TOTAL,'words':W_},open(f'{D}/build/zeitplan.json','w'),ensure_ascii=False,indent=1)
print('Länge',TOTAL, {k:round(v,2) for k,v in start.items()})

# ---------- Szenen ----------
S=start
cuts=[0, S[2]-0.25, S[3]-0.25, S[4]-0.25, S[5]-0.35, S[6]-0.3, TOTAL]
XF=[0,0.5,0.5,0.5,0.8,0.7]
KB=[ # z0,z1,(cx0,cy0),(cx1,cy1)
 (1.00,1.10,(0.50,0.52),(0.40,0.58)),
 (1.08,1.00,(0.55,0.62),(0.52,0.55)),
 (1.00,1.09,(0.48,0.50),(0.56,0.42)),
 (1.10,1.02,(0.50,0.48),(0.50,0.52)),
 (1.00,1.08,(0.45,0.50),(0.55,0.48)),
 (1.00,1.12,(0.50,0.50),(0.52,0.40)),
]
TEXTY=[700,560,1250,1300,1280,1270]   # Textmitte pro Szene (für Abdunklung)
imgs=[Image.open(f'{D}/bilder/b{k}.png').convert('RGB') for k in range(1,7)]
SW,SH=imgs[0].size
def ease(x): return x*x*(3-2*x)
def frame_of(k,t):
    a,b=cuts[k],cuts[k+1]+ (XF[k+1] if k+1<len(XF) else 0)
    u=ease(min(max((t-a)/(b-a),0),1))
    z0,z1,c0,c1=KB[k]; z=z0+(z1-z0)*u
    cx=(c0[0]+(c1[0]-c0[0])*u)*SW; cy=(c0[1]+(c1[1]-c0[1])*u)*SH
    base=SW/W  # Quellpixel pro Zielpixel bei z=1
    s=base/z
    cx=min(max(cx,W*s/2),SW-W*s/2); cy=min(max(cy,H*s/2),SH-H*s/2)
    return np.asarray(imgs[k].transform((W,H),Image.AFFINE,(s,0,cx-W*s/2,0,s,cy-H*s/2),resample=Image.BICUBIC),dtype=np.float32)
yy=np.linspace(0,1,H)[:,None]; xx=np.linspace(0,1,W)[None,:]
vign=(1-0.42*np.clip(((xx-0.5)**2*1.2+(yy-0.5)**2)*2.2,0,1))[...,None].astype(np.float32)
def band(y):
    g=np.exp(-((np.arange(H)-y)/230.0)**2)[:,None,None]
    return (1-0.30*g).astype(np.float32)
bands=[band(y) for y in TEXTY]
endband=band(1180)
rng=np.random.default_rng(7)
def render(t):
    k=max(i for i in range(6) if cuts[i]<=t)
    f=frame_of(k,t)*bands[k]
    if k+1<6 and t>cuts[k+1]-0 and False: pass
    # Überblendung in die nächste Szene
    if k+1<6:
        x0=cuts[k+1]-XF[k+1]/2
    if k>0 and t<cuts[k]+XF[k]/2:
        x0=cuts[k]-XF[k]/2; m=ease((t-x0)/XF[k])
        f=frame_of(k-1,t)*bands[k-1]*(1-m)+f*m
    elif k+1<6 and t>=cuts[k+1]-XF[k+1]/2:
        x0=cuts[k+1]-XF[k+1]/2; m=ease((t-x0)/XF[k+1])
        f=f*(1-m)+frame_of(k+1,t)*bands[k+1]*m
    # Schlusskarte: abdunkeln
    if t>END7-0.2:
        m=ease(min((t-END7+0.2)/1.0,1)); f=f*(1-0.45*m)*(1-(1-endband)*m*0.6/0.42*0.42) 
    f=f*vign*1.10
    # warmer/kühler Look leicht
    f+=rng.normal(0,5.5,(H,W,1)).astype(np.float32)
    if t<0.12: pass
    fade=min(1,(TOTAL-t)/0.6)
    return np.clip(f*fade,0,255).astype(np.uint8)

# ---------- Text (ASS) ----------
AMBER='&H6FC8FF&'  # BGR: warmes Bernstein
def ts(x):
    x=max(x,0); h=int(x//3600); m=int(x%3600//60); s=x%60
    return f'{h}:{m:02d}:{s:05.2f}'
CH={ # Zeile: [(Wortindex-Start, Text mit Hervorhebung)]
 1:[(0,'Du bist nicht {*}faul.')],
 2:[(0,'Du stehst morgens auf,'),(4,'obwohl sich alles in dir\\N{*}schwer anfühlt.')],
 3:[(0,'Du lächelst,'),(2,'damit {*}niemand nachfragt.')],
 4:[(0,'Und abends fragst du dich,'),(5,'warum du wieder\\N{*}nichts geschafft hast.')],
 5:[(0,'Aber du hast den ganzen Tag\\N{*}gekämpft.'),(7,'Nur hat es niemand gesehen.')],
 6:[(0,'Sei heute ein bisschen\\N{*}sanfter mit dir.')],
 7:[(0,'Und wenn es nicht\\Nbesser wird:'),(5,'Rede mit jemandem.'),(8,'Du musst das\\N{*}nicht alleine tragen.')],
}
SZ={1:0,2:1,3:2,4:3,5:4,6:5,7:5}
def mark(s):
    # {*}Wort... -> bis Zeilenende/Punkt in Bernstein
    out='';i=0
    while i<len(s):
        if s.startswith('{*}',i):
            j=i+3; k=s.find('\\N',j); k=len(s) if k<0 else k
            out+='{\\c'+AMBER+'}'+s[j:k]+'{\\c&HFFFFFF&}'; i=k
        else: out+=s[i]; i+=1
    return out
ev=[]
def dlg(a,b,txt,style='T',pos=None,fad=(260,220)):
    p=f'\\pos({pos[0]},{pos[1]})' if pos else ''
    ev.append(f'Dialogue: 0,{ts(a)},{ts(b)},{style},,0,0,0,,{{\\fad({fad[0]},{fad[1]}){p}}}{txt}')
for i in range(1,8):
    w=W_[i]; ch=CH[i]
    y=TEXTY[SZ[i]]
    for n,(wi,txt) in enumerate(ch):
        a=w[wi][1]-0.08
        b=(w[ch[n+1][0]][1]-0.1) if n+1<len(ch) else (w[-1][2]+ (PAUSE.get(i,0.4)*0.8))
        if i==1: a=0.0; b=w[-1][2]+0.45
        if i==7 and n==len(ch)-1: b=END7+0.15
        st='H' if i==1 else 'T'
        dlg(a,b,mark(txt),st,(W//2,y),fad=(0 if i==1 else 260,220))
# Haken-Zeile über dem Titel ab Bild 1
dlg(0.0,S[1]+2.05,'für alle, die heute müde sind','K',(W//2,560),fad=(0,220))
# Hilfe-Hinweis ab Zeile 7 bis Ende
dlg(W_[7][5][1],TOTAL,'Hilfe rund um die Uhr – kostenlos & anonym:\\N{\\b1}TelefonSeelsorge 0800 111 0 111','S',(W//2,1455),fad=(400,0))
dlg(END7+0.35,TOTAL,'Schick das jemandem,\\Nder das heute\\N{\\c'+AMBER+'}hören muss.','E',(W//2,1180),fad=(500,0))
ass=f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: H,Inter SemiBold,124,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,0,0,0,0,100,100,0,0,1,0,5,5,60,60,0,1
Style: T,Inter Medium,70,&H00FFFFFF,&H00FFFFFF,&H00000000,&H70000000,0,0,0,0,100,100,0,0,1,0,4,5,70,70,0,1
Style: K,Inter Light,52,&H20FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,2,0,1,0,3,5,60,60,0,1
Style: S,Inter,38,&H10FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,0,3,5,80,80,0,1
Style: E,Inter SemiBold,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,0,0,0,0,100,100,0,0,1,0,5,5,70,70,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""+'\n'.join(ev)+'\n'
open(f'{D}/build/text.ass','w').write(ass)

# ---------- Audio ----------
def audio():
    ins=[];flt=[]
    for i in range(1,8):
        ins+=['-i',f'{D}/build/l{i}.wav']
        ms=int(S[i]*1000); flt.append(f'[{i-1}]adelay={ms}|{ms},apad[v{i}]')
    ins+=['-i',f'{D}/musik/klavier.mp3']
    vm=''.join(f'[v{i}]' for i in range(1,8))
    fc=';'.join(flt)+f';{vm}amix=inputs=7:normalize=0,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,equalizer=f=3500:t=q:w=1:g=1.5,pan=stereo|c0=c0|c1=c0,atrim=0:{TOTAL}[voc];' \
       f'[7]aresample=48000,volume=0.20,afade=t=out:st={TOTAL-2.2}:d=2.2,atrim=0:{TOTAL}[mus];[voc][mus]amix=inputs=2:normalize=0[mix]'
    subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',fc,'-map','[mix]','-ar','48000','-ac','2',f'{D}/build/mix_roh.wav'],check=True)
    m=subprocess.run(['ffmpeg','-hide_banner','-i',f'{D}/build/mix_roh.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    j=json.loads(m[m.rfind('{'):m.rfind('}')+1])
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/build/mix_roh.wav','-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',f'{D}/build/mix.wav'],check=True)

if __name__=='__main__' and len(sys.argv)>1:
    if 'audio' in sys.argv: audio(); print('Audio ok')
    if 'video' in sys.argv:
        out=sys.argv[-1]
        n=int(round(TOTAL*FPS))
        p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',f'{D}/build/mix.wav',
            '-vf',f"ass={D}/build/text.ass",'-c:v','libx264','-preset','slow','-crf','17','-maxrate','14M','-bufsize','28M','-pix_fmt','yuv420p','-profile:v','high',
            '-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',out],stdin=subprocess.PIPE)
        for fi in range(n):
            p.stdin.write(render(fi/FPS).tobytes())
            if fi%150==0: print('Bild',fi,'/',n,flush=True)
        p.stdin.close(); p.wait(); print('fertig',p.returncode)
