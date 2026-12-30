import React from 'react';
import {AbsoluteFill, Audio, Composition, staticFile} from 'remotion';
import {AvisoIA, Capitulos} from './components/Hud';
import {Legendas} from './components/Textos';
import {CAPITULOS} from './data/capitulos';
import legendas from './data/legendas.json';
import {DURACAO_TOTAL} from './data/tempos';
import video from './data/video.json';
import {carregarFontes} from './fontes';
import {Abertura} from './scenes/Abertura';
import {Encerramento} from './scenes/Encerramento';
import {Objeto} from './scenes/Objeto';
import {CORES, VIDEO} from './theme';

carregarFontes();

// Áudio entra só quando os arquivos existem (video.json → narracao / trilha).
const Audios: React.FC = () => (
  <>
    {video.narracao && <Audio src={staticFile(video.narracao)} />}
    {video.trilha && <Audio src={staticFile(video.trilha)} volume={video.volumeTrilha} />}
  </>
);

// Ordem das cenas do vídeo. Cada cena controla o próprio início/fim (tempos absolutos).
const Cenas: React.FC = () => (
  <>
    <Abertura />
    <Objeto />
    <Encerramento />
  </>
);

const Video: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
    <Cenas />
    <Capitulos itens={CAPITULOS} duracao={DURACAO_TOTAL} />
    <Legendas itens={legendas.legendas} fps={VIDEO.fps} />
    {/* Obrigatório em todo vídeo desta skill. */}
    <AvisoIA texto={video.avisoIA} responsavel={video.responsavelIA ?? undefined} />
    <Audios />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Video"
      component={Video}
      durationInFrames={Math.round(DURACAO_TOTAL * VIDEO.fps)}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
    {/* Prévia obrigatória dos 5 primeiros segundos, para aprovação antes do restante. */}
    <Composition id="Previa5s" component={Video} durationInFrames={5 * VIDEO.fps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
  </>
);
