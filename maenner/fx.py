END=21.0; OUT='KOPFSACHE_MAENNER.mp4'
TA=[0.2,3.0,5.0,6.9,8.7]; T_FULL,T_FRIEND,T_TXT,T_SHARE,T_LOOP=10.6,13.2,14.8,17.6,20.6
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for i,t in enumerate(TA): FX+=[(f'{S}/seite.mp3',t-0.1,0.10),(f'{S}/pop.mp3',t+0.4,0.15),(f'{S}/puff.mp3',t+0.7,0.11)]
FX+=[(f'{S}/pop.mp3',TA[4]+1.0,0.15),(f'{S}/swish1.mp3',T_FULL-0.24,0.11),(f'{S}/puls.mp3',T_FULL+0.6,0.24),
     (f'{S}/swish2.mp3',T_FRIEND-0.24,0.11),(f'{S}/schritte.mp3',T_FRIEND,0.09),(f'{S}/pop.mp3',T_FRIEND+0.6,0.15),(f'{S}/ding.mp3',T_TXT,0.2),
     (f'{S}/swish1.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish2.mp3',T_LOOP-0.24,0.11)]
