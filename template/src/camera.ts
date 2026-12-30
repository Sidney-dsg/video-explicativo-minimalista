// Câmera dos desenhos 3D em linha.
// Mundo com Y para cima, X para a direita, Z afastando-se da câmera.
//
// O padrão do estilo é **axonometria** (projeção paralela), não perspectiva:
// as arestas paralelas do objeto continuam paralelas na tela, não existe ponto
// de fuga e não existe horizonte. É por isso que a grade do chão pode ocupar o
// quadro inteiro, com losangos do mesmo tamanho em cima e embaixo, sem dar
// agonia. Em perspectiva o chão converge para o horizonte, sobe pelo quadro e
// passa por cima do objeto — foi o erro que custou várias rodadas.
//
// A perspectiva (`tipo: 'perspectiva'`) fica disponível para quando a cena
// precisar de profundidade exagerada de propósito, como um corredor muito longo.
import {interpolate} from 'remotion';
import {VIDEO} from './theme';

export type P3 = [number, number, number];

export type Camera = {
  /** 'axonometrica' (padrão do estilo) ou 'perspectiva' */
  tipo?: 'axonometrica' | 'perspectiva';
  /** giro horizontal, em graus. 26–34 dá a leitura isométrica da referência. */
  giro: number;
  /**
   * inclinação vertical, em graus (positivo = câmera acima, olhando para baixo).
   * 20 a 34 para um objeto apoiado no chão. Teste rápido quando algo parecer
   * "visto de baixo": projete [0,0,-700] e [0,0,700] no chão — o ponto perto da
   * câmera tem de cair MAIS EMBAIXO na tela.
   */
  inclinacao: number;
  /** axonometria: ampliação constante do desenho (1 = unidade do mundo = 1 px) */
  zoom: number;
  /** perspectiva: distância da câmera ao alvo, nas unidades do mundo */
  distancia: number;
  /** perspectiva: distância focal; quanto maior, menos convergência */
  lente: number;
  /** ponto do mundo que fica no centro do enquadramento */
  alvo: P3;
  /** posição do centro do enquadramento na tela */
  centro: [number, number];
};

export const CAMERA_PADRAO: Camera = {
  tipo: 'axonometrica',
  giro: 30,
  inclinacao: 28,
  zoom: 1.4,
  distancia: 1150,
  lente: 1900,
  alvo: [0, 150, 0],
  centro: [VIDEO.width / 2, 740],
};

export type Projetado = {x: number; y: number; escala: number; z: number};

const rad = (g: number) => (g * Math.PI) / 180;

export const projetar = (p: P3, cam: Camera): Projetado => {
  const X = p[0] - cam.alvo[0];
  const Y = p[1] - cam.alvo[1];
  const Z = p[2] - cam.alvo[2];

  const cg = Math.cos(rad(cam.giro));
  const sg = Math.sin(rad(cam.giro));
  const x1 = X * cg + Z * sg;
  const z1 = -X * sg + Z * cg;

  const ci = Math.cos(rad(cam.inclinacao));
  const si = Math.sin(rad(cam.inclinacao));
  const y1 = Y * ci + z1 * si;
  const z2 = -Y * si + z1 * ci;

  if (cam.tipo !== 'perspectiva') {
    // Projeção paralela: a ampliação não depende da profundidade. `z` continua
    // valendo para ordenar o que está na frente do quê.
    return {x: cam.centro[0] + x1 * cam.zoom, y: cam.centro[1] - y1 * cam.zoom, escala: cam.zoom, z: z2};
  }

  const z = Math.max(z2 + cam.distancia, 1);
  const escala = cam.lente / z;
  return {x: cam.centro[0] + x1 * escala, y: cam.centro[1] - y1 * escala, escala, z};
};

/**
 * Recorte no plano próximo, só para a projeção em perspectiva: um ponto atrás
 * da câmera projeta invertido e a linha cruza o quadro inteiro. Em axonometria
 * isso não existe, e o segmento passa inteiro.
 */
export const recortar = (a: P3, b: P3, cam: Camera, perto = 60): [P3, P3] | null => {
  if (cam.tipo !== 'perspectiva') return [a, b];
  const za = projetar(a, cam).z + cam.distancia;
  const zb = projetar(b, cam).z + cam.distancia;
  if (za <= perto && zb <= perto) return null;
  const entre = (t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const t = (perto - za) / (zb - za);
  if (za <= perto) return [entre(t), b];
  if (zb <= perto) return [a, entre(t)];
  return [a, b];
};

/** Caminho SVG a partir de pontos já projetados. */
export const caminho = (pts: Projetado[], fechar = false) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ') + (fechar ? ' Z' : '');

/**
 * Deriva da câmera: o movimento contínuo e lento que dá vida ao desenho.
 * Em axonometria o giro é o que produz o parallax — as arestas de um lado
 * avançam enquanto as do outro recuam, sem nada mudar de tamanho.
 * `intensidade` 0 trava a câmera; 1 é o padrão (bem contido).
 */
export const deriva = (frame: number, cam: Camera, intensidade = 1): Camera => {
  if (intensidade === 0) return cam;
  const t = frame / VIDEO.fps;
  const base = {
    ...cam,
    giro: cam.giro + Math.sin((t * Math.PI * 2) / 11) * 3.2 * intensidade,
    inclinacao: cam.inclinacao + Math.sin((t * Math.PI * 2) / 7.5 + 1.1) * 1.4 * intensidade,
  };
  if (cam.tipo === 'perspectiva') {
    return {...base, distancia: cam.distancia - Math.sin((t * Math.PI * 2) / 13 + 0.6) * 55 * intensidade};
  }
  return {...base, zoom: cam.zoom * (1 + Math.sin((t * Math.PI * 2) / 13 + 0.6) * 0.02 * intensidade)};
};

/**
 * Aproximação/afastamento com começo e fim definidos (a "entrada de câmera" de
 * uma cena). Use em cima de `deriva`, não no lugar dela.
 */
export const aproximar = (frame: number, cam: Camera, de: number, ate: number, fator: number): Camera => {
  const k = interpolate(frame, [de, ate], [1, fator], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return cam.tipo === 'perspectiva' ? {...cam, distancia: cam.distancia * k} : {...cam, zoom: cam.zoom / k};
};
