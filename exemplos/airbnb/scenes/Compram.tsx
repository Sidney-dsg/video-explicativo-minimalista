import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {apagar, f, progresso} from '../anim';
import {Camada, Cena, LinhaH, Txt} from '../components/Base';
import {Traco} from '../components/Desenho';
import {Icone} from '../components/Icones';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.compram;
const M = LAYOUT.margem;

const PALAVRAS = [
  {n: '01', texto: 'História', em: T.historia},
  {n: '02', texto: 'Momento', em: T.momento},
  {n: '03', texto: 'Coragem', em: T.coragem},
];

export const Compram: React.FC = () => {
  const frame = useCurrentFrame();
  const focoProduto = apagar(frame, f(T.soProduto) + 6, 0.35);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="O QUE AS PESSOAS COMPRAM" inicio={f(T.produto)} fim={f(T.produto) + 18} />

      <AbsoluteFill style={{opacity: focoProduto}}>
        <Camada>
          <Icone nome="caixa" x={M} y={316} tamanho={84} p={progresso(frame, f(T.produto + 0.2), f(T.produto + 0.9))} />
          <Traco d="M210 360 H418" p={progresso(frame, f(T.soProduto), f(T.soProduto) + 10)} cor={CORES.cinza1} largura={3} />
        </Camada>
        <Txt x={210} y={330} inicio={T.produto + 0.3} tipo="subtitulo" cor={CORES.textoForte}>
          Produto
        </Txt>
        <Txt x={210} y={392} inicio={T.soProduto} tipo="rotulo" cor={CORES.cinza2}>
          não é só isso
        </Txt>
      </AbsoluteFill>

      {PALAVRAS.map((p, i) => {
        const y = 520 + i * 130;
        const prox = PALAVRAS[i + 1];
        const foco = prox ? apagar(frame, f(prox.em), 0.5, 8) : 1;
        const ativo = interpolate(frame, [f(p.em), f(p.em) + 6], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <React.Fragment key={p.n}>
            <Txt x={M} y={y + 26} inicio={p.em} tipo="rotulo" cor={ativo * foco > 0.9 ? CORES.destaque : CORES.cinza2}>
              {p.n}
            </Txt>
            <Txt x={170} y={y} inicio={p.em} tipo="palavra" cor={CORES.textoForte} opacidade={foco}>
              {p.texto}
            </Txt>
            <LinhaH x={M} y={y + 106} largura={LAYOUT.larguraUtil} inicio={p.em + 0.05} cor={CORES.cinza4} />
          </React.Fragment>
        );
      })}
    </Cena>
  );
};
