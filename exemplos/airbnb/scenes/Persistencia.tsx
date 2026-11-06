import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {apagar, f, progresso} from '../anim';
import {Camada, Cena, Txt} from '../components/Base';
import {caminhoRetangulo, Traco} from '../components/Desenho';
import {CaixaCereal, Icone, IconeCasa} from '../components/Icones';
import {IMAGENS, Retrato} from '../components/Imagens';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, FONTES, LAYOUT} from '../theme';

const T = TEMPOS.persistencia;
const M = LAYOUT.margem;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Persistencia: React.FC = () => {
  const frame = useCurrentFrame();
  const d = (inicio: number, dur = 0.7) => progresso(frame, f(inicio), f(inicio + dur));

  // Hospedagem ? Cereal → "E não tinha." vira ≠
  const pInterroga = d(T.hospedagem + 0.7, 0.3);
  const troca = interpolate(frame, [f(T.naoTinha), f(T.naoTinha) + 8], [0, 1], clamp);

  const focoTopo = apagar(frame, f(T.grafico), 0.3);
  const focoGrafico = apagar(frame, f(T.graficoApaga), 0.22);
  const focoPersist = apagar(frame, f(T.yc), 0.55);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="HOSPEDAGEM × CEREAL" inicio={f(T.cabecalho)} fim={f(T.cabecalho) + 16} />

      {/* Linha 1: casa e cereal, ligados por uma interrogação */}
      <AbsoluteFill style={{opacity: focoTopo}}>
        <Camada>
          <IconeCasa x={M} y={318} tamanho={110} p={d(T.cabecalho + 0.2)} />
          <CaixaCereal x={846} y={318} largura={100} altura={130} profundidade={24} p={d(T.cabecalho + 0.5)} pRotulo={0} />
          <Traco d="M240 384 H476" p={d(T.hospedagem)} cor={CORES.cinza2} largura={2} tracejado="7 7" />
          <Traco d="M564 384 H820" p={d(T.hospedagem + 0.3)} cor={CORES.cinza2} largura={2} tracejado="7 7" />
          <circle cx={520} cy={384} r={34} fill="none" stroke={CORES.cinza3} strokeWidth={2} opacity={pInterroga} />
          <text
            x={520}
            y={397}
            textAnchor="middle"
            fill={CORES.textoForte}
            opacity={pInterroga * (1 - troca)}
            style={{fontFamily: FONTES.sans, fontSize: 38, fontWeight: 600}}
          >
            ?
          </text>
          <text
            x={520}
            y={397}
            textAnchor="middle"
            fill={CORES.textoForte}
            opacity={troca}
            style={{fontFamily: FONTES.sans, fontSize: 38, fontWeight: 600}}
          >
            ≠
          </text>
        </Camada>
        <Txt x={M} y={484} inicio={T.cabecalho + 0.5} tipo="item" cor={CORES.textoForte}>
          Hospedagem
        </Txt>
        <Txt x={584} y={484} largura={400} alinhar="right" inicio={T.cabecalho + 0.8} tipo="item" cor={CORES.textoForte}>
          Cereal
        </Txt>
        <Txt x={M} y={530} inicio={T.naoTinha + 0.1} tipo="rotulo" cor={CORES.cinza2}>
          nada a ver
        </Txt>
      </AbsoluteFill>

      {/* Linha 2: o que um gráfico mostra */}
      <AbsoluteFill style={{opacity: focoGrafico}}>
        <Camada>
          <Icone nome="grafico" x={M} y={606} tamanho={120} p={d(T.grafico)} cor={CORES.cinza1} />
        </Camada>
        <Txt x={260} y={622} inicio={T.grafico + 0.3} tipo="item" cor={CORES.textoForte}>
          Gráficos
        </Txt>
        <Txt x={260} y={668} inicio={T.grafico + 0.45} tipo="rotulo" cor={CORES.cinza2}>
          números · vendas · métricas
        </Txt>
      </AbsoluteFill>

      {/* Linha 3: persistência */}
      <AbsoluteFill style={{opacity: focoPersist}}>
        <Txt x={M} y={790} inicio={T.persistencia} tipo="palavra" cor={CORES.textoForte}>
          Persistência
        </Txt>
        <Camada>
          <Traco d={`M${M} 884 H${M + 420}`} p={d(T.persistencia + 0.3, 0.6)} cor={CORES.destaque} largura={2.5} tracejado="9 7" />
        </Camada>
        <Txt x={M} y={902} inicio={T.desistiam} tipo="rotulo" cor={CORES.cinza2}>
          eles não desistiam
        </Txt>
      </AbsoluteFill>

      {/* Linha 4: fundadores → Y Combinator */}
      <Camada>
        <Traco d="M290 1040 H386" p={d(T.yc + 1.0, 0.6)} cor={CORES.cinza2} largura={2} tracejado="7 7" />
        {frame > f(T.yc + 1.6) && <path d="M384 1033 L384 1047 L396 1040 Z" fill={CORES.cinza2} />}
        <Traco d={caminhoRetangulo(410, 970, 574, 140, 14)} p={d(T.ycCartao - 0.3, 0.6)} cor={CORES.cinza3} />
        <Icone nome="check" x={898} y={1010} tamanho={60} p={d(T.investir, 0.5)} cor={CORES.destaque} />
      </Camada>
      <Retrato src={IMAGENS.brian} x={M} y={1000} tam={80} inicio={T.yc} />
      <Retrato src={IMAGENS.joe} x={M + 92} y={1000} tam={80} inicio={T.yc + 0.2} />
      <Txt x={444} y={1000} inicio={T.ycCartao} tipo="item" cor={CORES.textoForte}>
        Y Combinator
      </Txt>
      <Txt x={444} y={1046} inicio={T.investir} tipo="rotulo" cor={CORES.cinza2}>
        decidiu investir
      </Txt>
    </Cena>
  );
};
