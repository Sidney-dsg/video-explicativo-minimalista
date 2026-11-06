// Gera a trilha instrumental discreta (sem efeitos sonoros) para qualquer duração.
// Lê src/data/video.json (duração) e src/data/trilha.json (acordes, arpejos, pulso).
// Saída: public/audio/trilha.wav, e marca "trilha" em video.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const arqVideo = path.join(raiz, 'src/data/video.json');
const video = JSON.parse(fs.readFileSync(arqVideo, 'utf8'));
const cfg = JSON.parse(fs.readFileSync(path.join(raiz, 'src/data/trilha.json'), 'utf8'));

const SR = 48000;
const DURACAO = video.duracao;
const N = Math.round(SR * DURACAO);
const L = new Float32Array(N);
const R = new Float32Array(N);
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Progressão padrão em Ré menor (Dm9 → Bbmaj7 → Fmaj7 → C), repetida pela duração.
const PADRAO = [
  [38, 50, 53, 57, 60, 64],
  [34, 46, 53, 57, 62, 65],
  [41, 53, 57, 60, 64, 67],
  [36, 48, 52, 55, 60, 64],
];
const ACORDES = cfg.acordes?.length
  ? cfg.acordes
  : Array.from({length: Math.ceil(DURACAO / cfg.trocaPadrao)}).map((_, i) => [i * cfg.trocaPadrao, PADRAO[i % PADRAO.length]]);
const XF = 1.4;

const acordeEm = (t) => {
  let i = 0;
  while (i + 1 < ACORDES.length && ACORDES[i + 1][0] <= t) i++;
  return i;
};

// Pad: senoides levemente desafinadas, cada nota com fase própria para não estalar na troca.
const fases = new Map();
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const geral = Math.min(1, t / 2.0) * Math.min(1, (DURACAO - t) / 2.5);
  const k = acordeEm(t);
  const mistura = k > 0 ? Math.min(1, (t - ACORDES[k][0]) / XF) : 1;
  let s = 0;
  const somar = (notas, peso) => {
    notas.forEach((m, j) => {
      const fr = hz(m) * (1 + 0.0015 * Math.sin(2 * Math.PI * (0.11 + j * 0.03) * t));
      const fase = (fases.get(m) ?? 0) + (2 * Math.PI * fr) / SR;
      fases.set(m, fase);
      s += Math.sin(fase) * (j === 0 ? 0.5 : 0.22) * peso;
    });
  };
  somar(ACORDES[k][1], mistura);
  if (k > 0 && mistura < 1) somar(ACORDES[k - 1][1], 1 - mistura);
  const v = s * 0.05 * geral;
  L[i] += v;
  R[i] += v * 0.97;
}

function nota(t0, freq, decai, amp, pan = 0) {
  const i0 = Math.round(t0 * SR);
  const len = Math.round(decai * 5 * SR);
  for (let j = 0; j < len && i0 + j < N; j++) {
    const t = j / SR;
    const env = Math.min(1, t / 0.012) * Math.exp(-t / decai);
    const s = Math.sin(2 * Math.PI * freq * t) + 0.18 * Math.sin(2 * Math.PI * freq * 2 * t);
    L[i0 + j] += s * env * amp * (1 - pan * 0.5);
    R[i0 + j] += s * env * amp * (1 + pan * 0.5);
  }
}

// Arpejos suaves em colcheias a 96 bpm, nos trechos pedidos.
const colcheia = 60 / 96 / 2;
for (const [a, b, intensidade = 0.5] of cfg.arpejos ?? []) {
  let passo = 0;
  for (let t = a; t < b; t += colcheia, passo++) {
    const notas = ACORDES[acordeEm(t)][1].slice(2);
    const m = notas[[0, 2, 1, 3, 2, 1][passo % 6] % notas.length] + 12;
    const borda = Math.min(1, (t - a) / 1.5, (b - t) / 1.5);
    nota(t, hz(m), 0.32, 0.018 * intensidade * Math.max(0, borda), passo % 2 ? 0.4 : -0.4);
  }
}

// Pulsação grave (semínimas) para uma virada da história.
if (cfg.pulso) {
  const [a, b] = cfg.pulso;
  for (let t = a; t < b; t += 60 / 96) {
    const borda = Math.min(1, (t - a) / 2, (b - t) / 1.5);
    nota(t, hz(ACORDES[acordeEm(t)][1][0]), 0.22, 0.09 * Math.max(0, borda));
  }
}

// Passa-baixa suave para manter a trilha atrás da voz.
let lpL = 0;
let lpR = 0;
for (let i = 0; i < N; i++) {
  lpL += 0.18 * (L[i] - lpL);
  lpR += 0.18 * (R[i] - lpR);
  L[i] = lpL;
  R[i] = lpR;
}

const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write('WAVEfmt ', 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.tanh(L[i] * 1.5) * 32000), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.tanh(R[i] * 1.5) * 32000), 46 + i * 4);
}
fs.mkdirSync(path.join(raiz, 'public/audio'), {recursive: true});
fs.writeFileSync(path.join(raiz, 'public/audio/trilha.wav'), buf);
video.trilha = 'audio/trilha.wav';
fs.writeFileSync(arqVideo, JSON.stringify(video, null, 2) + '\n');
console.log(`trilha: ${DURACAO} s · ${ACORDES.length} acordes`);
