// Lista os trechos de fala da narração (entre pausas), para sincronizar legendas e animações.
// Uso: node scripts/mapear-falas.mjs [roteiro.txt]
//   roteiro.txt (opcional): uma frase por linha. Se o número de trechos bater, mostra lado a lado.
// Saída: src/data/falas.json com {inicio, fim, pausasInternas} de cada trecho.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const audio = path.join(raiz, 'public/audio/narracao.wav');
if (!fs.existsSync(audio)) {
  console.error('public/audio/narracao.wav não existe. Rode antes: npm run narracao -- "<arquivo>"');
  process.exit(1);
}

const duracao = parseFloat(
  spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio], {encoding: 'utf8'}).stdout,
);

// O silencedetect escreve o relatório no stderr.
const lerPausas = (ruido, minimo) => {
  const {stderr} = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-nostats', '-i', audio, '-af', `silencedetect=noise=${ruido}:d=${minimo}`, '-f', 'null', '-'],
    {encoding: 'utf8'},
  );
  const pausas = [];
  const re = /silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g;
  let m;
  while ((m = re.exec(stderr))) pausas.push([parseFloat(m[1]), parseFloat(m[2])]);
  return pausas;
};

// Pausas longas separam frases; pausas curtas marcam vírgulas e ajudam a achar palavras-chave.
const longas = lerPausas('-38dB', 0.18);
const curtas = lerPausas('-32dB', 0.06);

const trechos = [];
let inicio = 0;
for (const [a, b] of longas) {
  if (a - inicio > 0.15) trechos.push({inicio: +inicio.toFixed(2), fim: +a.toFixed(2)});
  inicio = b;
}
if (duracao - inicio > 0.15) trechos.push({inicio: +inicio.toFixed(2), fim: +duracao.toFixed(2)});
for (const t of trechos) {
  t.pausasInternas = curtas
    .filter(([a, b]) => a > t.inicio + 0.05 && b < t.fim - 0.05)
    .map(([a, b]) => +((a + b) / 2).toFixed(2));
}

const roteiroArq = process.argv[2];
const frases = roteiroArq
  ? fs
      .readFileSync(roteiroArq, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
  : [];

console.log(`narração: ${duracao.toFixed(2)} s · ${trechos.length} trechos de fala`);
trechos.forEach((t, i) => {
  const frase = frases.length === trechos.length ? `  ${frases[i]}` : '';
  const internas = t.pausasInternas.length ? `  [pausas: ${t.pausasInternas.join(', ')}]` : '';
  console.log(
    `${String(i + 1).padStart(2)}  ${t.inicio.toFixed(2)} – ${t.fim.toFixed(2)}  (${(t.fim - t.inicio).toFixed(2)} s)${frase}${internas}`,
  );
});
if (frases.length && frases.length !== trechos.length) {
  console.log(
    `\natenção: ${frases.length} frases no roteiro × ${trechos.length} trechos. Vírgulas longas viram trechos extras: associe pela duração de cada trecho.`,
  );
}
fs.writeFileSync(path.join(raiz, 'src/data/falas.json'), JSON.stringify({duracao, trechos}, null, 2) + '\n');
