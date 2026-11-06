import React from 'react';
import {interpolate} from 'remotion';
import {CORES} from '../theme';
import {Traco} from './Desenho';

// Subdivide um progresso global em etapas sobrepostas.
const etapa = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

type IconeProps = {x: number; y: number; p: number; cor?: string};

// Casa simples em contorno. Grade base de 48 unidades.
export const IconeCasa: React.FC<IconeProps & {tamanho?: number}> = ({
  x,
  y,
  p,
  tamanho = 124,
  cor = CORES.texto,
}) => {
  const s = tamanho / 48;
  const pt = (px: number, py: number) => `${x + px * s} ${y + py * s}`;
  return (
    <g>
      <Traco cor={cor} p={etapa(p, 0, 0.45)} d={`M${pt(5, 22)} L${pt(24, 7)} L${pt(43, 22)}`} />
      <Traco cor={cor} p={etapa(p, 0.2, 0.8)} d={`M${pt(10, 19)} V${y + 41 * s} H${x + 38 * s} V${y + 19 * s}`} />
      <Traco cor={cor} p={etapa(p, 0.6, 1)} d={`M${pt(20, 41)} V${y + 30 * s} H${x + 28 * s} V${y + 41 * s}`} />
    </g>
  );
};

// Caixa de cereal em linhas finas, com leve perspectiva.
export const CaixaCereal: React.FC<
  IconeProps & {
    largura?: number;
    altura?: number;
    profundidade?: number;
    rotulo?: string;
    linhas?: string[]; // nome da embalagem, em sans
    pRotulo: number;
  }
> = ({x, y, p, largura = 220, altura = 360, profundidade = 44, rotulo, linhas, pRotulo, cor = CORES.texto}) => {
  const dx = profundidade;
  const dy = -profundidade * 0.78;
  const topo = y - dy; // topo da face frontal
  const base = topo + altura;
  const cx = x + largura / 2;
  const borda = y + 0; // aresta de trás do topo

  const frente = `M${x} ${topo} H${x + largura} V${base} H${x} Z`;
  const tampa = `M${x} ${topo} L${x + dx} ${borda} H${x + largura + dx} L${x + largura} ${topo}`;
  const lateral = `M${x + largura + dx} ${borda} V${base + dy} L${x + largura} ${base}`;
  const aba = `M${x + 14} ${topo + 18} H${x + largura - 14}`;

  const aroY = topo + altura * 0.72;
  const rx = largura * 0.32;
  const tigela = `M${cx - rx} ${aroY} H${cx + rx} A${rx} ${rx * 0.72} 0 0 1 ${cx - rx} ${aroY}`;
  const regua = `M${x + 44} ${topo + 112} H${x + largura - 44}`;

  const graos = [
    [-46, -10],
    [-23, -14],
    [0, -10],
    [23, -15],
    [46, -10],
    [-12, -29],
    [12, -30],
  ];
  const pGraos = etapa(p, 0.75, 1);

  return (
    <g>
      <Traco cor={cor} p={etapa(p, 0, 0.4)} d={frente} />
      <Traco cor={cor} p={etapa(p, 0.25, 0.55)} d={tampa} />
      <Traco cor={cor} p={etapa(p, 0.4, 0.65)} d={lateral} />
      <Traco cor={CORES.cinza3} p={etapa(p, 0.5, 0.7)} d={aba} largura={2} />
      <Traco cor={CORES.cinza2} p={etapa(p, 0.55, 0.8)} d={regua} largura={2} />
      <Traco cor={cor} p={etapa(p, 0.6, 0.9)} d={tigela} />
      {graos.map(([gx, gy], i) => {
        const g = etapa(pGraos, i * 0.08, i * 0.08 + 0.45);
        return (
          <circle
            key={i}
            cx={cx + gx}
            cy={aroY + gy}
            r={7 * g}
            fill="none"
            stroke={CORES.cinza1}
            strokeWidth={2}
            opacity={g}
          />
        );
      })}
      {rotulo && (
        <text
          x={cx}
          y={topo + 84}
          textAnchor="middle"
          fill={CORES.texto}
          opacity={pRotulo}
          style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 28, letterSpacing: '0.22em', fontWeight: 500}}
        >
          {rotulo}
        </text>
      )}
      {linhas?.map((l, i) => (
        <text
          key={l}
          x={cx}
          y={topo + 70 + i * 36}
          textAnchor="middle"
          fill={CORES.textoForte}
          opacity={pRotulo}
          style={{fontFamily: '"Inter", sans-serif', fontSize: 31, fontWeight: 600, letterSpacing: '-0.01em'}}
        >
          {l}
        </text>
      ))}
    </g>
  );
};

// Ícones de contorno simples, desenhados numa grade de 48 unidades.
const circulo = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy}`;

export const ICONES = {
  pessoa: [circulo(24, 15, 8), 'M8 44 C8 30 40 30 40 44'],
  casa: ['M5 22 L24 7 L43 22', 'M10 19 V41 H38 V19', 'M20 41 V30 H28 V41'],
  predio: [
    'M10 44 V8 H38 V44',
    'M16 15 h5 M27 15 h5 M16 23 h5 M27 23 h5 M16 31 h5 M27 31 h5',
    'M21 44 V37 H27 V44',
  ],
  hotel: ['M6 44 V12 H42 V44', 'M6 12 L24 4 L42 12', 'M13 20 h6 M29 20 h6 M13 28 h6 M29 28 h6', 'M20 44 V35 H28 V44'],
  conta: ['M12 5 H36 V43 L32 40 L28 43 L24 40 L20 43 L16 40 L12 43 Z', 'M17 14 H31 M17 21 H31 M17 28 H26'],
  cartao: ['M5 12 H43 V36 H5 Z', 'M5 19 H43', 'M10 29 H20'],
  navegador: ['M4 8 H44 V40 H4 Z', 'M4 15 H44', 'M8 11.5 h1 M12 11.5 h1 M16 11.5 h1'],
  lampada: ['M17 30 C10 25 12 8 24 8 C36 8 38 25 31 30 V34 H17 Z', 'M18 39 H30 M20 43 H28'],
  check: [circulo(24, 24, 18), 'M15 24 L21.5 30.5 L33 18'],
  cadeado: ['M11 22 H37 V43 H11 Z', 'M16 22 V15 C16 5 32 5 32 15 V22', 'M24 30 V35'],
  caixa: ['M8 16 H40 V42 H8 Z', 'M8 16 L14 8 H34 L40 16', 'M24 8 V16'],
  urna: ['M8 22 H40 V44 H8 Z', 'M19 22 V7 H29 V22', 'M15 22 H33', 'M16 33 H32'],
  grafico: ['M6 6 V42 H44', 'M12 36 V28 M20 36 V22 M28 36 V25 M36 36 V14'],
} as const;

export type NomeIcone = keyof typeof ICONES;

export const Icone: React.FC<IconeProps & {nome: NomeIcone; tamanho?: number; largura?: number; opacidade?: number}> = ({
  nome,
  x,
  y,
  p,
  tamanho = 80,
  cor = CORES.texto,
  largura = 2.5,
  opacidade = 1,
}) => {
  const s = tamanho / 48;
  const caminhos = ICONES[nome];
  const n = caminhos.length;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacidade}>
      {caminhos.map((d, i) => {
        const a = (i / n) * 0.6;
        return <Traco key={i} d={d} p={etapa(p, a, a + 0.4)} cor={cor} largura={largura / s} />;
      })}
    </g>
  );
};
