import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.1,2); OUT='KOPFSACHE_SCHIRM_V2.mp4'
TP=[M['P0'],M['P1'],M['P2'],M['P3']]; KT=[M['K0'],M['K1'],M['K2'],M['K3']]; T_RAIN,T_WHO,T_HELP,T_NO,T_SHARE,T_LOOP=M['RAIN'],M['WHO'],M['HELP'],M['NO'],M['SHARE'],M['ENDE']+0.7
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t,k in zip(TP,KT): FX+=[(f'{S}/schritte.mp3',t,0.06),(f'{S}/pop.mp3',t+0.15,0.11),(f'{S}/pop.mp3',k-0.05,0.14),(f'{S}/whoosh.mp3',k,0.06)]
FX+=[(f'{S}/swish1.mp3',T_RAIN-0.24,0.11),(f'{S}/puls.mp3',T_RAIN+0.1,0.22),(f'{S}/swish2.mp3',T_WHO-0.24,0.11),
     (f'{S}/swish1.mp3',T_HELP-0.24,0.11),(f'{S}/schritte.mp3',T_HELP,0.09),(f'{S}/ding.mp3',T_HELP+0.85,0.2),(f'{S}/pop.mp3',T_NO,0.15),
     (f'{S}/swish2.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish1.mp3',T_LOOP-0.24,0.11)]
