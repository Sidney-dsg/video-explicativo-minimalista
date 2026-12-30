import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {Cena} from '../components/Base';
import {Aresta, ChaoGrade, Etiqueta3D, Linha3D, Mundo, Volume} from '../components/Espaco3D';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES} from '../theme';
import {ALTO, ANDAR, ANDARES, CAMERA, LARG, laje, PROF} from './Caixa';

const T = TEMPOS.altura;
const XR = LARG / 2 + 110; // régua, fora da fachada

// 02 · A altura — a torre pronta, medida por uma régua em perspectiva.
export const Altura: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (a: number, dur: number) => progresso(frame, f(a), f(a) + dur);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="CIDADE · ESTUDO DE VOLUME" inicio={f(T.inicio)} fim={f(T.inicio) + 2} />

      <Mundo camera={CAMERA} movimento={1}>
        <ChaoGrade p={1} />

        {Array.from({length: ANDARES - 1}).map((_, i) => (
          <Linha3D key={i} pontos={laje((i + 2) * ANDAR)} fechar p={1} cor={CORES.cinza4} largura={1.4} />
        ))}
        <Volume base={[0, 0, 0]} larg={LARG} alt={ALTO} prof={PROF} p={p(T.torre, 14)} cor={CORES.texto} opaco={false} />
        <Linha3D pontos={laje(ALTO)} fechar p={p(T.cota, 14)} cor={CORES.destaque} largura={2.5} />

        {/* régua de altura: eixo e marcas nos dois extremos */}
        <Aresta de={[XR, 0, PROF / 2]} ate={[XR, ALTO, PROF / 2]} p={p(T.regua, 24)} cor={CORES.destaque} largura={2} />
        <Aresta de={[XR - 22, 0, PROF / 2]} ate={[XR + 22, 0, PROF / 2]} p={p(T.regua, 8)} cor={CORES.destaque} largura={2} />
        <Aresta
          de={[XR - 22, ALTO, PROF / 2]}
          ate={[XR + 22, ALTO, PROF / 2]}
          p={p(T.regua + 0.7, 8)}
          cor={CORES.destaque}
          largura={2}
        />

        <Etiqueta3D em={[XR + 34, ALTO / 2, PROF / 2]} inicio={f(T.cota)} tipo="valor" cor={CORES.destaque}>
          60 m
        </Etiqueta3D>
        <Etiqueta3D em={[XR + 34, ALTO / 2, PROF / 2]} inicio={f(T.andares)} deslocar={[0, 40]} cor={CORES.cinza2}>
          20 × 3 m
        </Etiqueta3D>
        <Etiqueta3D em={[0, 0, PROF / 2 + 40]} inicio={f(T.andares)} deslocar={[0, 56]} alinhar="middle" cor={CORES.cinza2}>
          20 andares
        </Etiqueta3D>
      </Mundo>
    </Cena>
  );
};
