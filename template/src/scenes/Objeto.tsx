import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {P3} from '../camera';
import {Cena} from '../components/Base';
import {Aresta, ChaoGrade, Chamada3D, Etiqueta3D, Face, Grupo, Linha3D, Mundo, Volume} from '../components/Espaco3D';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES} from '../theme';

const T = TEMPOS.objeto;

// Cena-modelo do desenho 3D em linha: chão em perspectiva, objeto construído em
// coordenadas do mundo, chamada ancorada numa peça e uma face acesa no destaque.
// A câmera deriva o tempo todo — é o parallax que separa este estilo do 2D.
export const Objeto: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (a: number, dur: number) => progresso(frame, f(a), f(a) + dur);

  // Telhado do volume principal, usado para a face acesa.
  const topo: P3[] = [
    [-170, 300, -120],
    [170, 300, -120],
    [170, 300, 120],
    [-170, 300, 120],
  ];

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="DESENHO 3D · EXEMPLO" inicio={f(T.inicio + 0.1)} fim={f(T.inicio + 0.1) + 16} />

      <Mundo camera={{giro: 34, inclinacao: 22, alvo: [0, 150, 0]}} movimento={1}>
        <ChaoGrade p={p(T.inicio + 0.2, 40)} />

        <Grupo mover={[0, 0, 0]}>
          <Volume base={[0, 0, 0]} larg={340} alt={300} prof={240} p={p(T.corpo, 34)} cor={CORES.cinza1} />
          <Face pontos={topo} cor={CORES.destaque} opacidade={p(T.acender, 14) * 0.16} />
          <Linha3D pontos={topo} fechar p={p(T.acender, 14)} cor={CORES.destaque} largura={2.5} />
          {/* detalhe fino: um recorte na fachada da frente */}
          <Aresta de={[-90, 0, 120]} ate={[-90, 170, 120]} p={p(T.corpo + 0.5, 12)} cor={CORES.cinza3} largura={1.8} />
          <Aresta de={[90, 0, 120]} ate={[90, 170, 120]} p={p(T.corpo + 0.5, 12)} cor={CORES.cinza3} largura={1.8} />
          <Aresta de={[-90, 170, 120]} ate={[90, 170, 120]} p={p(T.corpo + 0.7, 12)} cor={CORES.cinza3} largura={1.8} />
        </Grupo>

        <Chamada3D em={[170, 0, 120]} inicio={f(T.chamada)} titulo="NOME DO OBJETO" sub="reconstrução ilustrativa" para={[-60, 150]} alinhar="end" />
        <Etiqueta3D em={[-170, 0, 120]} inicio={f(T.acender)} deslocar={[-18, 34]} alinhar="end" cor={CORES.cinza2}>
          base · 340 × 240
        </Etiqueta3D>
      </Mundo>
    </Cena>
  );
};
