// Exporta as legendas (src/data/legendas.json) em SRT, em ../Render/<nome>.srt.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const {legendas} = JSON.parse(fs.readFileSync(path.join(raiz, 'src/data/legendas.json'), 'utf8'));
const {nome} = JSON.parse(fs.readFileSync(path.join(raiz, 'src/data/video.json'), 'utf8'));

const tempo = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

const srt = legendas.map((l, i) => `${i + 1}\n${tempo(l.inicio)} --> ${tempo(l.fim)}\n${l.linhas.join('\n')}\n`).join('\n');
const pasta = path.join(raiz, '../Render');
fs.mkdirSync(pasta, {recursive: true});
const saida = process.argv[2] ?? path.join(pasta, `${nome}.srt`);
fs.writeFileSync(saida, '﻿' + srt, 'utf8');
console.log('ok', saida, legendas.length, 'legendas');
