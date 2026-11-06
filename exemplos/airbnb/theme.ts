// Linguagem visual extraída da referência (720×1280), escalada ×1,5 para 1080×1920.

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
};

export const CORES = {
  fundo: '#050505',
  texto: '#EDEDEA', // branco suave
  textoForte: '#F5F5F2',
  cinza1: '#B4B4B0', // textos auxiliares
  cinza2: '#7A7A77', // rótulos mono, legendas secundárias
  cinza3: '#4A4A48', // linhas e bordas
  cinza4: '#262625', // bordas apagadas
  quadrado: '#CFCFCA', // quadrados de quantidade
  amarelo: '#C0BC30',
  destaque: '#5483E2', // cor de destaque do vídeo (antes era o amarelo)
  azul: '#5483E2',
};

export const FONTES = {
  sans: '"Inter", system-ui, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
};

export const LAYOUT = {
  margem: 96, // 64 px na referência
  larguraUtil: 1080 - 96 * 2,
  topoCabecalho: 252,
  centroLegenda: 1462, // ~76% da altura, acima da interface do Reels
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
