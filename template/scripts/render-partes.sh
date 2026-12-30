#!/usr/bin/env bash
# Renderiza o vídeo em partes de 600 frames (cada uma numa sessão nova do navegador),
# junta sem recompressão e põe a narração com o ffmpeg (trilha só se video.json tiver "trilha").
# Renderizar tudo de uma vez trava o carregamento de fontes depois de ~2500 frames.
# Partes já existentes em ../Render/partes são reaproveitadas: apague só as afetadas.
set -u
cd "$(dirname "$0")/.."
OUT=../Render
PARTES=$OUT/partes
mkdir -p "$PARTES"
read -r NOME FPS DUR NARR TRILHA VOL < <(node -e "
const v=require('./src/data/video.json');
console.log(v.nome, v.fps, v.duracao, v.narracao||'-', v.trilha||'-', v.volumeTrilha??0.5);")
TOTAL=$(node -e "console.log(Math.round($DUR*$FPS))")
TAM=600

npm run srt --silent > /dev/null
npx remotion bundle src/index.ts --out-dir=build > /dev/null || exit 1

: > "$PARTES/lista.txt"
i=0
for ((a=0; a<TOTAL; a+=TAM)); do
  b=$((a+TAM-1)); ((b>=TOTAL)) && b=$((TOTAL-1))
  arq="parte_$(printf %02d $i).mp4"
  for tentativa in 1 2 3; do
    [ -s "$PARTES/$arq" ] && break
    echo "parte $i ($a-$b) tentativa $tentativa"
    npx remotion render build Video "$PARTES/$arq" --frames=$a-$b --muted \
      --codec=h264 --crf=16 --concurrency=3 --timeout=60000 > "$PARTES/log_$i.txt" 2>&1 || rm -f "$PARTES/$arq"
  done
  [ -s "$PARTES/$arq" ] || { echo "falhou parte $i (veja $PARTES/log_$i.txt)"; exit 1; }
  echo "file '$arq'" >> "$PARTES/lista.txt"
  i=$((i+1))
done
rm -f "$PARTES"/log_*.txt

ffmpeg -v error -y -f concat -safe 0 -i "$PARTES/lista.txt" -c copy "$PARTES/video_mudo.mp4"
FINAL="$OUT/$NOME.mp4"
if [ "$NARR" != "-" ] && [ "$TRILHA" != "-" ]; then
  ffmpeg -v error -y -i "$PARTES/video_mudo.mp4" -i "public/$NARR" -i "public/$TRILHA" \
    -filter_complex "[2:a]volume=$VOL[m];[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0[v];[v][m]amix=inputs=2:duration=longest:normalize=0[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$FINAL"
elif [ "$NARR" != "-" ]; then
  # Padrão: só a narração, sem fundo musical. O silêncio final acompanha o fechamento com o logo.
  ffmpeg -v error -y -i "$PARTES/video_mudo.mp4" -i "public/$NARR" \
    -filter_complex "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=-0.5dB,alimiter=limit=0.8:level=false,apad=whole_dur=$DUR[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$FINAL"
else
  cp "$PARTES/video_mudo.mp4" "$FINAL"
fi
ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,nb_read_frames:format=duration -of compact "$FINAL"
echo "pronto: $FINAL (esperado: $TOTAL frames)"
