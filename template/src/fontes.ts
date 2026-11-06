import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fontes locais (subconjunto latino do Fontsource). O loadFont já segura a
// renderização até cada arquivo estar pronto.
const FONTES_LOCAIS = [
  {family: 'Inter', weight: '500', arquivo: 'inter-latin-500-normal.woff2'},
  {family: 'Inter', weight: '600', arquivo: 'inter-latin-600-normal.woff2'},
  {family: 'IBM Plex Mono', weight: '400', arquivo: 'ibm-plex-mono-latin-400-normal.woff2'},
  {family: 'IBM Plex Mono', weight: '500', arquivo: 'ibm-plex-mono-latin-500-normal.woff2'},
];

export const carregarFontes = () =>
  Promise.all(
    FONTES_LOCAIS.map((fonte) =>
      loadFont({family: fonte.family, weight: fonte.weight, url: staticFile(`fonts/${fonte.arquivo}`), format: 'woff2'}),
    ),
  );
