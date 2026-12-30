// Direção de arte do estilo "explicativo minimalista" (data storytelling editorial).
// Medidas para 1080 × 1920 (9:16). Mude cores/tamanhos aqui, nunca dentro das cenas.
import video from './data/video.json';

export const VIDEO = {width: video.width, height: video.height, fps: video.fps};

export const CORES = {
  fundo: '#050505', // praticamente preto
  texto: '#EDEDEA', // branco suave
  textoForte: '#F5F5F2',
  cinza1: '#B4B4B0', // textos auxiliares, ícones
  cinza2: '#7A7A77', // rótulos mono, setas, conectores
  cinza3: '#4A4A48', // linhas, bordas, réguas
  cinza4: '#262625', // separadores apagados
  quadrado: '#CFCFCA', // quadrados de quantidade
  destaque: '#5483E2', // ÚNICA cor de destaque (azul). Alternativa da referência: '#C0BC30' (amarelo)
  secundaria: '#C0BC30', // usar só para um segundo grupo numa comparação
};

export const FONTES = {
  sans: '"Inter", system-ui, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
};

export const LAYOUT = {
  margem: 96, // margens laterais
  larguraUtil: 1080 - 96 * 2, // 888
  topoCabecalho: 252, // cabeçalho mono de cada cena
  topoConteudo: 300, // primeiro bloco de conteúdo
  limiteConteudo: 1300, // nada de diagrama abaixo disso
  centroLegenda: 1462, // ~76% da altura, acima da interface do Reels
  topoCapitulos: 112, // barra de capítulos + tempo restante
  rodapeAviso: 1792, // aviso obrigatório de uso de IA
  traco: 2.5,
};

export const TIPO = {
  cabecalho: {fontFamily: FONTES.mono, fontSize: 24, letterSpacing: '0.1em', fontWeight: 400},
  titulo: {fontFamily: FONTES.sans, fontSize: 64, fontWeight: 600, letterSpacing: '-0.01em'},
  subtitulo: {fontFamily: FONTES.sans, fontSize: 46, fontWeight: 600, letterSpacing: '-0.005em'},
  rotulo: {fontFamily: FONTES.mono, fontSize: 26, fontWeight: 400, letterSpacing: '0.01em'},
  legenda: {fontFamily: FONTES.sans, fontSize: 40, fontWeight: 600, letterSpacing: '-0.005em'},
  item: {fontFamily: FONTES.sans, fontSize: 34, fontWeight: 600, letterSpacing: '-0.005em'},
  valor: {fontFamily: FONTES.sans, fontSize: 40, fontWeight: 600, letterSpacing: '-0.01em'},
  valorGrande: {fontFamily: FONTES.sans, fontSize: 76, fontWeight: 600, letterSpacing: '-0.02em'},
  palavra: {fontFamily: FONTES.sans, fontSize: 68, fontWeight: 600, letterSpacing: '-0.015em'},
  marca: {fontFamily: FONTES.sans, fontSize: 104, fontWeight: 600, letterSpacing: '-0.03em'},
  monoPequeno: {fontFamily: FONTES.mono, fontSize: 21, fontWeight: 400, letterSpacing: '0.01em'},
} as const;

export type TipoTexto = keyof typeof TIPO;
