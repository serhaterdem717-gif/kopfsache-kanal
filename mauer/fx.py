END=21.2; OUT='KOPFSACHE_MAUER.mp4'
TE=[0.8,2.4,3.9,5.3,6.6,7.8]; T_SAFE,T_KNOCK,T_DOOR,T_TXT,T_SHARE,T_LOOP=9.2,12.4,13.3,14.6,17.8,20.8
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t in TE: FX+=[(f'{S}/whoosh.mp3',t-0.1,0.06),(f'{S}/tuer_zu.mp3',t+0.38,0.13)]
FX+=[(f'{S}/swish1.mp3',T_SAFE-0.24,0.11),(f'{S}/puls.mp3',T_SAFE+0.1,0.22),(f'{S}/swish2.mp3',T_KNOCK-0.24,0.11),
     (f'{S}/tippen.mp3',T_KNOCK+0.1,0.22),(f'{S}/ding.mp3',T_DOOR+0.4,0.2),(f'{S}/pop.mp3',T_TXT,0.15),
     (f'{S}/swish1.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish2.mp3',T_LOOP-0.24,0.11)]
