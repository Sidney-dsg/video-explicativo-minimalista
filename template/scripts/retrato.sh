#!/usr/bin/env bash
# Retrato quadrado em preto e branco para o componente Retrato.
# Uso: npm run retrato -- "<foto>" <nome> <centroX> <topo> <lado>   (pixels da foto original)
set -euo pipefail
if [ $# -ne 5 ]; then
  echo 'uso: npm run retrato -- "<foto>" <nome> <centroX> <topo> <lado>' >&2
  exit 1
fi
foto=$1 nome=$2 cx=$3 topo=$4 lado=$5
if ! [[ $nome =~ ^[a-z0-9-]+$ ]]; then
  echo "nome só com letras minúsculas sem acento, números e hífen: $nome" >&2
  exit 1
fi
x=$((cx - lado / 2))
IFS=, read -r W H < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$foto" | tr -d '\r')
if ((x < 0 || topo < 0 || x + lado > W || topo + lado > H)); then
  echo "recorte fora da foto (${W}x${H}): x=$x topo=$topo lado=$lado" >&2
  exit 1
fi
mkdir -p public/img
ffmpeg -v error -y -i "$foto" -vf "crop=$lado:$lado:$x:$topo,scale=480:480:flags=lanczos,format=gray,normalize=smoothing=0:strength=0.8,format=gray,format=yuvj420p" -frames:v 1 -update 1 -q:v 2 "public/img/$nome.jpg"
echo "pronto: public/img/$nome.jpg  ->  registre em IMAGENS: $nome: 'img/$nome.jpg'"
