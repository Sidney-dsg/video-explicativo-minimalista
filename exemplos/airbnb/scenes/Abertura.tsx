import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {entrada, f, progresso} from '../anim';
import {Cena} from '../components/Base';
import {caminhoRetangulo, PontaSeta, Traco} from '../components/Desenho';
import {CaixaCereal} from '../components/Icones';
import {IMAGENS} from '../components/Imagens';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {TEMPOS_ABERTURA as T, TEXTOS} from '../roteiro';
import {CORES, LAYOUT, TIPO, VIDEO} from '../theme';

const M = LAYOUT.margem;

// Geometria da abertura (coordenadas do quadro 1080×1920).
export const G_ABERTURA = {
  logo: {x: M, y: 306, largura: 352, altura: 110}, // logo oficial (538 × 168)
  nome: {x: M + 352 + 44, y: 320},
  conexao: {x1: M + 46, y1: 446, yMeio: 532, x2: 234, y2: 604},
  caixa: {x: 124, y: 650, largura: 220, altura: 360, profundidade: 44},
  frase: {x: 470, y: 768},
};
const G = G_ABERTURA;
const caixaBase = G.caixa.y + G.caixa.profundidade * 0.78 + G.caixa.altura;
const destaque = {
  x: G.caixa.x - 26,
  y: G.caixa.y - 24,
  w: G.caixa.largura + G.caixa.profundidade + 52,
  h: caixaBase - G.caixa.y + 50,
};

// Conteúdo da abertura (0–5 s aprovados) + continuação até a cena dos números.
export const AberturaConteudo: React.FC = () => {
  const frame = useCurrentFrame();
  const c = G.conexao;
  const A = TEMPOS.abertura;

  const pCasa = progresso(frame, T.casa.inicio, T.casa.fim!);
  const pConexao = progresso(frame, T.conexao.inicio, T.conexao.fim!);
  const pCaixa = progresso(frame, T.caixa.inicio, T.caixa.fim!);
  const pDestaque = progresso(frame, T.destaque.inicio, T.destaque.fim!);
  const pRegua = progresso(frame, T.frase.inicio + 4, T.frase.fim! + 4);

  // Quando a frase final assume o foco, a conexão perde destaque.
  const foco = interpolate(frame, [T.frase.inicio, T.frase.inicio + 12], [1, 0.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "Parece piada": o bloco do Airbnb recua e a caixa segue em destaque.
  const recuo = interpolate(frame, [f(A.piada), f(A.piada) + 12, f(A.vivo), f(A.vivo) + 12], [1, 0.4, 0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // "manteve o Airbnb vivo": a conexão volta, na cor de destaque, da caixa para a casa.
  const pVivo = progresso(frame, f(A.vivo) - 4, f(A.vivo) + 14);

  // Pulso curto da caixa quando o contorno de destaque se fecha.
  const pulso = interpolate(
    frame,
    [T.destaque.fim! - 2, T.destaque.fim! + 3, T.destaque.fim! + 12],
    [1, 1.018, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const origemCaixa = `${G.caixa.x + G.caixa.largura / 2}px ${G.caixa.y + G.caixa.altura / 2}px`;

  // A caixa sai por último: sua face frontal vira o primeiro quadrado da cena seguinte.
  const saidaCaixa = interpolate(frame, [f(TEMPOS.numeros.morph) - 2, f(TEMPOS.numeros.morph) + 6], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const saidaResto = interpolate(frame, [f(8.62), f(8.95)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: saidaResto}}>
        <Cabecalho texto={TEXTOS.abertura.cabecalho} inicio={T.cabecalho.inicio} fim={T.cabecalho.fim!} />
      </AbsoluteFill>

      <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute', inset: 0}}>
        <g opacity={saidaResto}>
          <Traco
            d={`M${c.x1} ${c.y1} V${c.yMeio} H${c.x2} V${c.y2}`}
            p={pConexao}
            cor={CORES.cinza2}
            largura={2}
            tracejado="7 7"
            opacidade={foco * (1 - pVivo)}
          />
          {pConexao > 0.97 && (
            <PontaSeta x={c.x2} y={c.y2 + 10} cor={CORES.cinza2} opacidade={foco * (1 - pVivo)} />
          )}
          <Traco
            d={`M${c.x2} ${c.y2 + 10} V${c.yMeio} H${c.x1} V${c.y1 - 6}`}
            p={pVivo}
            cor={CORES.destaque}
            largura={2}
            tracejado="7 7"
          />
          {pVivo > 0.97 && (
            <path d={`M${c.x1 - 7} ${c.y1 + 4} L${c.x1 + 7} ${c.y1 + 4} L${c.x1} ${c.y1 - 6} Z`} fill={CORES.destaque} />
          )}
        </g>

        <g style={{transform: `scale(${pulso})`, transformOrigin: origemCaixa}} opacity={saidaCaixa}>
          <CaixaCereal
            x={G.caixa.x}
            y={G.caixa.y}
            largura={G.caixa.largura}
            altura={G.caixa.altura}
            profundidade={G.caixa.profundidade}
            p={pCaixa}
            rotulo={TEXTOS.abertura.caixa}
            pRotulo={progresso(frame, T.caixa.fim! - 8, T.caixa.fim! + 4)}
          />
        </g>

        <g opacity={saidaResto}>
          <Traco
            d={caminhoRetangulo(destaque.x, destaque.y, destaque.w, destaque.h, 14)}
            p={pDestaque}
            cor={CORES.destaque}
            largura={2.5}
            tracejado="9 7"
          />
          <Traco
            d={`M${G.frase.x} ${G.frase.y + 128} H${M + LAYOUT.larguraUtil}`}
            p={pRegua}
            cor={CORES.cinza3}
            largura={2}
          />
        </g>
      </svg>

      <AbsoluteFill style={{opacity: saidaResto}}>
        <div
          style={{
            position: 'absolute',
            left: G.logo.x,
            top: G.logo.y,
            width: G.logo.largura,
            height: G.logo.altura,
            opacity: Math.min(1, pCasa * 2.5) * recuo,
            clipPath: `inset(0 ${(1 - pCasa) * 100}% 0 0)`,
            transform: `translateY(${(1 - pCasa) * 8}px)`,
          }}
        >
          <Img src={staticFile(IMAGENS.logoAirbnb)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: G.nome.x,
            top: G.nome.y,
            color: CORES.cinza2,
            lineHeight: 1.4,
            opacity: recuo,
            ...TIPO.rotulo,
          }}
        >
          {TEXTOS.abertura.nomeLinhas.map((l, i) => (
            <div key={l} style={entrada(frame, T.nome.inicio + 8 + i * 5, 12, 6)}>
              {l}
            </div>
          ))}
        </div>

        <div
          style={{
            position: 'absolute',
            left: G.frase.x,
            top: G.frase.y,
            width: M + LAYOUT.larguraUtil - G.frase.x,
            ...entrada(frame, T.frase.inicio, 14),
          }}
        >
          <div style={{...TIPO.subtitulo, color: CORES.textoForte, lineHeight: 1.14}}>
            {TEXTOS.abertura.frase.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            left: G.frase.x,
            top: G.frase.y + 146,
            color: CORES.cinza2,
            ...TIPO.rotulo,
            ...entrada(frame, T.frase.inicio + 8, 12, 6),
          }}
        >
          {TEXTOS.abertura.fraseRotulo}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Abertura: React.FC = () => (
  <Cena inicio={TEMPOS.abertura.inicio} fim={TEMPOS.abertura.fim} saidaFrames={1}>
    <AberturaConteudo />
  </Cena>
);
