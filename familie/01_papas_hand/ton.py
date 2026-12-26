# Eigene Klaviermusik + Geräusche -> build/ton.wav (alles berechnet, keine fremden Aufnahmen)
import numpy as np, wave
SR=44100; D=22.0; n=int(SR*D); rng=np.random.default_rng(3); L=np.zeros(n+SR*6); R=L.copy(); GL=L.copy(); GR=L.copy()
f=lambda m:440*2**((m-69)/12)
def add(a,t,l,r=None,pan=0,ziel=(L,R)):
    i=int(t*SR); r=l if r is None else r; m=min(len(l),len(ziel[0])-i); ziel[0][i:i+m]+=a*(1-max(0,pan))*l[:m]; ziel[1][i:i+m]+=a*(1+min(0,pan))*r[:m]
def klavier(m,dur=4.5,hart=.5):
    t=np.arange(int(SR*dur))/SR; y=np.zeros_like(t); F=f(m)
    for k in range(1,10):
        fk=F*k*np.sqrt(1+.0004*k*k)
        if fk>9000: break
        a=np.exp(-(k-1)*(1.0-.5*hart))/k**.4; y+=a*np.sin(2*np.pi*fk*t+k)*np.exp(-t*(.55+.35*k)*(F/260)**.45)
    y*=np.minimum(1,t/.006); h=rng.normal(size=len(t))*np.exp(-t*140)*.05; return (y+h)*np.minimum(1,(dur-t)/.3)
def streicher(m,dur,an=1.2):
    t=np.arange(int(SR*dur))/SR; o=[]
    for s in(-1,1):
        y=0
        for c in(-6,0,7): 
            F=f(m)*2**((c+s*2)/1200); ph=2*np.pi*F*t+.12*np.sin(2*np.pi*5.1*t+s)
            y=y+sum(np.sin(k*ph+c)/k**1.7 for k in range(1,8))
        o.append(y*np.minimum(1,t/an)*np.minimum(1,(dur-t)/1.0))
    return o
# Teil A: 0 bis 13,2 s = 4 Akkorde zu je 3,3 s (Am F C G)
A=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67])]; mel=[[76,None,74,72],[72,None,69,72],[79,None,76,74],[74,None,71,None]]
b=3.3/8
for i,(ba,ak) in enumerate(A):
    t0=i*3.3; add(.26,t0,klavier(ba,5,.3)); add(.2,t0,klavier(ba+12,4,.3))
    for q in range(8): add(.2+.03*i,t0+q*b,klavier(ak[[0,1,2,3,2,3,1,2][q]],2.6,.35),pan=.25)
    for q,m in enumerate(mel[i]):
        if m: add(.42,t0+q*2*b,klavier(m,3.5,.55),pan=-.2)
    if i:
        for m in ak[:3]: l,r=streicher(m,3.8); add(.018*i,t0-.2,l,r)
fade=np.ones(len(L)); s=int(13.2*SR); fade[s:s+int(.25*SR)]=np.linspace(1,0,int(.25*SR)); fade[s+int(.25*SR):]=0; L*=fade*1.05; R*=fade*1.05
# Teil B: ab 15,0 geht der Song auf (C G Am F C) mit Streichern
B=[(36,[60,64,67,72]),(43,[59,62,67,71]),(45,[60,64,69,72]),(41,[60,65,69,72]),(36,[60,64,67,72])]; mb=[[84,83,79,76],[79,81,83,None],[84,83,81,76],[81,79,77,76],[76,None,None,None]]; c=.19; t0=15.0
for i,(ba,ak) in enumerate(B):
    dur=c*8 if i<4 else 5; g=[1,1,.9,.8,.6][i]; add(.5*g,t0,klavier(ba,6,.6)); add(.42*g,t0,klavier(ba+12,5,.6))
    for m in ak: add(.2*g,t0,klavier(m,5,.6)); l,r=streicher(m,dur+1.0,.35); add(.05*g,t0,l,r)
    l,r=streicher(ba+12,dur+1,.3); add(.06*g,t0,l,r)
    if i<4:
        for q in range(8): add(.24*g,t0+q*c,klavier(ak[q%4],2.4,.5),pan=.25)
    for q,m in enumerate(mb[i]):
        if m: add(.55*g,t0+q*2*c,klavier(m,4,.75),pan=-.15)
    t0+=dur
# Geräusche
def rausch(dur,lo,hi):
    m=int(SR*dur); F=np.fft.rfft(rng.normal(size=m)); q=np.fft.rfftfreq(m,1/SR); F*=np.exp(-((np.log(np.maximum(q,1))-np.log(np.sqrt(lo*hi)))/np.log(hi/lo)*2)**2); y=np.fft.irfft(F,m); return y/np.abs(y).max()
G=(GL,GR); w=rausch(3.4,180,900); t=np.arange(len(w))/SR; add(.16,12.2,w*np.sin(np.pi*t/3.4)**2*(1+.4*np.sin(5*t)),ziel=G)
def schlag(): t=np.arange(int(.3*SR))/SR; return np.sin(2*np.pi*(52*t+3*(1-np.exp(-t*30))/3))*np.exp(-t*14)
for x in(13.5,13.72,14.25,14.45): add(.42,x,schlag(),ziel=G)
def tritt(h): t=np.arange(int(.12*SR))/SR; return rausch(.12,300*h,2200*h)*np.exp(-t*40)*np.minimum(1,t/.004)
for x in np.arange(.2,13,.62): add(.055,x,tritt(1),pan=-.3,ziel=G)
for x in np.arange(3.9,6.6,.3): add(.06,x,tritt(1.5),pan=.35,ziel=G)
for x in np.arange(15.1,16.3,.24): add(.2,x,tritt(1.2),pan=.2,ziel=G)
for x in np.arange(17.5,21,.7): add(.07,x,tritt(1),ziel=G)
for x in(1.15,18.6): t=np.arange(int(.22*SR))/SR; add(.13,x,np.sin(2*np.pi*(520*t-700*t*t))*np.sin(np.pi*t/.22),ziel=G)
# Aufschwung in die Öffnung
r=rausch(.7,700,6000)*np.linspace(0,1,int(.7*SR))**3; add(.22,14.33,r,ziel=G)
def hall(x,s):
    m=int(2.4*SR); t=np.arange(m)/SR; ir=np.random.default_rng(s).normal(size=m)*np.exp(-t*2.6); F=np.fft.rfft(ir); q=np.fft.rfftfreq(m,1/SR); F*=1/(1+(q/3500)**2); ir=np.fft.irfft(F,m); ir/=np.sqrt((ir**2).sum()); N=len(x)+m; return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:len(x)]
k=np.abs(np.stack([L,R])).max(); L/=k; R/=k
hl,hr=hall(L,1),hall(R,2); stille=np.ones(len(L)); a,e=int(13.45*SR),int(15*SR); stille[s:a]=np.linspace(1,.25,a-s); stille[a:e]=np.linspace(.25,.04,e-a)
y=np.stack([L+.3*hl*stille+GL*.9,R+.3*hr*stille+GR*.9])[:,:n]; y[:,-int(1.1*SR):]*=np.linspace(1,0,int(1.1*SR))**.7; y/=np.abs(y).max()*1.05
w=wave.open('build/ton.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T*32767).astype('<i2').tobytes()); w.close()
