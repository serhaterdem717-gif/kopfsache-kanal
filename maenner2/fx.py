import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.1,2); OUT='KOPFSACHE_MAENNER_V2.mp4'
TA=[M['A0'],M['A1'],M['A2'],M['A3'],M['A4']]; SA=[M['S0'],M['S1'],M['S2'],M['S3'],M['S4']]; T_FULL,T_FRIEND,T_TXT,T_SHARE,T_LOOP=M['FULL'],M['FRIEND'],M['TXT'],M['SHARE'],M['ENDE']+0.7
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for i,t in enumerate(TA): FX+=[(f'{S}/seite.mp3',t-0.1,0.10),(f'{S}/pop.mp3',SA[i]-0.1,0.12),(f'{S}/puff.mp3',SA[i]+0.3,0.09)]
FX+=[(f'{S}/pop.mp3',TA[4]+1.0,0.15),(f'{S}/swish1.mp3',T_FULL-0.24,0.11),(f'{S}/puls.mp3',T_FULL+0.6,0.24),
     (f'{S}/swish2.mp3',T_FRIEND-0.24,0.11),(f'{S}/schritte.mp3',T_FRIEND,0.09),(f'{S}/pop.mp3',T_FRIEND+0.6,0.15),(f'{S}/ding.mp3',T_TXT,0.2),
     (f'{S}/swish1.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish2.mp3',T_LOOP-0.24,0.11)]
