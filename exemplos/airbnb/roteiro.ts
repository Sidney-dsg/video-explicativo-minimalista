import cues from './data/previa-cues.json';
import {VIDEO} from './theme';

// Textos centralizados. A sincronização é provisória até a chegada da narração.
export const TEXTOS = {
  abertura: {
    cabecalho: 'AIRBNB · 2008',
    nome: 'Airbnb',
    nomeLinhas: ['Plataforma de hospedagem', 'São Francisco, Califórnia'],
    caixa: 'CEREAL',
    frase: ['Salvo por caixas', 'de cereal.'],
    fraseRotulo: 'a virada de 2008',
    legenda: ['Os fundadores do Airbnb salvaram', 'a empresa vendendo cereal.'],
  },
};

type Trecho = {inicio: number; fim?: number};
const emFrames = (s: number) => Math.round(s * VIDEO.fps);

const converter = <T extends Record<string, Trecho>>(obj: T) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [
      k,
      {inicio: emFrames(v.inicio), fim: v.fim !== undefined ? emFrames(v.fim) : undefined},
    ]),
  ) as {[K in keyof T]: {inicio: number; fim: number | undefined}};

const {_comment, duracao, ...trechos} = cues;

export const TEMPOS_ABERTURA = {
  duracao: emFrames(duracao),
  ...converter(trechos),
};
