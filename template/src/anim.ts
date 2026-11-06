import {Easing, interpolate} from 'remotion';
import {VIDEO} from './theme';

export const suave = Easing.bezier(0.33, 0, 0.2, 1);
export const saida = Easing.bezier(0.16, 1, 0.3, 1);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Segundos → frames.
export const f = (s: number) => Math.round(s * VIDEO.fps);

// Progresso 0→1 entre dois frames, com easing.
export const progresso = (frame: number, inicio: number, fim: number, easing = suave) =>
  interpolate(frame, [inicio, fim], [0, 1], {...clamp, easing});

// Entrada padrão: opacidade + leve subida.
export const entrada = (frame: number, inicio: number, dur = 12, distancia = 10) => {
  const p = progresso(frame, inicio, inicio + dur, saida);
  return {opacity: p, transform: `translateY(${(1 - p) * distancia}px)`};
};

// Informação secundária perde destaque quando outra assume o foco.
export const apagar = (frame: number, inicio: number, para = 0.32, dur = 12) =>
  interpolate(frame, [inicio, inicio + dur], [1, para], clamp);

// Interpolação linear com limite, para posições.
export const mover = (frame: number, inicio: number, fim: number, de: number, para: number) =>
  de + (para - de) * progresso(frame, inicio, fim);
