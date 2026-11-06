#!/usr/bin/env bash
# Uso: bash scripts/preparar-narracao.sh "<arquivo da narração (mp3/wav)>"
# Acelera a narração para 'velocidade' de video.json (padrão 1.15 = 115%, sem mudar o tom),
# normaliza para −15 LUFS, salva em public/audio/narracao.wav, atualiza video.json
# (narracao + duração), confere a faixa de duração (1:00 a 1:40) e lista os trechos de fala.
set -eu
cd "$(dirname "$0")/.."
[ $# -ge 1 ] || { echo "informe o arquivo da narração"; exit 1; }
mkdir -p public/audio
VEL=$(node -e "console.log(require('./src/data/video.json').velocidade ?? 1.15)")
ffmpeg -v error -y -i "$1" -af "atempo=$VEL,loudnorm=I=-15:TP=-1.5:LRA=7,aresample=48000" -ar 48000 -ac 1 public/audio/narracao.wav
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracao.wav)
node -e "
const fs=require('fs');const p='src/data/video.json';const v=JSON.parse(fs.readFileSync(p,'utf8'));
const d=parseFloat('$DUR');
v.narracao='audio/narracao.wav';v.duracao=Math.ceil((d+(v.respiroFinal??5))*2)/2;
fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
console.log('velocidade: $VEL× · narração:',d.toFixed(2),'s · duração do vídeo:',v.duracao,'s');
const [min,max]=v.faixaDuracao??[60,100];
if(v.duracao<min||v.duracao>max)console.log('ATENÇÃO: fora da faixa de '+min+' a '+max+' s. Avise o usuário antes de seguir (não corte o roteiro por conta própria).');"
node scripts/mapear-falas.mjs
