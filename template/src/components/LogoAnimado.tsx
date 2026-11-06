import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {f, progresso, saida} from '../anim';
import {Traco} from './Desenho';

// Logo oficial (importado com `npm run logo`) animado peça por peça:
// 1. a primeira peça do símbolo é desenhada em contorno e se preenche com um leve "pulo";
// 2. as demais peças do símbolo surgem dentro dela;
// 3. as peças de texto sobem uma a uma, da esquerda para a direita.
export type ConfigLogo = {
  largura: number; // viewBox do SVG
  altura: number;
  pecas: {d: string; cor: string}[];
  simbolo: number[]; // índices das peças do ícone
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Primeira coordenada x do caminho, para ordenar as letras da esquerda para a direita.
const xInicial = (d: string) => parseFloat(d.match(/^[Mm]\s*(-?[\d.]+)/)?.[1] ?? '0');

// Duração da animação de entrada, em frames.
export const duracaoLogo = (logo: ConfigLogo) => {
  const nTexto = logo.pecas.length - logo.simbolo.length;
  return (logo.simbolo.length ? 22 : 4) + nTexto * 3 + 14;
};

export const LogoAnimado: React.FC<{
  logo: ConfigLogo;
  x: number;
  y: number;
  largura: number;
  inicio: number; // segundos
}> = ({logo, x, y, largura, inicio}) => {
  const frame = useCurrentFrame();
  const a = f(inicio);
  if (frame < a) return null;
  const escala = largura / logo.largura;

  const simbolo = logo.simbolo.map((i) => logo.pecas[i]);
  const texto = logo.pecas
    .filter((_, i) => !logo.simbolo.includes(i))
    .sort((p, q) => xInicial(p.d) - xInicial(q.d));

  const pContorno = progresso(frame, a, a + 14);
  const pPreenche = progresso(frame, a + 10, a + 20, saida);
  const pulo = interpolate(frame, [a + 10, a + 18, a + 26], [0.92, 1.035, 1], clamp);
  const inicioTexto = a + (simbolo.length ? 22 : 4);
  const subida = logo.altura * 0.3;

  return (
    <svg
      width={largura}
      height={largura * (logo.altura / logo.largura)}
      viewBox={`0 0 ${logo.largura} ${logo.altura}`}
      style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}
    >
      {simbolo.length > 0 && (
        <g style={{transform: `scale(${pulo})`, transformBox: 'fill-box', transformOrigin: 'center'}}>
          <Traco d={simbolo[0].d} p={pContorno} cor={simbolo[0].cor} largura={2.5 / escala} />
          <path d={simbolo[0].d} fill={simbolo[0].cor} opacity={pPreenche} />
          {simbolo.slice(1).map((p, i) => {
            const pp = progresso(frame, a + 18 + i * 4, a + 30 + i * 4, saida);
            return <path key={i} d={p.d} fill={p.cor} opacity={pp} transform={`translate(0 ${(1 - pp) * logo.altura * 0.08})`} />;
          })}
        </g>
      )}
      {texto.map((p, i) => {
        const pp = progresso(frame, inicioTexto + i * 3, inicioTexto + 14 + i * 3, saida);
        return <path key={i} d={p.d} fill={p.cor} opacity={pp} transform={`translate(0 ${(1 - pp) * subida})`} />;
      })}
    </svg>
  );
};
