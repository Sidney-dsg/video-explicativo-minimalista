import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {Camada, Cena, Grade, LinhaH, Rotulo, Txt} from '../components/Base';
import {caminhoRetangulo, Traco} from '../components/Desenho';
import {Icone, IconeCasa} from '../components/Icones';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.crescimento;
const C = TEMPOS.comparacao;
const M = LAYOUT.margem;
const CENTRO = {x: 540, y: 720};

// Rede conceitual de hospedagens (sem números): duas órbitas de pequenas casas.
const CASAS = Array.from({length: 16}).map((_, i) => {
  const externo = i % 2 === 1;
  const ang = (i / 16) * Math.PI * 2 - Math.PI / 2 + (externo ? 0.2 : 0);
  const r = externo ? 330 : 205;
  return {x: CENTRO.x + Math.cos(ang) * r * 1.2, y: CENTRO.y + Math.sin(ang) * r * 0.82};
});
// Ordem de surgimento alternando lados, para a rede crescer em volta do centro.
const ORDEM = [0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15];

export const Crescimento: React.FC = () => {
  const frame = useCurrentFrame();
  const a = f(T.rede);
  const b = f(T.redeFim);
  const pPlataforma = progresso(frame, f(T.semHotel), f(T.semHotel) + 14);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="AIRBNB · HOJE" inicio={f(T.casa)} fim={f(T.casa) + 12} />
      <Rotulo x={M} y={300} inicio={T.rede} titulo="Rede de hospedagens" sub="casas e apartamentos de anfitriões" largura={LAYOUT.larguraUtil} />

      <Camada>
        {ORDEM.map((idx, k) => {
          const casa = CASAS[idx];
          const t = a + ((b - a) * k) / ORDEM.length;
          const pLinha = progresso(frame, t, t + 8);
          const pCasa = progresso(frame, t + 5, t + 16);
          return (
            <g key={idx}>
              <Traco d={`M${CENTRO.x} ${CENTRO.y} L${casa.x} ${casa.y}`} p={pLinha} cor={CORES.cinza4} largura={2} />
              <rect x={casa.x - 30} y={casa.y - 30} width={60} height={60} fill="#050505" opacity={pCasa > 0 ? 1 : 0} />
              <Icone nome="casa" x={casa.x - 22} y={casa.y - 24} tamanho={44} p={pCasa} cor={CORES.cinza1} largura={2} />
            </g>
          );
        })}
        {/* Centro: o imóvel inicial vira a plataforma */}
        <rect x={CENTRO.x - 110} y={CENTRO.y - 70} width={220} height={140} rx={14} fill="#050505" />
        <g opacity={1 - pPlataforma}>
          <IconeCasa x={CENTRO.x - 48} y={CENTRO.y - 54} tamanho={96} p={progresso(frame, f(T.casa), f(T.casa) + 20)} />
        </g>
        <Traco
          d={caminhoRetangulo(CENTRO.x - 110, CENTRO.y - 70, 220, 140, 14)}
          p={pPlataforma}
          cor={CORES.destaque}
          largura={2.5}
          tracejado="9 7"
        />
      </Camada>
      <Txt x={CENTRO.x - 110} y={CENTRO.y - 40} largura={220} alinhar="center" inicio={T.semHotel + 0.2} tipo="item" cor={CORES.textoForte}>
        Airbnb
      </Txt>
      <Txt x={CENTRO.x - 110} y={CENTRO.y + 6} largura={220} alinhar="center" inicio={T.semHotel + 0.3} tipo="rotulo" cor={CORES.cinza2}>
        plataforma
      </Txt>

      <LinhaH x={M} y={1090} largura={LAYOUT.larguraUtil} inicio={T.semHotel} />
      <Txt x={M} y={1108} inicio={T.semHotel + 0.2} tipo="rotulo" cor={CORES.destaque}>
        hotéis próprios: nenhum
      </Txt>
      <Txt x={M} y={1146} inicio={T.semHotel + 0.35} tipo="rotulo" cor={CORES.cinza2}>
        as hospedagens são dos anfitriões
      </Txt>
    </Cena>
  );
};

// Hotéis vendiam quartos × Airbnb vendeu cereal.
export const Comparacao: React.FC = () => {
  const frame = useCurrentFrame();
  const d = (inicio: number, dur = 0.7) => progresso(frame, f(inicio), f(inicio + dur));
  const focoHoteis = interpolate(frame, [f(C.airbnb), f(C.airbnb) + 12], [1, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const grade = {n: 30, colunas: 5, tam: 34, gap: 10};

  return (
    <Cena inicio={C.inicio} fim={C.fim}>
      <Cabecalho texto="HOTÉIS × AIRBNB" inicio={f(C.hoteis)} fim={f(C.hoteis) + 12} />
      <Camada>
        <Traco d="M540 330 V990" p={d(C.hoteis, 0.8)} cor={CORES.cinza4} largura={2} />
        <g opacity={focoHoteis}>
          <Icone nome="hotel" x={M} y={326} tamanho={92} p={d(C.hoteis + 0.1)} />
          <Grade x={M} y={620} {...grade} inicio={C.quartos} fim={C.quartos + 1.0} cor={CORES.quadrado} />
        </g>
        <Icone nome="caixa" x={600} y={326} tamanho={92} p={d(C.airbnb)} />
        <Grade x={600} y={620} {...grade} inicio={C.cereal} fim={C.cereal + 1.0} cor={CORES.destaque} />
      </Camada>

      <Txt x={M} y={448} inicio={C.hoteis + 0.3} tipo="item" cor={CORES.textoForte} opacidade={focoHoteis}>
        Hotéis
      </Txt>
      <Txt x={M} y={494} inicio={C.quartos} tipo="rotulo" cor={CORES.cinza2} opacidade={focoHoteis}>
        vendiam quartos
      </Txt>
      <Txt x={M} y={922} inicio={C.quartos + 1.1} tipo="monoPequeno" cor={CORES.cinza2} opacidade={focoHoteis}>
        quartos
      </Txt>

      <Txt x={600} y={448} inicio={C.airbnb + 0.2} tipo="item" cor={CORES.textoForte}>
        Airbnb
      </Txt>
      <Txt x={600} y={494} inicio={C.airbnb + 0.4} tipo="rotulo" cor={CORES.cinza2} altura={1.4}>
        vendeu cereal
        <br />
        pra continuar existindo
      </Txt>
      <Txt x={600} y={922} inicio={C.cereal + 1.1} tipo="monoPequeno" cor={CORES.cinza2}>
        caixas de cereal
      </Txt>
    </Cena>
  );
};
