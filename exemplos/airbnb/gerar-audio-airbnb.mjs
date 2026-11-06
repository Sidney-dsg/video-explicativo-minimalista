// Gera a trilha instrumental discreta do vídeo completo (sem efeitos sonoros).
// Acordes acompanham as cenas; a virada da venda dos cereais ganha uma pulsação grave.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const SR = 48000;
const DURACAO = 97.5;
const N = Math.round(SR * DURACAO);
const L = new Float32Array(N);
const R = new Float32Array(N);

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// [início (s), notas MIDI] — Ré menor, com respiro nas viradas.
const ACORDES = [
  [0, [38, 50, 53, 57, 60, 64]], // Dm9
  [9.0, [34, 46, 53, 57, 62, 65]], // Bbmaj7 · a venda
  [15.0, [41, 53, 57, 60, 64, 67]], // Fmaj7
  [22.0, [43, 50, 55, 58, 62, 65]], // Gm7 · antes disso
  [27.5, [38, 50, 53, 57, 60, 65]], // Dm
  [32.0, [36, 48, 52, 55, 60, 64]], // C · eleições
  [40.5, [34, 46, 50, 53, 57, 62]], // Bb
  [48.3, [41, 48, 53, 57, 60, 64]], // F
  [56.2, [34, 46, 53, 57, 62, 65]], // Bbmaj7 · persistência
  [62.3, [43, 50, 55, 58, 62, 67]], // Gm
  [67.6, [41, 53, 57, 60, 64, 69]], // F · crescimento
  [75.0, [36, 48, 52, 55, 60, 67]], // C
  [80.6, [34, 46, 50, 53, 57, 62]], // Bb · pagamento
  [87.3, [36, 48, 52, 55, 60, 64]], // C · checkout
  [92.9, [38, 50, 53, 57, 62, 64]], // Dm(add9) · final
];

// Trechos com arpejo suave (movimento musical, sem efeitos).
const ARPEJOS = [
  [9.0, 22.0, 0.6],
  [67.6, 80.6, 0.5],
  [87.3, 93.0, 0.45],
];
const PULSO = [9.0, 17.6]; // virada da venda dos cereais

const XF = 1.4; // transição entre acordes

function acordeEm(t) {
  let i = 0;
  while (i + 1 < ACORDES.length && ACORDES[i + 1][0] <= t) i++;
  return i;
}

// Pad: senoides levemente desafinadas, com transição entre acordes.
const fases = new Map();
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const geral = Math.min(1, t / 2.0) * Math.min(1, (DURACAO - t) / 2.5);
  const k = acordeEm(t);
  const desde = t - ACORDES[k][0];
  const mistura = k > 0 ? Math.min(1, desde / XF) : 1;
  let s = 0;
  const somar = (notas, peso) => {
    notas.forEach((m, j) => {
      const fr = hz(m) * (1 + 0.0015 * Math.sin(2 * Math.PI * (0.11 + j * 0.03) * t));
      const chave = `${m}`;
      const fase = (fases.get(chave) ?? 0) + (2 * Math.PI * fr) / SR;
      fases.set(chave, fase);
      s += Math.sin(fase) * (j === 0 ? 0.5 : 0.22) * peso;
    });
  };
  // Cada nota mantém sua própria fase, evitando cliques na troca.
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
    const v = s * env * amp;
    L[i0 + j] += v * (1 - pan * 0.5);
    R[i0 + j] += v * (1 + pan * 0.5);
  }
}

// Arpejos em colcheias a 96 bpm.
const colcheia = 60 / 96 / 2;
for (const [a, b, intensidade] of ARPEJOS) {
  let passo = 0;
  for (let t = a; t < b; t += colcheia, passo++) {
    const notas = ACORDES[acordeEm(t)][1].slice(2);
    const m = notas[[0, 2, 1, 3, 2, 1][passo % 6] % notas.length] + 12;
    const borda = Math.min(1, (t - a) / 1.5, (b - t) / 1.5);
    nota(t, hz(m), 0.32, 0.018 * intensidade * Math.max(0, borda), passo % 2 ? 0.4 : -0.4);
  }
}

// Pulsação grave na virada (semínimas).
for (let t = PULSO[0]; t < PULSO[1]; t += 60 / 96) {
  const borda = Math.min(1, (t - PULSO[0]) / 2, (PULSO[1] - t) / 1.5);
  nota(t, hz(ACORDES[acordeEm(t)][1][0]), 0.22, 0.09 * Math.max(0, borda));
}

// Filtro passa-baixa suave para manter a trilha atrás da voz.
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
const saida = path.join(raiz, 'public/audio/trilha.wav');
fs.writeFileSync(saida, buf);
console.log('ok', saida);
