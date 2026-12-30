import React from 'react';
import {AbsoluteFill, Audio, Composition, staticFile} from 'remotion';
import {AvisoIA, Capitulos} from './components/Hud';
import {Legendas} from './components/Textos';
import {CAPITULOS} from './data/capitulos';
import legendas from './data/legendas.json';
import {DURACAO_TOTAL} from './data/tempos';
import video from './data/video.json';
import {carregarFontes} from './fontes';
import {Altura} from './scenes/Altura';
import {Caixa} from './scenes/Caixa';
import {Quarteirao} from './scenes/Quarteirao';
import {CORES, VIDEO} from './theme';

carregarFontes();

const Audios: React.FC = () => (
  <>
    {video.narracao && <Audio src={staticFile(video.narracao)} />}
    {video.trilha && <Audio src={staticFile(video.trilha)} volume={video.volumeTrilha} />}
  </>
);

const Cenas: React.FC = () => (
  <>
    <Caixa />
    <Altura />
    <Quarteirao />
  </>
);

const Video: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
    <Cenas />
    <Capitulos itens={CAPITULOS} duracao={DURACAO_TOTAL} />
    <Legendas itens={legendas.legendas} fps={VIDEO.fps} />
    <AvisoIA texto={video.avisoIA} responsavel={video.responsavelIA ?? undefined} />
    <Audios />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Video"
    component={Video}
    durationInFrames={Math.round(DURACAO_TOTAL * VIDEO.fps)}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
