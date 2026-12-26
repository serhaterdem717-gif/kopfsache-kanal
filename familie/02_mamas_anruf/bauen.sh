#!/bin/bash
# Baut das fertige Video: PY=<python mit numpy> ./bauen.sh
cd "$(dirname "$0")"; mkdir -p build; [ "$1" = ton ] || node render.cjs & ${PY:-python3} ton.py; wait
ffmpeg -v error -y -i build/stumm.mp4 -i build/ton.wav -af "volume=${G:-1.4}dB,alimiter=limit=0.84:level=false:attack=3:release=120" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart MAMAS_ANRUF.mp4
