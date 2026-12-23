import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.0,2); OUT='KOPFSACHE_VERMISST.mp4'
FX=[(f'{S}/puls.mp3',0.0,0.12),(f'{S}/benachrichtigung.mp3',0.9,0.07)]
for k in ['T2','M1','M2','M3','W','CTA']: FX+=[(f'{S}/whoosh.mp3',M[k]-0.12,0.10)]
FX+=[(f'{S}/ausloeser.mp3',M['T2']+0.4,0.09),(f'{S}/pop.mp3',M['M1']+0.3,0.08),(f'{S}/pop.mp3',M['M3']+0.4,0.09),(f'{S}/ding.mp3',M['W2']+0.9,0.12),(f'{S}/pop.mp3',M['CTA']+0.4,0.09),(f'{S}/pop.mp3',M['CTA']+0.65,0.09),(f'{S}/pop.mp3',M['CTA']+0.9,0.09)]
