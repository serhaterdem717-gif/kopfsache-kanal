END=20.8; OUT='KOPFSACHE_MASKE.mp4'
B=[0.25,2.3,4.3]; T_HOME,T_DROP,T_EMPTY,T_GRAPH,T_FR,T_REAL,T_SHARE,T_LOOP=6.4,7.2,8.5,10.2,13.2,15.4,17.4,20.4
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for b in B: FX+=[(f'{S}/pop.mp3',b,0.16)]
FX+=[(f'{S}/swish1.mp3',T_HOME-0.24,0.11),(f'{S}/tuer_zu.mp3',T_HOME+0.1,0.10),(f'{S}/puff.mp3',T_DROP+0.6,0.14),(f'{S}/pop.mp3',T_EMPTY,0.14),
     (f'{S}/swish2.mp3',T_GRAPH-0.24,0.11),(f'{S}/pop.mp3',T_GRAPH,0.16),(f'{S}/zaehler.mp3',T_GRAPH+0.5,0.08),(f'{S}/puls.mp3',T_GRAPH+1.2,0.2),
     (f'{S}/swish1.mp3',T_FR-0.24,0.11),(f'{S}/schritte.mp3',T_FR,0.10),(f'{S}/puff.mp3',T_FR+1.8,0.12),(f'{S}/ding.mp3',T_REAL,0.22),
     (f'{S}/swish2.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish1.mp3',T_LOOP-0.24,0.11)]
