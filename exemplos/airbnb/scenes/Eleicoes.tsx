import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {apagar, f, progresso} from '../anim';
import {Camada, Cena, Grade, LinhaH, Rotulo, Txt} from '../components/Base';
import {caminhoRetangulo, PontaSeta, Traco} from '../components/Desenho';
import {Icone} from '../components/Icones';
import {IMAGENS, Imagem, Retrato} from '../components/Imagens';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.eleicoes;
const M = LAYOUT.margem;

// Linha da conversa: fundadores + ideia à esquerda, "todo mundo falando" à direita.
const CONVERSA = {y: 446, gradeTam: 28, gradeGap: 10, colunas: 6, linhas: 3};
const LARGURA_GRADE = CONVERSA.colunas * (CONVERSA.gradeTam + CONVERSA.gradeGap) - CONVERSA.gradeGap;
const CANDIDATOS = [
  {nome: 'Obama', x: 420, em: T.obama},
  {nome: 'McCain', x: 420 + LARGURA_GRADE + 58, em: T.mccain},
];
const LAMPADA = {x: 286, y: 450, tam: 72};

// Embalagens oficiais (Obama O's 349 × 482, Cap'n McCain's 324 × 474), na mesma altura.
const ALTURA = 400;
const TOPO = 640;
const EMBALAGENS = [
  {x: 172, largura: 290, src: IMAGENS.obamaOs, desenho: T.caixas + 0.1, imagem: T.obamaOs},
  {x: 620, largura: 273, src: IMAGENS.capnMccains, desenho: T.mccains - 0.5, imagem: T.mccains},
];
const EDICAO = {x: 132, y: 612, w: 800, h: 456};

const ITENS = [
  {n: '01', texto: 'Caixa de cereal comum', em: T.comum},
  {n: '02', texto: 'Embalagem nova', em: T.embalagem},
  {n: '03', texto: 'Edição limitada', em: T.edicao, destaque: true},
];

export const Eleicoes: React.FC = () => {
  const frame = useCurrentFrame();
  const d = (inicio: number, dur = 0.6) => progresso(frame, f(inicio), f(inicio + dur));
  // "e se a gente vender isso?": a conversa recua e a ideia desce até as embalagens.
  const focoConversa = apagar(frame, f(T.ideia), 0.3);
  const xSeta = LAMPADA.x + LAMPADA.tam / 2;
  const pEdicao = d(T.edicao, 0.55);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="ELEIÇÕES · 2008" inicio={f(T.cabecalho)} fim={f(T.cabecalho) + 14} />
      <Rotulo x={M} y={300} inicio={T.titulo} titulo="Eleição presidencial" sub="Estados Unidos" largura={LAYOUT.larguraUtil} />

      {/* Conversa */}
      <AbsoluteFill style={{opacity: focoConversa}}>
        <Retrato src={IMAGENS.brian} x={M} y={CONVERSA.y} tam={76} inicio={T.pensamento} />
        <Retrato src={IMAGENS.joe} x={M + 88} y={CONVERSA.y} tam={76} inicio={T.pensamento + 0.15} />
        <Txt x={M} y={CONVERSA.y + 96} inicio={T.pensamento + 0.3} tipo="monoPequeno" cor={CORES.cinza2}>
          o pensamento
        </Txt>
        <Camada>
          {CANDIDATOS.map((c, i) => (
            <Grade
              key={c.nome}
              x={c.x}
              y={CONVERSA.y}
              n={CONVERSA.colunas * CONVERSA.linhas}
              colunas={CONVERSA.colunas}
              tam={CONVERSA.gradeTam}
              gap={CONVERSA.gradeGap}
              inicio={T.falando + i * 0.25}
              fim={T.falandoFim + i * 0.25}
              cor={CORES.cinza3}
              corNova={CORES.quadrado}
              trocaEm={c.em}
            />
          ))}
        </Camada>
        {CANDIDATOS.map((c) => (
          <Txt key={c.nome} x={c.x} y={CONVERSA.y + 120} inicio={c.em} tipo="item" cor={CORES.textoForte}>
            {c.nome}
          </Txt>
        ))}
      </AbsoluteFill>

      <Camada>
        <Icone nome="urna" x={M + LAYOUT.larguraUtil - 66} y={304} tamanho={66} p={d(T.titulo + 0.2, 0.7)} cor={CORES.cinza1} />
        <Icone nome="lampada" x={LAMPADA.x} y={LAMPADA.y} tamanho={LAMPADA.tam} p={d(T.lampada, 0.5)} cor={CORES.destaque} />
        <Traco
          d={`M${xSeta} ${LAMPADA.y + LAMPADA.tam + 8} V${EDICAO.y - 14}`}
          p={d(T.ideia, 0.5)}
          cor={CORES.destaque}
          largura={2}
          tracejado="7 7"
        />
        {frame > f(T.ideia + 0.5) && <PontaSeta x={xSeta} y={EDICAO.y - 4} cor={CORES.destaque} />}

        {EMBALAGENS.map((e) => (
          <Traco
            key={e.src}
            d={caminhoRetangulo(e.x, TOPO, e.largura, ALTURA, 10)}
            p={progresso(frame, f(e.desenho), f(e.desenho) + 18)}
            cor={CORES.texto}
            opacidade={1 - progresso(frame, f(e.imagem) + 4, f(e.imagem) + 16)}
          />
        ))}
        <Traco
          d={caminhoRetangulo(EDICAO.x, EDICAO.y, EDICAO.w, EDICAO.h, 14)}
          p={pEdicao}
          cor={CORES.destaque}
          largura={2.5}
          tracejado="9 7"
        />
      </Camada>

      {EMBALAGENS.map((e) => (
        <Imagem key={e.src} src={e.src} x={e.x} y={TOPO} largura={e.largura} altura={ALTURA} inicio={e.imagem} dur={16} distancia={8} />
      ))}

      {/* Etiqueta sobre a borda do destaque */}
      <Txt
        x={EDICAO.x + 24}
        y={EDICAO.y - 15}
        inicio={T.edicao + 0.3}
        tipo="monoPequeno"
        cor={CORES.destaque}
        distancia={0}
        style={{background: CORES.fundo, padding: '0 10px', letterSpacing: '0.14em'}}
      >
        EDIÇÃO LIMITADA
      </Txt>

      {ITENS.map((item, i) => {
        const y = 1100 + i * 52;
        return (
          <React.Fragment key={item.n}>
            <Txt x={M} y={y + 6} inicio={item.em} tipo="rotulo" cor={item.destaque ? CORES.destaque : CORES.cinza2}>
              {item.n}
            </Txt>
            <Txt x={160} y={y} inicio={item.em} tipo="item" cor={item.destaque ? CORES.destaque : CORES.textoForte}>
              {item.texto}
            </Txt>
            <LinhaH x={M} y={y + 46} largura={LAYOUT.larguraUtil} inicio={item.em + 0.1} cor={CORES.cinza4} />
          </React.Fragment>
        );
      })}
    </Cena>
  );
};
