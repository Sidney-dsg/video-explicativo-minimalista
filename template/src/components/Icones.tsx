import React from 'react';
import {interpolate} from 'remotion';
import {CORES} from '../theme';
import {Traco} from './Desenho';

// Subdivide um progresso global em etapas sobrepostas.
const etapa = (p: number, a: number, b: number) =>
  interpolate(p, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

type IconeProps = {x: number; y: number; p: number; cor?: string};

// Ícones de contorno simples, desenhados numa grade de 48 unidades.
// Para um ícone novo: liste os caminhos SVG (0–48) em ICONES; cada caminho é desenhado em sequência.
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
