import React from 'react';
import {AbsoluteFill, Audio, Composition, staticFile} from 'remotion';
import {Legendas} from './components/Textos';
import legendas from './data/legendas.json';
import {DURACAO_TOTAL} from './data/tempos';
import {carregarFontes} from './fontes';
import {TEMPOS_ABERTURA} from './roteiro';
import {Abertura} from './scenes/Abertura';
import {AntesDisso} from './scenes/AntesDisso';
import {Compram} from './scenes/Compram';
import {Comparacao, Crescimento} from './scenes/Crescimento';
import {Eleicoes} from './scenes/Eleicoes';
import {Numeros} from './scenes/Numeros';
import {Checkout, Final, Pagamento} from './scenes/Pagamento';
import {Persistencia} from './scenes/Persistencia';
import {CORES, VIDEO} from './theme';

carregarFontes();

const Previa: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
    <Abertura />
    <Legendas itens={legendas.legendas} fps={VIDEO.fps} />
    <Audio src={staticFile('audio/narracao.wav')} />
    <Audio src={staticFile('audio/trilha.wav')} volume={0.5} />
  </AbsoluteFill>
);

const VideoCompleto: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
    <Abertura />
    <Numeros />
    <AntesDisso />
    <Eleicoes />
    <Persistencia />
    <Compram />
    <Crescimento />
    <Comparacao />
    <Pagamento />
    <Checkout />
    <Final />
    <Legendas itens={legendas.legendas} fps={VIDEO.fps} />
    <Audio src={staticFile('audio/narracao.wav')} />
    <Audio src={staticFile('audio/trilha.wav')} volume={0.5} />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="VideoCompleto"
      component={VideoCompleto}
      durationInFrames={Math.round(DURACAO_TOTAL * VIDEO.fps)}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    <Composition
      id="Previa5s"
      component={Previa}
      durationInFrames={TEMPOS_ABERTURA.duracao}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  </>
);
