// Tempos de todas as cenas, em segundos da narração. As cenas leem só este arquivo.
// Depois de preparar a narração, use `npm run falas` para obter os trechos de fala
// e ajuste os momentos abaixo para cada animação acompanhar o que é dito.
import video from './video.json';

export const DURACAO_TOTAL = video.duracao;

export const TEMPOS = {
  abertura: {inicio: 0, fim: 5, cabecalho: 0.15, titulo: 0.9, grade: 2.2, gradeFim: 3.4, valor: 3.6, destaque: 4.1},
  // final: fim da narração; os textos saem e o logo vai para o centro até o último frame.
  encerramento: {inicio: 5, fim: DURACAO_TOTAL, marca: 5.2, cta: 6.0, final: DURACAO_TOTAL - 3},
};
