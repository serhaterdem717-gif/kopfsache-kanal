END=21.2; OUT='KOPFSACHE_SCHIRM.mp4'
TP=[1.0,3.0,4.9,6.6]; T_RAIN,T_WHO,T_HELP,T_NO,T_SHARE,T_LOOP=8.4,11.4,13.8,15.4,17.8,20.8
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t in TP: FX+=[(f'{S}/schritte.mp3',t,0.08),(f'{S}/pop.mp3',t+0.25,0.14),(f'{S}/pop.mp3',t+0.75,0.17),(f'{S}/whoosh.mp3',t+0.8,0.07)]
FX+=[(f'{S}/swish1.mp3',T_RAIN-0.24,0.11),(f'{S}/puls.mp3',T_RAIN+0.1,0.22),(f'{S}/swish2.mp3',T_WHO-0.24,0.11),
     (f'{S}/swish1.mp3',T_HELP-0.24,0.11),(f'{S}/schritte.mp3',T_HELP,0.09),(f'{S}/ding.mp3',T_HELP+0.85,0.2),(f'{S}/pop.mp3',T_NO,0.15),
     (f'{S}/swish2.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish1.mp3',T_LOOP-0.24,0.11)]
