#!/bin/bash
# tools/musik_vorschau.sh ORDNER t1 t2 … → Bildbogen nach $2-Datei? Nein: schreibt /tmp/claude-0/s/908186596838/scratchpad/ruck/ORDNER.png
O=$1; shift; R=/home/user/kopfsache-kanal; P=/tmp/claude-0/s/908186596838/scratchpad/ruck; mkdir -p $P
cd $R/$O && mkdir -p build && rm -f build/v_*.png && python3 $R/tools/musik_bau.py $O html >/dev/null && node render.cjs vorschau "$@" 2>&1 | grep -v "^\s*at " | head -5
cd build && ls v_*.png | sort -t_ -k2 -n > $P/list && N=$(wc -l < $P/list) && C=$(( N > 7 ? 7 : N )) && ROWS=$(( (N + C - 1) / C ))
ffmpeg -v error -y $(for f in $(cat $P/list); do echo -n "-i $f "; done) -filter_complex "$(n=0; for f in $(cat $P/list); do echo -n "[$n]"; n=$((n+1)); done)xstack=inputs=$N:grid=${C}x${ROWS},scale=1680:-1" -frames:v 1 $P/$O.png && echo $P/$O.png
