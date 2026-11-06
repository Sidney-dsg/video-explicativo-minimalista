import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {Camada, Cena, Grade, Txt} from '../components/Base';
import {caminhoRetangulo, PontaSeta, Traco} from '../components/Desenho';
import {Icone} from '../components/Icones';
import {IMAGENS, Retrato} from '../components/Imagens';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.antes;
const M = LAYOUT.margem;

const desenho = (frame: number, inicio: number, dur = 0.7) => progresso(frame, f(inicio), f(inicio + dur));

// Barras de dívida: colunas de quadrados que só crescem.
const ALTURAS = [1, 2, 2, 3, 4, 4];

export const AntesDisso: React.FC = () => {
  const frame = useCurrentFrame();
  const colunasDivida = ALTURAS.map((h, i) => ({h, x: 592 + i * 44}));

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="ANTES DISSO" inicio={f(T.cabecalho)} fim={f(T.cabecalho) + 12} />

      <Camada>

        {/* Os dois chegam ao mesmo apartamento */}
        <Traco d={`M${M + 62} 548 V588 H300 V614`} p={desenho(frame, T.imovel - 0.4, 0.5)} cor={CORES.cinza2} largura={2} tracejado="7 7" />
        <Traco d={`M482 548 V588 H300`} p={desenho(frame, T.imovel - 0.4, 0.4)} cor={CORES.cinza2} largura={2} tracejado="7 7" />
        {frame > f(T.imovel + 0.1) && <PontaSeta x={300} y={622} cor={CORES.cinza2} />}

        <Traco d={caminhoRetangulo(M, 630, LAYOUT.larguraUtil, 150, 14)} p={desenho(frame, T.imovel, 0.6)} cor={CORES.cinza3} />
        <Icone nome="predio" x={884} y={660} tamanho={66} p={desenho(frame, T.imovel + 0.3)} cor={CORES.cinza1} />
        <Icone nome="conta" x={800} y={660} tamanho={66} p={desenho(frame, T.aluguel)} cor={CORES.cinza1} />

        {/* Site: uma linha que não sai do chão */}
        <Traco d={caminhoRetangulo(M, 830, 424, 280, 14)} p={desenho(frame, T.site - 0.1, 0.6)} cor={CORES.cinza3} />
        <Icone nome="navegador" x={436} y={852} tamanho={56} p={desenho(frame, T.site + 0.1)} cor={CORES.cinza1} />
        <Traco d={`M128 1070 H488`} p={desenho(frame, T.site + 0.3, 0.5)} cor={CORES.cinza3} largura={2} />
        <Traco
          d="M128 1048 L188 1052 L248 1045 L308 1051 L368 1047 L428 1050 L488 1046"
          p={desenho(frame, T.site + 0.5, 1.0)}
          cor={CORES.cinza1}
        />

        {/* Cartão: blocos de dívida que se acumulam */}
        <Traco d={caminhoRetangulo(560, 830, 424, 280, 14)} p={desenho(frame, T.cartao - 0.1, 0.6)} cor={CORES.cinza3} />
        <Icone nome="cartao" x={900} y={852} tamanho={56} p={desenho(frame, T.cartao + 0.1)} cor={CORES.cinza1} />
        {colunasDivida.map(({h, x}, i) => (
          <Grade
            key={i}
            x={x}
            y={1070 - h * 38}
            n={h}
            colunas={1}
            inicio={T.dividas + i * 0.22}
            fim={T.dividas + i * 0.22 + 0.25 * (h - 1)}
            cor={i === ALTURAS.length - 1 ? CORES.destaque : CORES.cinza1}
            deBaixo
          />
        ))}
      </Camada>

      <Retrato src={IMAGENS.brian} x={M} y={310} tam={124} inicio={T.brian} />
      <Retrato src={IMAGENS.joe} x={420} y={310} tam={124} inicio={T.joe} />

      <Txt x={M} y={452} inicio={T.brian + 0.3} tipo="item" cor={CORES.textoForte}>
        Brian Chesky
      </Txt>
      <Txt x={M} y={498} inicio={T.brian + 0.45} tipo="rotulo" cor={CORES.cinza2}>
        cofundador
      </Txt>
      <Txt x={420} y={452} inicio={T.joe + 0.3} tipo="item" cor={CORES.textoForte}>
        Joe Gebbia
      </Txt>
      <Txt x={420} y={498} inicio={T.joe + 0.45} tipo="rotulo" cor={CORES.cinza2}>
        cofundador
      </Txt>

      <Txt x={130} y={662} inicio={T.imovel + 0.2} tipo="item" cor={CORES.textoForte}>
        Apartamento em São Francisco
      </Txt>
      <Txt x={130} y={710} inicio={T.aluguel} tipo="rotulo" cor={CORES.cinza2}>
        aluguel · não conseguiam pagar
      </Txt>

      <Txt x={128} y={860} inicio={T.site} tipo="item" cor={CORES.textoForte}>
        Site
      </Txt>
      <Txt x={128} y={906} inicio={T.site + 0.15} tipo="rotulo" cor={CORES.cinza2}>
        não decolava
      </Txt>

      <Txt x={592} y={860} inicio={T.cartao} tipo="item" cor={CORES.textoForte}>
        Cartão de crédito
      </Txt>
      <Txt x={592} y={906} inicio={T.cartao + 0.15} tipo="rotulo" cor={CORES.cinza2}>
        dívidas crescendo
      </Txt>
    </Cena>
  );
};
