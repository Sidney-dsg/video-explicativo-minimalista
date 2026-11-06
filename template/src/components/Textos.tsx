import React from 'react';
import {useCurrentFrame} from 'remotion';
import {entrada, progresso} from '../anim';
import {CORES, LAYOUT, TIPO} from '../theme';

// Cabeçalho monoespaçado digitado caractere a caractere.
export const Cabecalho: React.FC<{texto: string; inicio: number; fim: number; opacidade?: number}> = ({
  texto,
  inicio,
  fim,
  opacidade = 1,
}) => {
  const frame = useCurrentFrame();
  const n = Math.round(progresso(frame, inicio, fim, (t) => t) * texto.length);
  return (
    <div
      style={{
        position: 'absolute',
        left: LAYOUT.margem,
        top: LAYOUT.topoCabecalho,
        color: CORES.cinza1,
        opacity: opacidade,
        whiteSpace: 'pre',
        ...TIPO.cabecalho,
      }}
    >
      {texto.slice(0, n)}
    </div>
  );
};

// Legenda da fala: branca, centralizada, até duas linhas.
export const Legenda: React.FC<{linhas: string[]; inicio: number; fim?: number; dur?: number}> = ({
  linhas,
  inicio,
  fim,
  dur = 10,
}) => {
  const frame = useCurrentFrame();
  const e = entrada(frame, inicio, dur, 8);
  const saida = fim !== undefined ? 1 - progresso(frame, fim - 6, fim) : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: LAYOUT.margem,
        right: LAYOUT.margem,
        top: LAYOUT.centroLegenda,
        transform: `translateY(-50%) ${e.transform}`,
        opacity: e.opacity * saida,
        textAlign: 'center',
        color: CORES.texto,
        lineHeight: 1.28,
        ...TIPO.legenda,
      }}
    >
      {linhas.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  );
};

type ItemLegenda = {inicio: number; fim: number; linhas: string[]};

// Camada global de legendas: mostra a fala ativa no frame atual.
export const Legendas: React.FC<{itens: ItemLegenda[]; fps: number}> = ({itens, fps}) => {
  const frame = useCurrentFrame();
  const t = frame / fps;
  const ativa = itens.find((l) => t >= l.inicio && t < l.fim);
  if (!ativa) return null;
  const ultima = ativa === itens[itens.length - 1];
  return (
    <Legenda
      key={ativa.inicio}
      linhas={ativa.linhas}
      inicio={Math.round(ativa.inicio * fps)}
      fim={ultima ? Math.round(ativa.fim * fps) : undefined}
      dur={6}
    />
  );
};
