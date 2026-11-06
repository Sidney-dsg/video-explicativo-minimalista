import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {apagar, f, mover, progresso} from '../anim';
import {Camada, Cena, Grade, LinhaH, Rotulo, Txt} from '../components/Base';
import {caminhoRetangulo, Traco} from '../components/Desenho';
import {IMAGENS, Imagem} from '../components/Imagens';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';
import {G_ABERTURA} from './Abertura';

const T = TEMPOS.numeros;
const M = LAYOUT.margem;
const GRADE = {x: M, y: 416, colunas: 10, n: 40, tam: 30, gap: 8};

export const Numeros: React.FC = () => {
  const frame = useCurrentFrame();

  // A face frontal da caixa encolhe até virar o primeiro quadrado da grade.
  const caixa = G_ABERTURA.caixa;
  const pm = progresso(frame, f(T.morph), f(T.morph) + 18);
  const rx = interpolate(pm, [0, 1], [caixa.x, GRADE.x]);
  const ry = interpolate(pm, [0, 1], [caixa.y + caixa.profundidade * 0.78, GRADE.y]);
  const rw = interpolate(pm, [0, 1], [caixa.largura, GRADE.tam]);
  const rh = interpolate(pm, [0, 1], [caixa.altura, GRADE.tam]);
  const preenchimento = interpolateColors(pm, [0.6, 1], ['rgba(207,207,202,0)', CORES.quadrado]);

  // "Hoje": os blocos de 2008 saem e a arrecadação sobe para comparar.
  const saidaBlocos = apagar(frame, f(T.hoje), 0, 10);
  const subida = mover(frame, f(T.hoje) + 4, f(T.hoje) + 22, 0, -550);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="VENDAS · 2008" inicio={f(T.cabecalho)} fim={f(T.cabecalho) + 14} />

      {/* Blocos 1 e 2: caixas vendidas e preço */}
      <AbsoluteFill style={{opacity: saidaBlocos}}>
        <Camada>
          <rect
            x={rx}
            y={ry}
            width={rw}
            height={rh}
            rx={2 + 8 * (1 - pm)}
            fill={preenchimento}
            stroke={CORES.texto}
            strokeWidth={2.5 * (1 - pm)}
          />
          <Grade
            {...GRADE}
            inicio={T.caixas}
            fim={T.caixasFim}
            corNova={CORES.destaque}
            trocaEm={T.valorArrecadacao}
          />
          <rect
            x={M}
            y={728}
            width={30}
            height={30}
            rx={2}
            fill={CORES.quadrado}
            opacity={progresso(frame, f(T.valorPreco), f(T.valorPreco) + 6)}
          />
        </Camada>
        <Rotulo x={M} y={300} inicio={T.morph + 0.2} titulo="Caixas vendidas" sub="1 quadrado = 20 caixas" />
        <Txt x={540} y={430} inicio={T.valorCaixas} tipo="valor" cor={CORES.textoForte}>
          800 caixas
        </Txt>
        <Txt x={540} y={482} inicio={T.valorCaixas + 0.2} tipo="rotulo" cor={CORES.cinza2}>
          vendidas em 2008
        </Txt>

        <Rotulo x={M} y={610} inicio={T.preco} titulo="Preço por caixa" sub="valor de venda" />
        <Txt x={146} y={716} inicio={T.valorPreco} tipo="valor" cor={CORES.textoForte}>
          US$ 40
        </Txt>
        <Txt x={300} y={724} inicio={T.valorPreco + 0.15} tipo="rotulo" cor={CORES.cinza2}>
          cada
        </Txt>
        <Imagem src={IMAGENS.dolar} x={566} y={612} largura={418} altura={180} inicio={T.dolar} dur={18} revelar />

        {/* Rodapé com a conta exata, como as notas da referência */}
        <LinhaH x={M} y={1150} largura={LAYOUT.larguraUtil} inicio={T.conta} />
        <Txt x={M} y={1166} largura={LAYOUT.larguraUtil} alinhar="right" inicio={T.conta} tipo="monoPequeno" cor={CORES.cinza2}>
          800 × US$ 40 = US$ 32.000
        </Txt>
        <Txt x={M} y={1196} largura={LAYOUT.larguraUtil} alinhar="right" inicio={T.conta + 0.2} tipo="monoPequeno" cor={CORES.cinza2}>
          valor aproximado no roteiro: cerca de US$ 30 mil
        </Txt>
      </AbsoluteFill>

      {/* Bloco 3: arrecadação — sobe quando entra o valor atual */}
      <AbsoluteFill style={{transform: `translateY(${subida}px)`}}>
        <Rotulo x={M} y={850} inicio={T.arrecadacao} titulo="Arrecadação" sub="2008 · com as caixas" />
        <Txt x={M} y={962} inicio={T.valorArrecadacao} tipo="valorGrande" cor={CORES.destaque}>
          ≈ US$ 30 mil
        </Txt>
      </AbsoluteFill>

      {/* Bloco 4: valor da empresa hoje */}
      <Camada>
        <Traco d={`M${M + 30} 524 V650`} p={progresso(frame, f(T.hoje) + 18, f(T.hoje) + 32)} cor={CORES.cinza2} largura={2} tracejado="7 7" />
        {frame > f(T.hoje) + 32 && <path d={`M${M + 23} 648 L${M + 37} 648 L${M + 30} 658 Z`} fill={CORES.cinza2} />}
        <Traco
          d={caminhoRetangulo(M - 20, 828, 660, 120, 14)}
          p={progresso(frame, f(T.valorHoje) + 6, f(T.valorHoje) + 22)}
          cor={CORES.cinza1}
          largura={2.5}
          tracejado="9 7"
        />
      </Camada>
      <Rotulo x={M} y={680} inicio={T.hoje + 0.9} titulo="Valor da empresa" sub="hoje" />
      <Txt x={M} y={782} inicio={T.valorHoje - 0.4} tipo="rotulo" cor={CORES.cinza2}>
        mais de
      </Txt>
      <Txt x={M} y={840} inicio={T.valorHoje} tipo="valorGrande" cor={CORES.textoForte}>
        US$ 80 bilhões
      </Txt>
    </Cena>
  );
};
