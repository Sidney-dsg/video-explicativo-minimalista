// Uso: node scripts/importar-logo.mjs "<logo.svg>"
// Lê o logo oficial (SVG) e grava src/data/logo.ts com cada peça (path/rect/circle/ellipse/polygon)
// separada, para o LogoAnimado animar peça por peça. Depois de gerar, marque em `simbolo`
// os índices das peças do ícone/símbolo (ex.: o quadrado e as letras dentro dele); o resto
// entra como texto, letra a letra, da esquerda para a direita.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const arq = process.argv[2];
if (!arq) {
  console.error('informe o arquivo SVG do logo');
  process.exit(1);
}
const svg = fs.readFileSync(arq, 'utf8');
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const attr = (tag, nome) => {
  const m = tag.match(new RegExp(`\\s${nome}="([^"]*)"`));
  return m ? m[1] : undefined;
};
const num = (v, padrao = 0) => (v === undefined ? padrao : parseFloat(v));

const svgTag = svg.match(/<svg[^>]*>/)?.[0] ?? '';
const vb = attr(svgTag, 'viewBox')?.split(/[\s,]+/).map(Number);
const largura = vb ? vb[2] : num(attr(svgTag, 'width'));
const altura = vb ? vb[3] : num(attr(svgTag, 'height'));

const retangulo = (x, y, w, h, r) => {
  r = Math.min(r, w / 2, h / 2);
  if (!r) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
  return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
};
const elipse = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;

const pecas = [];
const avisos = [];
for (const tag of svg.match(/<(path|rect|circle|ellipse|polygon)\b[^>]*>/g) ?? []) {
  const tipo = tag.match(/^<(\w+)/)[1];
  const cor = attr(tag, 'fill') ?? '#FFFFFF';
  if (cor === 'none') {
    avisos.push(`peça ${pecas.length} (${tipo}) sem preenchimento (só contorno): ignorada`);
    continue;
  }
  if (cor.startsWith('url(')) avisos.push(`peça ${pecas.length} usa gradiente: troque a cor à mão em logo.ts`);
  if (attr(tag, 'transform')) avisos.push(`peça ${pecas.length} tem transform: confira a posição`);
  let d;
  if (tipo === 'path') d = attr(tag, 'd');
  else if (tipo === 'rect')
    d = retangulo(num(attr(tag, 'x')), num(attr(tag, 'y')), num(attr(tag, 'width')), num(attr(tag, 'height')), num(attr(tag, 'rx') ?? attr(tag, 'ry')));
  else if (tipo === 'circle') d = elipse(num(attr(tag, 'cx')), num(attr(tag, 'cy')), num(attr(tag, 'r')), num(attr(tag, 'r')));
  else if (tipo === 'ellipse') d = elipse(num(attr(tag, 'cx')), num(attr(tag, 'cy')), num(attr(tag, 'rx')), num(attr(tag, 'ry')));
  else d = `M${attr(tag, 'points').trim().replace(/\s+/g, ' L')}Z`;
  pecas.push({d, cor, tipo});
}
if (/<(text|image|use)\b/.test(svg)) avisos.push('o SVG tem <text>, <image> ou <use>: converta para curvas antes de importar');

const linhas = pecas.map((p, i) => `    {d: '${p.d}', cor: '${p.cor}'}, // ${i} · ${p.tipo}`).join('\n');
const saida = `// Logo oficial importado de "${path.basename(arq)}" por \`npm run logo\`.
// \`simbolo\`: índices das peças do ícone (a primeira é desenhada em contorno e preenchida;
// as demais surgem dentro dela). As outras peças entram como texto, letra a letra.
import type {ConfigLogo} from '../components/LogoAnimado';

export const LOGO: ConfigLogo | null = {
  largura: ${largura},
  altura: ${altura},
  pecas: [
${linhas}
  ],
  simbolo: [],
};
`;
fs.writeFileSync(path.join(raiz, 'src/data/logo.ts'), saida);
console.log(`logo: ${pecas.length} peças · ${largura} × ${altura} → src/data/logo.ts`);
pecas.forEach((p, i) => console.log(`  ${i}  ${p.tipo}  ${p.cor}  ${p.d.slice(0, 48)}…`));
avisos.forEach((a) => console.log('aviso:', a));
console.log('Marque em `simbolo` os índices das peças do ícone.');
