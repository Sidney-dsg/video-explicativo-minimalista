import React from 'react';
import {useCurrentFrame} from 'remotion';
import {progresso} from '../anim';
import {CORES, LAYOUT, TIPO, VIDEO} from '../theme';

const pad = (n: number) => String(n).padStart(2, '0');
const mmss = (s: number) => {
  const t = Math.ceil(Math.max(0, s));
  return `${Math.floor(t / 60)}:${pad(t % 60)}`;
};

export type Capitulo = {titulo: string; inicio: number}; // inicio em segundos

/**
 * Barra de capítulos no topo: "03/08 · AS 3 MARGENS" à esquerda, tempo restante
 * à direita e uma régua segmentada que preenche o capítulo atual.
 * É o que segura o espectador: ele vê onde está e quanto falta.
 */
export const Capitulos: React.FC<{itens: Capitulo[]; duracao: number; opacidade?: number}> = ({
  itens,
  duracao,
  opacidade = 1,
}) => {
  const frame = useCurrentFrame();
  const t = frame / VIDEO.fps;
  if (itens.length === 0) return null;

  let i = 0;
  for (let k = 0; k < itens.length; k++) if (t >= itens[k].inicio) i = k;
  const atual = itens[i];
  const fim = i + 1 < itens.length ? itens[i + 1].inicio : duracao;
  const dentro = fim > atual.inicio ? (t - atual.inicio) / (fim - atual.inicio) : 1;

  const larg = LAYOUT.larguraUtil;
  const gap = 10;
  const seg = (larg - gap * (itens.length - 1)) / itens.length;
  const y = LAYOUT.topoCapitulos;

  return (
    <div style={{position: 'absolute', inset: 0, opacity: opacidade}}>
      <div
        style={{
          position: 'absolute',
          left: LAYOUT.margem,
          top: y,
          color: CORES.cinza1,
          ...TIPO.cabecalho,
          fontSize: 22,
        }}
      >
        {`${pad(i + 1)}/${pad(itens.length)} · ${atual.titulo.toUpperCase()}`}
      </div>
      <div
        style={{
          position: 'absolute',
          right: LAYOUT.margem,
          top: y,
          color: CORES.cinza2,
          textAlign: 'right',
          ...TIPO.cabecalho,
          fontSize: 22,
        }}
      >
        RESTAM <span style={{color: CORES.textoForte}}>{mmss(duracao - t)}</span>
      </div>
      <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute', inset: 0}}>
        {itens.map((_, k) => {
          const x = LAYOUT.margem + k * (seg + gap);
          const cheio = k < i ? 1 : k === i ? Math.min(1, Math.max(0, dentro)) : 0;
          return (
            <g key={k}>
              <rect x={x} y={y + 38} width={seg} height={3} fill={CORES.cinza4} />
              {cheio > 0 && (
                <rect x={x} y={y + 38} width={seg * cheio} height={3} fill={k === i ? CORES.destaque : CORES.cinza3} />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Aviso de uso de IA, fixo no rodapé do vídeo inteiro. Obrigatório: todo vídeo
 * desta skill é produzido com auxílio de IA e precisa declarar isso na tela.
 * Discreto de propósito — informa sem competir com a legenda.
 */
export const AvisoIA: React.FC<{texto?: string; responsavel?: string; aparecer?: number}> = ({
  texto = 'Este vídeo foi produzido com auxílio de sistemas de inteligência artificial.',
  responsavel,
  aparecer = 0,
}) => {
  const frame = useCurrentFrame();
  const o = progresso(frame, aparecer, aparecer + 20);
  return (
    <div
      style={{
        position: 'absolute',
        left: LAYOUT.margem,
        right: LAYOUT.margem,
        top: LAYOUT.rodapeAviso,
        textAlign: 'center',
        color: CORES.cinza3,
        opacity: o * 0.9,
        lineHeight: 1.35,
        ...TIPO.monoPequeno,
        fontSize: 19,
      }}
    >
      <div>{texto}</div>
      {responsavel && <div>{responsavel}</div>}
    </div>
  );
};
