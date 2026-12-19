END=20.8; OUT='KOPFSACHE_AKKU.mp4'
TE=[0.8,2.6,4.2,5.7,7.1]; T_EMPTY,T_HOME,T_OK,T_SHARE,T_LOOP=8.6,10.9,15.0,17.4,20.4
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t in TE: FX+=[(f'{S}/pop.mp3',t,0.15),(f'{S}/puff.mp3',t+0.5,0.12)]
FX+=[(f'{S}/swish1.mp3',T_EMPTY-0.24,0.11),(f'{S}/puls.mp3',T_EMPTY+0.1,0.24),(f'{S}/swish2.mp3',T_HOME-0.24,0.11),
     (f'{S}/tuer_zu.mp3',T_HOME+0.1,0.10),(f'{S}/zaehler.mp3',T_HOME+0.7,0.08),(f'{S}/ding.mp3',T_HOME+3.8,0.2),(f'{S}/pop.mp3',T_OK,0.15),
     (f'{S}/swish1.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish2.mp3',T_LOOP-0.24,0.11)]
