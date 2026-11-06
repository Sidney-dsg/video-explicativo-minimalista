import React from 'react';
import {useCurrentFrame} from 'remotion';
import {f, progresso} from '../anim';
import {Camada, Cena, LinhaH, Txt} from '../components/Base';
import {caminhoRetangulo, Traco} from '../components/Desenho';
import {Fase} from '../components/Fases';
import {LogoAnimado} from '../components/LogoAnimado';
import {Cabecalho} from '../components/Textos';
import {LOGO} from '../data/logo';
import {TEMPOS} from '../data/tempos';
import {CORES, LAYOUT} from '../theme';

const T = TEMPOS.encerramento;
const M = LAYOUT.margem;
const W = LAYOUT.larguraUtil;

// Fechamento: logo oficial animado (src/data/logo.ts, gerado de um SVG enviado pelo usuário)
// + benefícios + chamada final. No fim da narração (T.final), os textos saem e o logo vai
// para o centro, maior, até o último frame. Sem logo, o nome entra como texto
// (nunca invente um símbolo de marca).
const MARCA = 'Marca';
const SLOGAN = 'benefício um · benefício dois';

// Tamanho do logo que cabe numa caixa, mantendo a proporção do SVG.
const caber = (larguraMax: number, alturaMax: number) => {
  if (!LOGO) return {largura: 0, altura: 0};
  const r = LOGO.altura / LOGO.largura;
  const largura = Math.min(larguraMax, alturaMax / r);
  return {largura, altura: largura * r};
};
const TOPO = {...caber(580, 170), x: M, y: 300};
const CENTRO = (() => {
  const t = caber(760, 320);
  return {...t, x: (1080 - t.largura) / 2, y: 860 - t.altura / 2};
})();
const BASE_TOPO = TOPO.y + TOPO.altura;

export const Encerramento: React.FC = () => {
  const frame = useCurrentFrame();
  const pCta = progresso(frame, f(T.cta), f(T.cta) + 16);
  const respiro = 0.75 + 0.25 * Math.cos(((frame - f(T.cta)) / 30) * Math.PI * 1.2);
  const pFinal = progresso(frame, f(T.final), f(T.final) + 24);
  const logo = {
    x: TOPO.x + (CENTRO.x - TOPO.x) * pFinal,
    y: TOPO.y + (CENTRO.y - TOPO.y) * pFinal,
    largura: TOPO.largura + (CENTRO.largura - TOPO.largura) * pFinal,
  };
  const yRegua = LOGO ? BASE_TOPO + 40 : 440;

  return (
    <Cena inicio={T.inicio} fim={T.fim + 1} saidaFrames={1}>
      <Fase sai={LOGO ? T.final : undefined}>
        <Cabecalho texto={MARCA.toUpperCase()} inicio={f(T.marca)} fim={f(T.marca) + 8} />
        {!LOGO && (
          <Txt x={M} y={300} inicio={T.marca} tipo="marca" cor={CORES.textoForte} distancia={14} dur={16}>
            {MARCA}
          </Txt>
        )}
        <LinhaH x={M} y={yRegua} largura={W} inicio={T.marca + 0.4} dur={18} />
        <Txt x={M} y={yRegua + 26} inicio={T.marca + 0.55} tipo="rotulo" cor={CORES.cinza1} altura={1.5}>
          {SLOGAN}
        </Txt>
        <Camada>
          <Traco
            d={caminhoRetangulo(M, yRegua + 170, 380, 100, 16)}
            p={pCta}
            cor={CORES.destaque}
            tracejado="9 7"
            opacidade={pCta >= 1 ? respiro : 1}
          />
          <Traco
            d={`M412 ${yRegua + 198} V${yRegua + 240} M398 ${yRegua + 228} L412 ${yRegua + 242} L426 ${yRegua + 228}`}
            p={progresso(frame, f(T.cta) + 10, f(T.cta) + 22)}
            cor={CORES.destaque}
          />
        </Camada>
        <Txt x={M + 34} y={yRegua + 198} inicio={T.cta + 0.15} tipo="item" cor={CORES.textoForte}>
          Link na bio.
        </Txt>
      </Fase>

      {LOGO && (
        <>
          <LogoAnimado logo={LOGO} x={logo.x} y={logo.y} largura={logo.largura} inicio={T.marca} />
          {frame >= f(T.final) && (
            <>
              <Camada>
                <Traco
                  d={`M450 ${CENTRO.y + CENTRO.altura + 70} H630`}
                  p={progresso(frame, f(T.final) + 16, f(T.final) + 32)}
                  cor={CORES.destaque}
                  largura={3}
                />
              </Camada>
              <Txt x={M} y={CENTRO.y + CENTRO.altura + 100} largura={W} alinhar="center" inicio={T.final + 0.8} tipo="rotulo" cor={CORES.cinza1}>
                {SLOGAN}
              </Txt>
            </>
          )}
        </>
      )}
    </Cena>
  );
};
