END=19.6; OUT='KOPFSACHE_ZUERST.mp4'
MSG=[(0.0,1),(1.3,0),(2.5,1),(3.7,1),(4.8,0),(5.8,1),(6.8,1)]; T_STOP,T_NIX,T_TXT,T_SHARE,T_LOOP=8.2,11.4,12.8,16.2,19.2
DAYS=[9.3,9.9,10.5,11.0]
FX=[(f'{D}/../kompliment/sfx/tief.mp3',0.0,0.18)]
for t,m in MSG: FX.append((f'{S}/pop.mp3' if m else f'{S}/benachrichtigung.mp3',t,0.15 if m else 0.10))
FX+=[(f'{S}/swish1.mp3',T_STOP-0.24,0.11)]+[(f'{S}/seite.mp3',d,0.10) for d in DAYS]+[(f'{S}/grillen.mp3',T_NIX,0.10),
     (f'{S}/swish2.mp3',T_TXT-0.24,0.11),(f'{S}/ding.mp3',T_TXT+0.4,0.2),(f'{S}/swish1.mp3',T_SHARE-0.24,0.11),(f'{S}/pop.mp3',T_SHARE+0.6,0.16),(f'{S}/swish2.mp3',T_LOOP-0.24,0.11)]
