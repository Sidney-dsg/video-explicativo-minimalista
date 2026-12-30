// Tempos em segundos. Sem locução: os tempos acompanham a legenda.
import video from './video.json';

export const DURACAO_TOTAL = video.duracao;

export const TEMPOS = {
  caixa: {inicio: 0, fim: 3.6, chao: 0.15, primeira: 0.5, empilhar: 1.2, empilharFim: 3.2, chamada: 1.4},
  altura: {inicio: 3.6, fim: 6.8, torre: 3.65, regua: 4.1, cota: 5.0, andares: 5.6},
  quarteirao: {inicio: 6.8, fim: DURACAO_TOTAL, afastar: 6.85, vizinhos: 7.1, vizinhosFim: 9.0, acender: 8.6},
};
