import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {P3} from '../camera';
import {Cena} from '../components/Base';
import {ChaoGrade, Etiqueta3D, Linha3D, Mundo, Volume} from '../components/Espaco3D';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES} from '../theme';
import {ALTO, ANDAR, CAMERA, LARG, laje, PROF} from './Caixa';

const T = TEMPOS.quarteirao;

const PASSO = 300;
const COLS = 5;
const LINS = 4;

// variação determinística: nada de random, o render precisa ser reprodutível
const alturas = Array.from({length: COLS * LINS}).map((_, i) => {
  const n = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1);
  return Math.round(6 + n * 12); // de 6 a 18 andares
});

// 03 · O quarteirão — a câmera recua e o prédio vira um entre vinte.
export const Quarteirao: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (a: number, dur: number) => progresso(frame, f(a), f(a) + dur);

  // a câmera se afasta dentro da cena: o prédio não encolhe, o mundo cresce
  const distancia = interpolate(frame, [f(T.afastar), f(T.afastar + 2.4)], [1150, 3250], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <Cena inicio={T.inicio} fim={T.fim + 1} saidaFrames={1}>
      <Cabecalho texto="CIDADE · QUARTEIRÃO" inicio={f(T.inicio)} fim={f(T.inicio) + 16} />

      <Mundo camera={{...CAMERA, inclinacao: 23, distancia, centro: [540, 760]}} movimento={1.1}>
        <ChaoGrade p={1} passo={PASSO} alcance={2100} />

        {alturas.map((n, i) => {
          const cx = (i % COLS) - (COLS - 1) / 2;
          const cz = Math.floor(i / COLS) - (LINS - 1) / 2;
          if (cx === 0 && cz === 0) return null; // o lote do nosso prédio
          const t = T.vizinhos + ((T.vizinhosFim - T.vizinhos) * (Math.abs(cx) + Math.abs(cz))) / (COLS + LINS - 2);
          const alt = n * ANDAR;
          const topo: P3[] = [
            [cx * PASSO - LARG / 2, alt, cz * PASSO - PROF / 2],
            [cx * PASSO + LARG / 2, alt, cz * PASSO - PROF / 2],
            [cx * PASSO + LARG / 2, alt, cz * PASSO + PROF / 2],
            [cx * PASSO - LARG / 2, alt, cz * PASSO + PROF / 2],
          ];
          return (
            <g key={i}>
              <Volume
                base={[cx * PASSO, 0, cz * PASSO]}
                larg={LARG}
                alt={alt}
                prof={PROF}
                p={p(t, 12)}
                cor={CORES.cinza3}
                largura={1.8}
              />
              <Linha3D pontos={topo} fechar p={p(T.acender + (i % 6) * 0.06, 8)} cor={CORES.destaque} largura={1.8} />
            </g>
          );
        })}

        {/* o prédio das duas cenas anteriores, ainda em branco no meio */}
        <Volume base={[0, 0, 0]} larg={LARG} alt={ALTO} prof={PROF} p={1} cor={CORES.texto} largura={2.5} opaco={false} />
        <Linha3D pontos={laje(ALTO)} fechar p={1} cor={CORES.destaque} largura={2.5} />

        <Etiqueta3D em={[0, ALTO, 0]} inicio={f(T.acender)} deslocar={[0, -54]} alinhar="middle" cor={CORES.textoForte}>
          1 de 20
        </Etiqueta3D>
      </Mundo>

      <div
        style={{
          position: 'absolute',
          right: 96,
          top: 1250,
          color: CORES.cinza2,
          fontFamily: '"IBM Plex Mono", monospace',
          fontSize: 21,
          letterSpacing: '0.01em',
          opacity: progresso(frame, f(T.acender), f(T.acender) + 14),
        }}
      >
        exemplo ilustrativo · 20 lotes
      </div>
    </Cena>
  );
};
