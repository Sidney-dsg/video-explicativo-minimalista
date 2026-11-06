import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {entrada, f, progresso, saida} from '../anim';
import {CORES, TIPO, TipoTexto, VIDEO} from '../theme';

// Cena com tempo absoluto: só existe entre início e fim, e sai com um fade curto.
export const Cena: React.FC<{inicio: number; fim: number; children: React.ReactNode; saidaFrames?: number}> = ({
  inicio,
  fim,
  children,
  saidaFrames = 8,
}) => {
  const frame = useCurrentFrame();
  const a = f(inicio);
  const b = f(fim);
  if (frame < a || frame >= b) return null;
  const opacity = interpolate(frame, [b - saidaFrames, b], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

// Camada SVG do tamanho do quadro, para linhas, ícones e grades.
export const Camada: React.FC<{children: React.ReactNode; opacidade?: number}> = ({children, opacidade = 1}) => (
  <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute', inset: 0, opacity: opacidade}}>
    {children}
  </svg>
);

type TxtProps = {
  x: number;
  y: number;
  inicio: number; // segundos
  tipo: TipoTexto;
  cor?: string;
  largura?: number;
  alinhar?: 'left' | 'right' | 'center';
  opacidade?: number;
  dur?: number;
  distancia?: number;
  altura?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

export const Txt: React.FC<TxtProps> = ({
  x,
  y,
  inicio,
  tipo,
  cor = CORES.texto,
  largura,
  alinhar = 'left',
  opacidade = 1,
  dur = 12,
  distancia = 10,
  altura = 1.2,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const a = f(inicio);
  if (frame < a) return null;
  const e = entrada(frame, a, dur, distancia);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: largura,
        textAlign: alinhar,
        color: cor,
        lineHeight: altura,
        whiteSpace: largura ? 'normal' : 'nowrap',
        opacity: e.opacity * opacidade,
        transform: e.transform,
        ...TIPO[tipo],
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Linha horizontal desenhada da esquerda para a direita.
export const LinhaH: React.FC<{
  x: number;
  y: number;
  largura: number;
  inicio: number;
  dur?: number;
  cor?: string;
  espessura?: number;
  opacidade?: number;
  tracejada?: boolean;
}> = ({x, y, largura, inicio, dur = 14, cor = CORES.cinza3, espessura = 2, opacidade = 1, tracejada}) => {
  const frame = useCurrentFrame();
  const p = progresso(frame, f(inicio), f(inicio) + dur);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: largura * p, overflow: 'hidden', opacity: opacidade}}>
      <div
        style={{
          width: largura,
          height: 0,
          borderTop: `${espessura}px ${tracejada ? 'dashed' : 'solid'} ${cor}`,
        }}
      />
    </div>
  );
};

// Bloco de rótulo da referência: título, explicação monoespaçada e régua.
export const Rotulo: React.FC<{
  x: number;
  y: number;
  inicio: number;
  titulo: string;
  sub?: string;
  largura?: number;
  opacidade?: number;
  corTitulo?: string;
}> = ({x, y, inicio, titulo, sub, largura = 420, opacidade = 1, corTitulo = CORES.textoForte}) => (
  <>
    <Txt x={x} y={y} inicio={inicio} tipo="item" cor={corTitulo} opacidade={opacidade}>
      {titulo}
    </Txt>
    {sub && (
      <Txt x={x} y={y + 46} inicio={inicio + 0.15} tipo="rotulo" cor={CORES.cinza2} opacidade={opacidade} distancia={6}>
        {sub}
      </Txt>
    )}
    <LinhaH x={x} y={y + (sub ? 90 : 52)} largura={largura} inicio={inicio + 0.1} opacidade={opacidade} />
  </>
);

// Grade de pequenos quadrados que surgem em sequência.
export const Grade: React.FC<{
  x: number;
  y: number;
  n: number;
  colunas: number;
  inicio: number; // segundos
  fim: number; // segundos (último quadrado começa a surgir aqui)
  tam?: number;
  gap?: number;
  cor?: string;
  corNova?: string; // cor para a qual a grade muda em `trocaEm`
  trocaEm?: number;
  opacidade?: number;
  contorno?: boolean;
  deBaixo?: boolean; // preenche de baixo para cima
}> = ({x, y, n, colunas, inicio, fim, tam = 30, gap = 8, cor = CORES.quadrado, corNova, trocaEm, opacidade = 1, contorno, deBaixo}) => {
  const frame = useCurrentFrame();
  const a = f(inicio);
  const b = f(fim);
  return (
    <g opacity={opacidade}>
      {Array.from({length: n}).map((_, i) => {
        const col = i % colunas;
        const linhas = Math.ceil(n / colunas);
        const lin = deBaixo ? linhas - 1 - Math.floor(i / colunas) : Math.floor(i / colunas);
        const t = a + ((b - a) * i) / Math.max(1, n - 1);
        const p = progresso(frame, t, t + 5, saida);
        if (p <= 0) return null;
        let c = cor;
        if (corNova && trocaEm !== undefined) {
          const t2 = f(trocaEm) + (col + lin) * 0.8;
          c = interpolateColors(frame, [t2, t2 + 6], [cor, corNova]);
        }
        const px = x + col * (tam + gap);
        const py = y + lin * (tam + gap);
        const s = 0.6 + 0.4 * p;
        return (
          <rect
            key={i}
            x={px + (tam * (1 - s)) / 2}
            y={py + (tam * (1 - s)) / 2}
            width={tam * s}
            height={tam * s}
            rx={2}
            fill={contorno ? 'none' : c}
            stroke={contorno ? c : 'none'}
            strokeWidth={2}
            opacity={p}
          />
        );
      })}
    </g>
  );
};
