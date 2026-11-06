import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {f} from '../anim';
import {CORES} from '../theme';
import {Traco} from './Desenho';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Grupo de elementos de uma etapa da cena: pode recuar (perder destaque) e sair antes do fim da cena.
export const Fase: React.FC<{
  recua?: number; // segundos
  para?: number; // opacidade depois de recuar
  sai?: number; // segundos
  y?: number; // deslocamento vertical (px)
  children: React.ReactNode;
}> = ({recua, para = 0.35, sai, y = 0, children}) => {
  const frame = useCurrentFrame();
  let o = 1;
  if (recua !== undefined) o *= interpolate(frame, [f(recua), f(recua) + 12], [1, para], clamp);
  if (sai !== undefined) {
    if (frame >= f(sai) + 10) return null;
    o *= interpolate(frame, [f(sai), f(sai) + 10], [1, 0], clamp);
  }
  return <AbsoluteFill style={{opacity: o, transform: y ? `translateY(${y}px)` : undefined}}>{children}</AbsoluteFill>;
};

// "×" desenhado em dois traços.
export const Xis: React.FC<{x: number; y: number; tam?: number; p: number; cor?: string; largura?: number}> = ({
  x,
  y,
  tam = 28,
  p,
  cor = CORES.cinza1,
  largura = 3,
}) => {
  const p1 = Math.min(1, p * 2);
  const p2 = Math.max(0, p * 2 - 1);
  return (
    <>
      <Traco d={`M${x} ${y} L${x + tam} ${y + tam}`} p={p1} cor={cor} largura={largura} />
      <Traco d={`M${x + tam} ${y} L${x} ${y + tam}`} p={p2} cor={cor} largura={largura} />
    </>
  );
};

// Seta para cima (crescimento).
export const SetaCima: React.FC<{x: number; y: number; alt?: number; p: number; cor?: string}> = ({x, y, alt = 44, p, cor = CORES.cinza1}) => (
  <Traco d={`M${x} ${y + alt} V${y} M${x - 12} ${y + 12} L${x} ${y} L${x + 12} ${y + 12}`} p={p} cor={cor} largura={3} />
);
