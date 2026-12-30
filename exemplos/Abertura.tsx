import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {P3} from '../camera';
import {Cena, LinhaH, Rotulo, Txt} from '../components/Base';
import {ChaoGrade, Face, Linha3D, Mundo} from '../components/Espaco3D';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.abertura;
const M = LAYOUT.margem;
const W = LAYOUT.larguraUtil;

// Cena 3D (1 de 2 no vídeo): o objeto da história — o carro elétrico.
//
// Silhueta de perfil extrudada na largura, nas proporções de um hatch compacto
// elétrico (3,8 m × 1,7 m × 1,5 m, a 110 unidades por metro). Cada vértice
// carrega a própria meia-largura: a cabine é mais estreita que a carroceria, e
// é esse afunilamento que separa um carro de um furgão.
//
// Atenção ao sinal de Z: +Z se AFASTA da câmera. O lado visível do carro é o
// de z NEGATIVO. Desenhar o lado +Z como se fosse o da frente inverte a
// oclusão e o desenho fica do avesso sem parecer obviamente errado.
type V = [number, number, number];

const RODAS = [-126, 128];
const RAIO_RODA = 38;

// Caixa de roda: o perfil sobe em arco sobre cada roda. Sem isso a base é uma
// reta que corta as rodas ao meio.
const arco = (cx: number, raio = 50, n = 7): V[] =>
  Array.from({length: n}).map((_, i) => {
    const a = Math.PI * (0.08 + (0.84 * i) / (n - 1));
    return [cx + raio * Math.cos(a), 38 + raio * Math.sin(a), 92] as V;
  });

const PERFIL: V[] = [
  [-196, 30, 92], // traseira, embaixo
  [-202, 58, 94],
  [-203, 90, 94],
  [-197, 116, 92],
  [-186, 140, 86], // tampa traseira, bem inclinada
  [-168, 158, 70], // vidro traseiro
  [-140, 168, 58],
  [-100, 174, 56], // teto, curto
  [-40, 175, 56],
  [10, 172, 56],
  [46, 163, 58],
  [80, 146, 66], // para-brisa
  [112, 124, 82],
  [142, 108, 88], // capô, longo
  [172, 100, 92],
  [194, 93, 92],
  [204, 82, 90],
  [208, 62, 90],
  [205, 42, 90],
  [198, 30, 92], // dianteira, embaixo
  [180, 29, 92],
  ...arco(RODAS[1]),
  [74, 29, 92],
  [-68, 29, 92],
  ...arco(RODAS[0]),
  [-172, 29, 92],
];

// índices do trecho do teto (do vidro traseiro ao para-brisa)
const TETO = [5, 11] as const;

// linha do vidro: separa a cabine da carroceria e dá a leitura de hatch
const CINTURA: V[] = [
  [-196, 122, 93],
  [-150, 118, 88],
  [20, 116, 86],
  [86, 134, 84],
];

const ladoDe = (pts: V[], sinal: 1 | -1): P3[] => pts.map(([x, y, w]) => [x, y, sinal * w] as P3);

// Tira entre os dois lados: a única superfície que a câmera vê de cima.
// Tiras largas (capô, para-brisa) viram abas soltas boiando sobre o carro.
const tira = (de: number, ate: number): P3[] => {
  const perto = PERFIL.slice(de, ate + 1).map(([x, y, w]) => [x, y, -w] as P3);
  const longe = PERFIL.slice(de, ate + 1)
    .map(([x, y, w]) => [x, y, w] as P3)
    .reverse();
  return [...perto, ...longe];
};

const circulo = (cx: number, cy: number, z: number, r: number, n = 32): P3[] =>
  Array.from({length: n}).map((_, i) => {
    const t = (i / n) * Math.PI * 2;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t), z] as P3;
  });

// Axonometria, como a referência: arestas paralelas continuam paralelas, sem
// ponto de fuga. `zoom` faz o papel do enquadramento — não existe "chegar mais
// perto", só ampliar.
export const CAMERA_CARRO = {
  tipo: 'axonometrica' as const,
  giro: 28,
  inclinacao: 26,
  zoom: 1.6,
  alvo: [0, 90, 0] as P3,
  centro: [540, 700] as [number, number],
};

export const Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const p = (a: number, dur: number) => progresso(frame, f(a), f(a) + dur);

  const pRodas = p(T.carro, 18);
  const pPerfil = p(T.carro + 0.35, 24);
  const pLargura = p(T.carro + 1.1, 16);
  const pDetalhe = p(T.carro + 1.5, 14);

  return (
    <Cena inicio={T.inicio} fim={T.fim}>
      <Cabecalho texto="MOBILIDADE ELÉTRICA · BRASIL" inicio={f(T.cabecalho)} fim={f(T.cabecalho) + 20} />

      <Mundo camera={CAMERA_CARRO} movimento={1}>
        {/* malha uniforme de losangos, no quadro inteiro, como na referência */}
        <ChaoGrade p={p(T.chao, 36)} />

        {/*
          Volume: a faixa do teto é tampada com a cor do fundo, e a lateral por
          cima dela. Em arame puro o olho enxerga através do carro e a leitura
          vira gaiola.
        */}
        {/* lado de lá, só a cabine: é o que liga a faixa do teto ao corpo.
            A silhueta inteira traria a caixa de roda de lá boiando solta. */}
        <Linha3D pontos={ladoDe(PERFIL.slice(3, 14), 1)} p={pLargura} cor={CORES.cinza4} largura={1.5} />
        <Face pontos={tira(TETO[0], TETO[1])} cor={CORES.fundo} opacidade={pLargura} />
        <Linha3D pontos={tira(TETO[0], TETO[1])} fechar p={pLargura} cor={CORES.cinza2} largura={1.6} />
        <Face pontos={ladoDe(PERFIL, -1)} cor={CORES.fundo} opacidade={pPerfil >= 1 ? 1 : 0} />
        <Linha3D pontos={ladoDe(PERFIL, -1)} fechar p={pPerfil} cor={CORES.texto} largura={2.5} />

        {/* rodas, por cima da carroceria, aparecendo pelas caixas de roda */}
        {RODAS.map((x) => (
          <React.Fragment key={x}>
            <Linha3D pontos={circulo(x, 38, -93, RAIO_RODA)} fechar p={pRodas} cor={CORES.cinza1} largura={2.2} />
            <Linha3D pontos={circulo(x, 38, -94, 14)} fechar p={p(T.carro + 0.3, 12)} cor={CORES.cinza3} largura={1.8} />
          </React.Fragment>
        ))}

        {/* dois detalhes, não mais: linha do vidro e recorte da porta */}
        <Linha3D pontos={ladoDe(CINTURA, -1)} p={pDetalhe} cor={CORES.cinza3} largura={1.8} />
        <Linha3D
          pontos={[
            [-26, 174, -66],
            [-20, 118, -88],
          ]}
          p={pDetalhe}
          cor={CORES.cinza3}
          largura={1.6}
        />

        {/* tomada de recarga na lateral traseira: o detalhe que diz "elétrico" */}
        <Linha3D
          pontos={[
            [-180, 80, -95],
            [-150, 80, -95],
            [-150, 108, -95],
            [-180, 108, -95],
          ]}
          fechar
          p={p(T.chamada, 12)}
          cor={CORES.destaque}
          largura={2}
        />
        <Linha3D
          pontos={[
            [-160, 103, -96],
            [-170, 93, -96],
            [-162, 93, -96],
            [-172, 84, -96],
          ]}
          p={p(T.chamada + 0.2, 10)}
          cor={CORES.destaque}
          largura={2}
        />
      </Mundo>

      {/* rótulo do objeto: bloco 2D, que nunca escapa da margem */}
      <Rotulo x={M} y={330} inicio={T.chamada} titulo="Veículos eletrificados" sub="elétricos e híbridos" largura={520} />

      {/* o período e o número entram sobre o desenho, no ritmo da fala */}
      <Txt x={M} y={1086} inicio={T.periodo} tipo="rotulo" cor={CORES.cinza2}>
        JAN – OUT · 2026
      </Txt>
      <LinhaH x={M} y={1128} largura={W} inicio={T.periodo + 0.15} />
      <Txt x={M} y={1152} inicio={T.numero} tipo="valorGrande" cor={CORES.destaque} dur={16} distancia={14}>
        436 mil
      </Txt>
      <Txt x={M} y={1240} inicio={T.numero + 0.35} tipo="item" cor={CORES.texto} largura={W} altura={1.3}>
        veículos elétricos e híbridos emplacados
      </Txt>
      <Txt x={M} y={1294} inicio={T.fonte} tipo="monoPequeno" cor={CORES.cinza3} largura={W}>
        fonte: ABVE Data · Tupi Mobilidade, 2026
      </Txt>
    </Cena>
  );
};
