// Tempos de todas as cenas, em segundos da narração. As cenas leem só este arquivo.
// Depois de preparar a narração, use `npm run falas` para obter os trechos de fala
// e ajuste os momentos abaixo para cada animação acompanhar o que é dito.
import video from './video.json';

export const DURACAO_TOTAL = video.duracao;

export const TEMPOS = {
  abertura: {inicio: 0, fim: 4, cabecalho: 0.15, titulo: 0.9, grade: 1.8, gradeFim: 2.8, valor: 3.0, destaque: 3.4},
  objeto: {inicio: 4, fim: 9, corpo: 4.4, chamada: 5.6, acender: 6.6},
  // final: fim da narração; os textos saem e o logo vai para o centro até o último frame.
  encerramento: {inicio: 9, fim: DURACAO_TOTAL, marca: 9.2, cta: 10.0, final: DURACAO_TOTAL - 3},
};
