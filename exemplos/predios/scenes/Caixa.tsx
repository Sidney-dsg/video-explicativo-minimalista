import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {P3} from '../camera';
import {Cena} from '../components/Base';
import {Aresta, Chamada3D, ChaoGrade, Linha3D, Mundo, Volume} from '../components/Espaco3D';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES} from '../theme';

const T = TEMPOS.caixa;

export const ANDAR = 18;
export const ANDARES = 20;
export const LARG = 170;
export const PROF = 170;
export const ALTO = ANDAR * ANDARES;

export const CAMERA = {giro: 32, inclinacao: 19, alvo: [0, 170, 0] as P3, centro: [540, 770] as [number, number]};

const cantos: P3[] = [
  [-LARG / 2, 0, -PROF / 2],
  [LARG / 2, 0, -PROF / 2],
  [LARG / 2, 0, PROF / 2],
  [-LARG / 2, 0, PROF / 2],
];

export const laje = (altura: number): P3[] => cantos.map(([x, , z]) => [x, altura, z] as P3);

// 01 · A caixa — um andar é desenhado, depois se repete para cima.
export const Caixa: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (a: number, dur: number) => progresso(frame, f(a), f(a) + dur);
  const pilha = p(T.empilhar, f(T.empilharFim - T.empilhar));

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="CIDADE · ESTUDO DE VOLUME" inicio={f(T.chao)} fim={f(T.chao) + 18} />

      <Mundo camera={CAMERA} movimento={1}>
        <ChaoGrade p={p(T.chao, 34)} />

        {/* o primeiro andar, desenhado devagar: é ele que define a regra */}
        <Volume base={[0, 0, 0]} larg={LARG} alt={ANDAR} prof={PROF} p={p(T.primeira, 22)} cor={CORES.texto} opaco={false} />

        {/* os outros 19: só a laje de cada um, para a pilha não virar hachura */}
        {Array.from({length: ANDARES - 1}).map((_, i) => {
          const t = T.empilhar + ((T.empilharFim - T.empilhar) * i) / (ANDARES - 2);
          return (
            <Linha3D
              key={i}
              pontos={laje((i + 2) * ANDAR)}
              fechar
              p={p(t, 6)}
              cor={CORES.cinza2}
              largura={1.5}
            />
          );
        })}

        {/* as quatro quinas crescem junto com a pilha */}
        {cantos.map((c, i) => (
          <Aresta
            key={i}
            de={c}
            ate={[c[0], ALTO * pilha, c[2]]}
            p={pilha > 0 ? 1 : 0}
            cor={CORES.cinza3}
            largura={1.8}
          />
        ))}

        <Chamada3D
          em={[-LARG / 2, 0, PROF / 2]}
          inicio={f(T.chamada)}
          titulo="UM ANDAR"
          sub="módulo que se repete"
          para={[-160, 120]}
          alinhar="end"
        />
      </Mundo>
    </Cena>
  );
};
