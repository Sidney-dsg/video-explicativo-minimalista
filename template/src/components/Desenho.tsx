import React from 'react';
import {CORES, LAYOUT} from '../theme';

type TracoProps = {
  d: string;
  p: number; // 0→1, quanto do traço já foi desenhado
  cor?: string;
  largura?: number;
  tracejado?: string; // ex.: "8 7" para contorno pontilhado
  opacidade?: number;
};

// Linha desenhada progressivamente. Para traços tracejados, a revelação
// acontece por máscara, preservando o padrão do tracejado.
export const Traco: React.FC<TracoProps> = ({
  d,
  p,
  cor = CORES.cinza1,
  largura = LAYOUT.traco,
  tracejado,
  opacidade = 1,
}) => {
  const id = React.useId().replace(/:/g, '');
  if (p <= 0) return null;

  if (!tracejado) {
    return (
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={cor}
        strokeWidth={largura}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1 1"
        strokeDashoffset={1 - p}
        opacity={opacidade}
      />
    );
  }

  return (
    <g opacity={opacidade}>
      <mask id={id} maskUnits="userSpaceOnUse" x={-4000} y={-4000} width={8000} height={8000}>
        <path
          d={d}
          pathLength={1}
          fill="none"
          stroke="#fff"
          strokeWidth={largura + 6}
          strokeDasharray="1 1"
          strokeDashoffset={1 - p}
        />
      </mask>
      <path
        d={d}
        fill="none"
        stroke={cor}
        strokeWidth={largura}
        strokeDasharray={tracejado}
        mask={`url(#${id})`}
      />
    </g>
  );
};

// Ponta de seta discreta, como nos conectores da referência.
export const PontaSeta: React.FC<{x: number; y: number; cor?: string; opacidade?: number}> = ({
  x,
  y,
  cor = CORES.cinza1,
  opacidade = 1,
}) => <path d={`M${x - 7} ${y - 10} L${x + 7} ${y - 10} L${x} ${y} Z`} fill={cor} opacity={opacidade} />;

// Retângulo arredondado como caminho (permite desenho progressivo a partir do canto).
export const caminhoRetangulo = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
