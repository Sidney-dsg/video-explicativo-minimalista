import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {f, progresso, saida} from '../anim';
import {CORES} from '../theme';
import {Traco} from './Desenho';

export const IMAGENS = {
  logoAirbnb: 'img/logo-airbnb.png',
  logoMyGateway: 'img/logo-mygateway.png',
  dolar: 'img/dolar.png',
  brian: 'img/brian-chesky.png',
  joe: 'img/joe-gebbia.png',
  obamaOs: 'img/obama-os.png',
  capnMccains: 'img/capn-mccains.png',
};

// Imagem que entra com fade, leve subida e, se pedido, revelação da esquerda para a direita.
export const Imagem: React.FC<{
  src: string;
  x: number;
  y: number;
  largura: number;
  altura: number;
  inicio: number; // segundos
  dur?: number; // frames
  revelar?: boolean;
  opacidade?: number;
  distancia?: number;
}> = ({src, x, y, largura, altura, inicio, dur = 16, revelar, opacidade = 1, distancia = 12}) => {
  const frame = useCurrentFrame();
  const p = progresso(frame, f(inicio), f(inicio) + dur, saida);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: largura,
        height: altura,
        opacity: (revelar ? Math.min(1, p * 3) : p) * opacidade,
        transform: `translateY(${(1 - p) * distancia}px)`,
        clipPath: revelar ? `inset(0 ${(1 - p) * 100}% 0 0)` : undefined,
      }}
    >
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
    </div>
  );
};

// Retrato circular com anel desenhado em volta.
export const Retrato: React.FC<{src: string; x: number; y: number; tam: number; inicio: number; opacidade?: number}> = ({
  src,
  x,
  y,
  tam,
  inicio,
  opacidade = 1,
}) => {
  const frame = useCurrentFrame();
  const pAnel = progresso(frame, f(inicio), f(inicio) + 16);
  const pFoto = progresso(frame, f(inicio) + 6, f(inicio) + 20);
  const r = tam / 2;
  const folga = 6;
  return (
    <div style={{position: 'absolute', left: x - folga, top: y - folga, width: tam + folga * 2, height: tam + folga * 2, opacity: opacidade}}>
      <div
        style={{
          position: 'absolute',
          left: folga + 4,
          top: folga + 4,
          width: tam - 8,
          height: tam - 8,
          borderRadius: '50%',
          overflow: 'hidden',
          opacity: pFoto,
          transform: `scale(${0.94 + 0.06 * pFoto})`,
        }}
      >
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <svg width={tam + folga * 2} height={tam + folga * 2} style={{position: 'absolute', inset: 0}}>
        <Traco
          d={`M${folga + r} ${folga} A${r} ${r} 0 1 1 ${folga + r - 0.01} ${folga}`}
          p={pAnel}
          cor={CORES.cinza1}
          largura={2}
        />
      </svg>
    </div>
  );
};
