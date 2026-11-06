import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {Camada, Cena, Grade, Rotulo, Txt} from '../components/Base';
import {caminhoRetangulo, Traco} from '../components/Desenho';
import {Icone} from '../components/Icones';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.abertura;
const M = LAYOUT.margem;

// Cena de exemplo: substitua pelos elementos do novo roteiro.
// Mostra os padrões base: cabeçalho mono, rótulo com régua, grade de quantidade,
// valor revelado junto da grade e contorno tracejado de destaque.
export const Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const grade = {x: M, y: 416, n: 40, colunas: 10, tam: 30, gap: 8};
  const larguraGrade = grade.colunas * (grade.tam + grade.gap) - grade.gap;
  const alturaGrade = (grade.n / grade.colunas) * (grade.tam + grade.gap) - grade.gap;

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="TEMA · ANO" inicio={f(T.cabecalho)} fim={f(T.cabecalho) + 14} />

      <Camada>
        <Icone nome="grafico" x={M + LAYOUT.larguraUtil - 72} y={300} tamanho={72} p={progresso(frame, f(T.titulo), f(T.titulo + 0.7))} cor={CORES.cinza1} />
        <Grade {...grade} inicio={T.grade} fim={T.gradeFim} corNova={CORES.destaque} trocaEm={T.destaque} />
        <Traco
          d={caminhoRetangulo(M - 20, grade.y - 20, larguraGrade + 40, alturaGrade + 40, 14)}
          p={progresso(frame, f(T.destaque), f(T.destaque) + 16)}
          cor={CORES.destaque}
          tracejado="9 7"
        />
      </Camada>

      <Rotulo x={M} y={300} inicio={T.titulo} titulo="Título do bloco" sub="1 quadrado = 1 unidade" />
      <Txt x={M + larguraGrade + 60} y={430} inicio={T.valor} tipo="valor" cor={CORES.textoForte}>
        40 unidades
      </Txt>
      <Txt x={M + larguraGrade + 60} y={482} inicio={T.valor + 0.2} tipo="rotulo" cor={CORES.cinza2}>
        explicação curta
      </Txt>
    </Cena>
  );
};
