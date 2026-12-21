import json; M=json.load(open(f'{D}/build/marken.json')); END=round(M['ENDE']+1.1,2); OUT='KOPFSACHE_AKKU_V2.mp4'
TE=[M['E0'],M['E1'],M['E2'],M['E3'],M['E4']]; T_EMPTY,T_HOME,T_OK,T_SHARE,T_LOOP=M['EMPTY'],M['HOME'],M['OK'],M['SHARE'],M['ENDE']+0.7
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t in TE: FX+=[(f'{S}/pop.mp3',t,0.11),(f'{S}/puff.mp3',t+0.5,0.09)]
FX+=[(f'{S}/swish1.mp3',T_EMPTY-0.24,0.11),(f'{S}/puls.mp3',T_EMPTY+0.1,0.24),(f'{S}/swish2.mp3',T_HOME-0.24,0.11),
     (f'{S}/tuer_zu.mp3',T_HOME+0.1,0.10),(f'{S}/zaehler.mp3',T_HOME+0.7,0.08),(f'{S}/ding.mp3',T_HOME+3.8,0.2),(f'{S}/pop.mp3',T_OK,0.15),
     (f'{S}/swish1.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish2.mp3',T_LOOP-0.24,0.11)]
