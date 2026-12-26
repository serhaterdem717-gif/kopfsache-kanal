# Eigene Klaviermusik + Geräusche -> build/ton.wav (alles berechnet, keine fremden Aufnahmen)
import numpy as np, wave
SR=44100; D=22.5; n=int(SR*D); rng=np.random.default_rng(3); L=np.zeros(n+SR*6); R=L.copy(); GL=L.copy(); GR=L.copy()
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
# Teil A: 0 bis 11 s, Akkorde auf den Schnitten
T=[0,1.55,3.1,4.65,6.2,7.8,9.4,11]; A=[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,67]),(45,[57,60,64,69]),(41,[57,60,65,69]),(40,[56,59,64,68])]
mel=[[76,72],[72,77],[79,76],[74,71],[76,81],[77,81],[80,83]]
for i,(ba,ak) in enumerate(A):
    t0=T[i]; b=(T[i+1]-t0)/4; g=.8+.07*i; add(.3*g,t0,klavier(ba,5,.35)); add(.22*g,t0,klavier(ba+12,4,.35))
    for q in range(4): add(.24*g,t0+q*b,klavier(ak[[0,2,3,2][q]],2.6,.4),pan=.25)
    for q,m in enumerate(mel[i]): add(.46*g,t0+q*2*b,klavier(m,3.5,.6),pan=-.2)
    if i>1:
        for m in ak[:3]: l,r=streicher(m,2.2,.6); add(.012*i,t0-.1,l,r)
fade=np.ones(len(L)); s=int(11*SR); e=int(.2*SR); fade[s:s+e]=np.linspace(1,0,e); fade[s+e:]=0; L*=fade*1.05; R*=fade*1.05
# Teil B: ab 15,6 (F C G Am F C)
B=[(41,[60,65,69,72]),(36,[60,64,67,72]),(43,[59,62,67,71]),(45,[60,64,69,72])]; B=B[:2]+[(43,[59,62,67,71]),(36,[60,64,67,72])]; mb=[[81,79,77,76],[79,76,72,74],[74,79,83,81],[84,83,79,76]]; c=.1875; t0=15.6
for i,(ba,ak) in enumerate(B):
    dur=c*8 if i<3 else 5; g=[.72,.85,.95,1][i]; add(.5*g,t0,klavier(ba,6,.6)); add(.42*g,t0,klavier(ba+12,5,.6))
    for m in ak: add(.2*g,t0,klavier(m,5,.6)); l,r=streicher(m,dur+1,.4); add(.045*g,t0,l,r)
    l,r=streicher(ba+12,dur+1,.3); add(.06*g,t0,l,r)
    for q in range(8): add(.22*g,t0+q*c,klavier(ak[q%4],2.4,.5),pan=.25)
    for q,m in enumerate(mb[i]): add(.55*g,t0+q*2*c,klavier(m,4,.75),pan=-.15)
    t0+=dur
# Geräusche
def rausch(dur,lo,hi):
    m=int(SR*dur); F=np.fft.rfft(rng.normal(size=m)); q=np.fft.rfftfreq(m,1/SR); F*=np.exp(-((np.log(np.maximum(q,1))-np.log(np.sqrt(lo*hi)))/np.log(hi/lo)*2)**2); y=np.fft.irfft(F,m); return y/np.abs(y).max()
G=(GL,GR)
def tt(d): return np.arange(int(d*SR))/SR
def huelle(t,d,k=.012): return np.minimum(1,t/k)*np.minimum(1,(d-t)/k)
def brumm(d): t=tt(d); return np.tanh(2.2*np.sin(2*np.pi*150*t)*(.75+.25*np.sin(2*np.pi*24*t)))*huelle(t,d)
P=1/2.2
def summen(a,e,v,pan=0):
    k=int(np.ceil(a/P-1e-6))
    while k*P<e:
        d=min(.62*P,e-k*P)
        if d>.05: add(v,k*P,brumm(d),pan=pan,ziel=G)
        k+=1
summen(0,2.1,.13,.3)
for a,e in((3.15,4.3),(6.25,7.05),(7.85,8.65),(9.45,10.25)):
    k=0
    while k*P<e-a: add(.09,a+k*P,brumm(min(.62*P,e-a-k*P)),pan=.3,ziel=G); k+=1
def klick(): t=tt(.09); return np.sin(2*np.pi*(700*t-2400*t*t))*np.exp(-t*45)
def wisch(): t=tt(.28); return rausch(.28,500,3500)*np.sin(np.pi*t/.28)**2
for x in(2.1,4.45,7.1,8.7,10.3): add(.3,x,klick(),ziel=G); add(.12,x,wisch(),pan=.3,ziel=G)
def dumpf(): t=tt(.35); return np.sin(2*np.pi*(62*t-25*t*t))*np.exp(-t*12)
for x in(6.77,8.37,9.97): add(.3,x,dumpf(),ziel=G)
# Stille: Wanduhr, Wind, dann Freizeichen und Auflegen
def tick(h): t=tt(.05); return rausch(.05,1500*h,5000*h)*np.exp(-t*90)
for j,x in enumerate(np.arange(11.3,14,.5)): add(.2,x,tick(1 if j%2 else 1.3),ziel=G)
w=rausch(3.2,180,900); t=np.arange(len(w))/SR; add(.12,11,w*np.sin(np.pi*t/3.2)**2,ziel=G)
t=tt(.85); add(.13,14.08,np.sin(2*np.pi*425*t)*huelle(t,.85),ziel=G)
for x in(15.05,15.22,15.39): t=tt(.1); add(.12,x,np.sin(2*np.pi*425*t)*huelle(t,.1),ziel=G)
for x,f0 in((15.62,1319),(15.74,1760)): t=tt(.6); add(.1,x,np.sin(2*np.pi*f0*t)*np.exp(-t*8),ziel=G)
def hall(x,s):
    m=int(2.4*SR); t=np.arange(m)/SR; ir=np.random.default_rng(s).normal(size=m)*np.exp(-t*2.6); F=np.fft.rfft(ir); q=np.fft.rfftfreq(m,1/SR); F*=1/(1+(q/3500)**2); ir=np.fft.irfft(F,m); ir/=np.sqrt((ir**2).sum()); N=len(x)+m; return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:len(x)]
k=np.abs(np.stack([L,R])).max(); L/=k; R/=k
hl,hr=hall(L,1),hall(R,2); stille=np.ones(len(L)); a,e=int(11.4*SR),int(15.6*SR); stille[s:a]=np.linspace(1,.25,a-s); stille[a:e]=np.linspace(.25,.04,e-a)
y=np.stack([L+.3*hl*stille+GL*.9,R+.3*hr*stille+GR*.9])[:,:n]; y[:,-int(1.1*SR):]*=np.linspace(1,0,int(1.1*SR))**.7; y/=np.abs(y).max()*1.05
w=wave.open('build/ton.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T*32767).astype('<i2').tobytes()); w.close()
