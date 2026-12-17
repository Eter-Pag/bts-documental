#!/bin/bash
set -e
mkdir -p tmp/voz11
declare -A OBJ=( [01-intro]=20 [02-nivel1]=35 [03-nivel2]=33 [04-nivel3]=38 [05-nivel4]=42 [06-nivel5]=39 [07-nivel6]=44 [08-nivel7]=49 [09-nivel8]=45 [10-nivel9]=47 )
ORDEN="01-intro 02-nivel1 03-nivel2 04-nivel3 05-nivel4 06-nivel5 07-nivel6 08-nivel7 09-nivel8 10-nivel9"
LISTA=tmp/voz11/lista.txt
> $LISTA
for n in $ORDEN; do
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/bloques-elevenlabs/$n.mp3)
  TEMPO=$(python3 -c "print(round($DUR/${OBJ[$n]},4))")
  ffmpeg -nostdin -y -loglevel error -i audio/bloques-elevenlabs/$n.mp3 -af "atempo=$TEMPO,loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:${OBJ[$n]}" -ar 48000 -ac 2 tmp/voz11/$n.wav
  echo "file '$PWD/tmp/voz11/$n.wav'" >> $LISTA
  echo "$n tempo $TEMPO -> ${OBJ[$n]}s"
done
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $LISTA -t 392 -c:a libmp3lame -b:a 192k public/audio/narracion.mp3
ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracion.mp3
