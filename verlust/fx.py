import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.2,2); OUT='KOPFSACHE_VERLUSTANGST.mp4'
FX=[(f'{S}/pop.mp3',0.1,0.10),(f'{S}/puls.mp3',M['T2']-0.3,0.14),(f'{S}/pop.mp3',M['T2']+0.2,0.13),(f'{S}/pop.mp3',M['T3'],0.12)]
for k in ['P1','P2','P3','W','CTA']: FX+=[(f'{S}/swish2.mp3',M[k]-0.1,0.11),(f'{S}/pop.mp3',M[k]+0.05,0.10)]
FX+=[(f'{S}/benachrichtigung.mp3',M['P1']+0.4,0.13),(f'{S}/zaehler.mp3',M['P1B'],0.06),(f'{S}/puff.mp3',M['P1B']+1.2,0.10),(f'{S}/pop.mp3',M['P1B']+1.4,0.11)]
FX+=[(f'{S}/pop.mp3',M['P2']+0.4+i*0.45,0.09) for i in range(5)]+[(f'{S}/pop.mp3',M['P2B']+0.6,0.11)]
FX+=[(f'{S}/ding.mp3',M['P3']+0.3,0.10),(f'{S}/puls.mp3',M['P3B']+0.3,0.15),(f'{S}/pop.mp3',M['P3B']+1.0,0.12),
     (f'{S}/pop.mp3',M['W']+0.2,0.11),(f'{S}/ding.mp3',M['W2']+0.8,0.12)]
FX+=[(f'{S}/pop.mp3',M['CTA']+0.4+i*0.25,0.10) for i in range(3)]+[(f'{S}/ding.mp3',M['CTA']+1.6,0.14)]
