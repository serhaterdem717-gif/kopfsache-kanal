import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.2,2); OUT='KOPFSACHE_OVERTHINKING_MC.mp4'
FX=[(f'{S}/whoosh.mp3',0.0,0.12),(f'{S}/pop.mp3',0.1,0.12)]
for k in ['S1','S2','S3']: FX+=[(f'{S}/swish1.mp3',M[k]-0.1,0.13),(f'{S}/pop.mp3',M[k]+0.15,0.11)]
FX+=[(f'{S}/tippen.mp3',M['S1A']+0.5,0.10),(f'{S}/benachrichtigung.mp3',M['S1A']+2.0,0.14),(f'{S}/pop.mp3',M['S1A']+2.4,0.12),
     (f'{S}/tippen.mp3',M['S1B']+0.2,0.08),(f'{S}/puff.mp3',M['S1B']+1.0,0.08),(f'{S}/tippen.mp3',M['S1B']+2.4,0.08),(f'{S}/pop.mp3',M['S1C'],0.12),
     (f'{S}/pop.mp3',M['S2A']+0.2,0.11),(f'{S}/pop.mp3',M['S2B']+0.1,0.12),(f'{S}/pop.mp3',M['S2C']+0.1,0.12),(f'{S}/pop.mp3',M['S2D']+0.1,0.12),(f'{S}/puls.mp3',M['S2C'],0.18),
     (f'{S}/pop.mp3',M['S3A']+1.3,0.11),(f'{S}/ding.mp3',M['S3B'],0.10),(f'{S}/frage.mp3',M['S3C'],0.10),(f'{S}/zaehler.mp3',M['S3D'],0.07),
     (f'{S}/swish2.mp3',M['END']-0.1,0.12),(f'{S}/pop.mp3',M['END']+0.6,0.12),(f'{S}/pop.mp3',M['END2'],0.12),
     (f'{S}/swish1.mp3',M['HELP']-0.1,0.1),(f'{S}/pop.mp3',M['HELP']+1.5,0.11),(f'{S}/swish2.mp3',M['CTA']-0.1,0.1)]
FX+=[(f'{S}/pop.mp3',M['CTA']+1.4+i*0.35,0.11) for i in range(3)]+[(f'{S}/ding.mp3',M['CTA']+3,0.14)]
