#!/bin/bash
# Ensambla la narración del documental BTS desde audio/bloques-elevenlabs/
# (13 bloques, voz Fernando Martínez). No fuerza duraciones: conserva el
# ritmo natural, normaliza volumen y deja las duraciones reales en
# audio/duraciones.tsv para fijar las escenas con Whisper.
set -e
cd "$(dirname "$0")/.."
mkdir -p tmp/voz audio public/audio
ORDEN="01-gancho 02-origenes 03-etapa-escolar 04-hyyh 05-wings 06-love-yourself-1 07-love-yourself-2 08-map-of-the-soul 09-dynamite 10-grammy-y-pausa 11-servicio-y-solistas 12-regreso-arirang 13-cierre"
LISTA=tmp/voz/lista.txt
> $LISTA
> audio/duraciones.tsv
TOTAL=0
for n in $ORDEN; do
  ffmpeg -nostdin -y -loglevel error -i audio/bloques-elevenlabs/$n.mp3 \
    -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -ac 2 tmp/voz/$n.wav
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 tmp/voz/$n.wav)
  echo -e "$n\t$DUR" >> audio/duraciones.tsv
  echo "file '$PWD/tmp/voz/$n.wav'" >> $LISTA
  TOTAL=$(python3 -c "print(round($TOTAL + $DUR, 3))")
  echo "$n -> ${DUR}s (acumulado ${TOTAL}s)"
done
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $LISTA -c:a libmp3lame -b:a 192k audio/narracion-sin-musica.mp3

# Música de fondo al 11 % en bucle con fundidos (misma pista del iceberg)
DUR_TOT=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/narracion-sin-musica.mp3)
ffmpeg -nostdin -y -loglevel error -i audio/narracion-sin-musica.mp3 -stream_loop -1 -i audio/musica-fondo.mp3 \
  -filter_complex "[1:a]volume=0.11,afade=t=in:d=2,afade=t=out:st=$(python3 -c "print(round($DUR_TOT-4,2))"):d=4[mus];[0:a][mus]amix=inputs=2:duration=first:dropout_transition=0" \
  -t $DUR_TOT -c:a libmp3lame -b:a 192k public/audio/narracion.mp3
echo "Narración final:"
ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracion.mp3
