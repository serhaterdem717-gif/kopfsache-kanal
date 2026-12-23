import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.2,2); OUT='KOPFSACHE_ERSCHOEPFT.mp4'
FX=[(f'{S}/pop.mp3',0.1,0.12),(f'{S}/puls.mp3',0.2,0.14),(f'{S}/swish1.mp3',M['T2']-0.05,0.10),(f'{S}/pop.mp3',M['T2']+0.35,0.13),(f'{S}/pop.mp3',M['T3'],0.12)]
for k in ['P1','P2','P3','P4','P5','W','HELP','CTA']: FX+=[(f'{S}/swish2.mp3',M[k]-0.1,0.11),(f'{S}/pop.mp3',M[k]+0.05,0.10)]
FX+=[(f'{S}/puff.mp3',M['P1B']+1.0,0.12),(f'{S}/pop.mp3',M['P1B']+1.4,0.12),
     (f'{S}/zaehler.mp3',M['P2B']+0.3,0.05),(f'{S}/pop.mp3',M['P2B']+0.6,0.11),(f'{S}/frage.mp3',M['P2B']+1.4,0.09),
     (f'{S}/puls.mp3',M['P3']+1.0,0.16),(f'{S}/puff.mp3',M['P3B']+0.2,0.10),
     (f'{S}/zaehler.mp3',M['P4']+0.8,0.07),(f'{S}/frage.mp3',M['P4B']+0.4,0.10),
     (f'{S}/tippen.mp3',M['P5']+0.6,0.08),(f'{S}/benachrichtigung.mp3',M['P5']+1.6,0.13),(f'{S}/pop.mp3',M['P5B'],0.11),
     (f'{S}/ding.mp3',M['W2']+0.2,0.12),(f'{S}/pop.mp3',M['HELP']+0.3,0.11)]
FX+=[(f'{S}/pop.mp3',M['CTA']+0.8+i*0.25,0.10) for i in range(5)]+[(f'{S}/ding.mp3',M['CTA']+2.4,0.14)]
