import React from 'react';
import {interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {apagar, f, progresso} from '../anim';
import {Camada, Cena, LinhaH, Txt} from '../components/Base';
import {caminhoRetangulo, PontaSeta, Traco} from '../components/Desenho';
import {Icone, NomeIcone} from '../components/Icones';
import {IMAGENS, Imagem} from '../components/Imagens';
import {Cabecalho} from '../components/Textos';
import {TEMPOS} from '../data/tempos';
import {CORES, FONTES, LAYOUT} from '../theme';

const P = TEMPOS.pagamento;
const K = TEMPOS.checkout;
const F = TEMPOS.final;
const M = LAYOUT.margem;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Fluxo: Ideia → Interesse → Compra → Pagamento
const ETAPA = {largura: 620, altura: 104, passo: 144, topo: 310};
const ETAPAS: {titulo: string; sub: string; icone: NomeIcone; em: number}[] = [
  {titulo: 'Ideia', sub: 'todo mundo tem', icone: 'lampada', em: P.ideia},
  {titulo: 'Interesse', sub: 'o cliente quer', icone: 'pessoa', em: P.interesse},
  {titulo: 'Compra', sub: 'decide comprar', icone: 'caixa', em: P.compra},
  {titulo: 'Pagamento', sub: 'onde a venda acontece', icone: 'cartao', em: P.pagamento},
];

export const Pagamento: React.FC = () => {
  const frame = useCurrentFrame();
  const d = (inicio: number, dur = 0.6) => progresso(frame, f(inicio), f(inicio + dur));
  const focoAnteriores = apagar(frame, f(P.pagamento), 0.4);
  const yCompra = ETAPA.topo + 2 * ETAPA.passo + ETAPA.altura / 2;

  return (
    <Cena inicio={P.inicio} fim={P.fim}>
      <Cabecalho texto="DA IDEIA AO PAGAMENTO" inicio={f(P.ideia)} fim={f(P.ideia) + 16} />
      <Camada>
        {ETAPAS.map((e, i) => {
          const y = ETAPA.topo + i * ETAPA.passo;
          const ultimo = i === ETAPAS.length - 1;
          const op = ultimo ? 1 : focoAnteriores;
          return (
            <g key={e.titulo} opacity={op}>
              {i > 0 && (
                <>
                  <Traco
                    d={`M${M + 60} ${y - ETAPA.passo + ETAPA.altura + 6} V${y - 12}`}
                    p={d(e.em - 0.3, 0.3)}
                    cor={CORES.cinza2}
                    largura={2}
                    tracejado="6 6"
                  />
                  {frame > f(e.em) && <PontaSeta x={M + 60} y={y - 4} cor={CORES.cinza2} />}
                </>
              )}
              <Traco d={caminhoRetangulo(M, y, ETAPA.largura, ETAPA.altura, 14)} p={d(e.em)} cor={ultimo ? CORES.cinza1 : CORES.cinza3} />
              <Icone nome={e.icone} x={M + ETAPA.largura - 84} y={y + 24} tamanho={56} p={d(e.em + 0.2)} cor={CORES.cinza1} />
            </g>
          );
        })}
        {/* Quem quase vende: o caminho que para antes do pagamento */}
        <g opacity={focoAnteriores}>
          <Traco
            d={`M${M + ETAPA.largura + 6} ${yCompra} H${M + ETAPA.largura + 120} V${yCompra + 62}`}
            p={d(P.quase, 0.5)}
            cor={CORES.cinza2}
            largura={2}
            tracejado="6 6"
          />
          <Traco
            d={`M${M + ETAPA.largura + 108} ${yCompra + 70} l24 24 M${M + ETAPA.largura + 132} ${yCompra + 70} l-24 24`}
            p={d(P.quase + 0.5, 0.25)}
            cor={CORES.cinza1}
          />
        </g>
        <Traco
          d={caminhoRetangulo(M - 16, ETAPA.topo + 3 * ETAPA.passo - 16, ETAPA.largura + 32, ETAPA.altura + 32, 18)}
          p={d(P.destaque, 0.5)}
          cor={CORES.destaque}
          largura={2.5}
          tracejado="9 7"
        />
      </Camada>

      {ETAPAS.map((e, i) => {
        const y = ETAPA.topo + i * ETAPA.passo;
        const op = i === ETAPAS.length - 1 ? 1 : focoAnteriores;
        return (
          <React.Fragment key={e.titulo}>
            <Txt x={M + 32} y={y + 18} inicio={e.em + 0.1} tipo="item" cor={CORES.textoForte} opacidade={op}>
              {e.titulo}
            </Txt>
            <Txt x={M + 32} y={y + 60} inicio={e.em + 0.25} tipo="rotulo" cor={CORES.cinza2} opacidade={op}>
              {e.sub}
            </Txt>
          </React.Fragment>
        );
      })}
      <Txt x={M + ETAPA.largura + 40} y={yCompra + 108} inicio={P.quase + 0.5} tipo="rotulo" cor={CORES.cinza2} opacidade={focoAnteriores}>
        quase vende
      </Txt>
    </Cena>
  );
};

// Checkout simplificado: poucos campos, um botão e a confirmação.
const CAMPO = {altura: 80};

const Campo: React.FC<{x: number; y: number; largura: number; rotulo: string; valor: string; inicio: number}> = ({
  x,
  y,
  largura,
  rotulo,
  valor,
  inicio,
}) => {
  const frame = useCurrentFrame();
  const n = Math.round(progresso(frame, f(inicio + 0.2), f(inicio + 0.7), (t) => t) * valor.length);
  return (
    <>
      <Txt x={x} y={y - 34} inicio={inicio} tipo="monoPequeno" cor={CORES.cinza2}>
        {rotulo}
      </Txt>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: largura,
          height: CAMPO.altura,
          borderRadius: 10,
          border: `2px solid ${CORES.cinza3}`,
          opacity: progresso(frame, f(inicio), f(inicio) + 8),
          boxSizing: 'border-box',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          fontFamily: FONTES.mono,
          fontSize: 30,
          letterSpacing: '0.12em',
          color: CORES.cinza1,
          whiteSpace: 'pre',
        }}
      >
        {valor.slice(0, n)}
      </div>
    </>
  );
};

export const Checkout: React.FC = () => {
  const frame = useCurrentFrame();
  const d = (inicio: number, dur = 0.6) => progresso(frame, f(inicio), f(inicio + dur));

  const aperto = interpolate(frame, [f(K.pagar), f(K.pagar) + 3, f(K.pagar) + 8], [1, 0.97, 1], clamp);
  const pCarrega = progresso(frame, f(K.processando), f(K.aprovado) - 2);
  const aprovado = frame >= f(K.aprovado);
  const fundoBotao = interpolateColors(frame, [f(K.aprovado), f(K.aprovado) + 6], [CORES.texto, CORES.destaque]);
  const textoBotao = aprovado ? 'Pagamento aprovado' : frame >= f(K.processando) ? 'Processando' : 'Pagar';

  return (
    <Cena inicio={K.inicio} fim={K.fim}>
      <Cabecalho texto="CHECKOUT · MYGATEWAY" inicio={f(K.cartao)} fim={f(K.cartao) + 16} />
      <Camada>
        <Traco d={caminhoRetangulo(M, 320, LAYOUT.larguraUtil, 600, 18)} p={d(K.cartao, 0.7)} cor={CORES.cinza3} />
        <Icone nome="cadeado" x={888} y={346} tamanho={56} p={d(K.cartao + 0.4)} cor={CORES.cinza1} />
        <Icone nome="check" x={M} y={968} tamanho={72} p={d(K.aprovado, 0.5)} cor={CORES.destaque} />
      </Camada>

      <Txt x={136} y={356} inicio={K.cartao + 0.3} tipo="item" cor={CORES.textoForte}>
        Pagamento
      </Txt>
      <Txt x={136} y={402} inicio={K.cartao + 0.45} tipo="rotulo" cor={CORES.cinza2}>
        MyGateway
      </Txt>

      <Campo x={136} y={500} largura={808} rotulo="cartão" valor="•••• •••• •••• ••••" inicio={K.campos} />
      <Campo x={136} y={650} largura={390} rotulo="validade" valor="•• / ••" inicio={K.campos + 0.3} />
      <Campo x={554} y={650} largura={390} rotulo="cvv" valor="•••" inicio={K.campos + 0.45} />

      {frame >= f(K.campos + 0.6) && (
        <div
          style={{
            position: 'absolute',
            left: 136,
            top: 784,
            width: 808,
            height: 100,
            borderRadius: 12,
            background: fundoBotao,
            overflow: 'hidden',
            transform: `scale(${aperto})`,
            opacity: progresso(frame, f(K.campos + 0.6), f(K.campos + 0.6) + 8),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTES.sans,
            fontSize: 36,
            fontWeight: 600,
            color: CORES.fundo,
          }}
        >
          {textoBotao}
          {!aprovado && pCarrega > 0 && (
            <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${pCarrega * 100}%`, background: CORES.destaque}} />
          )}
        </div>
      )}

      <Txt x={196} y={974} inicio={K.aprovado + 0.1} tipo="item" cor={CORES.textoForte}>
        Pagamento aprovado
      </Txt>
      <Txt x={196} y={1020} inicio={K.seguranca} tipo="rotulo" cor={CORES.cinza2}>
        recebido com segurança
      </Txt>
    </Cena>
  );
};

// Fechamento: MyGateway e chamada final.
export const Final: React.FC = () => {
  const frame = useCurrentFrame();
  const respiro = 0.75 + 0.25 * Math.cos(((frame - f(F.link)) / 30) * Math.PI * 1.2);
  const pLink = progresso(frame, f(F.link), f(F.link) + 16);

  return (
    <Cena inicio={F.inicio} fim={F.fim + 1} saidaFrames={1}>
      <Cabecalho texto="MYGATEWAY" inicio={f(F.nome)} fim={f(F.nome) + 8} />
      {/* Logo oficial (844 × 233) */}
      <Imagem src={IMAGENS.logoMyGateway} x={M} y={584} largura={580} altura={160} inicio={F.nome} dur={18} revelar />
      <LinhaH x={M} y={790} largura={LAYOUT.larguraUtil} inicio={F.nome + 0.2} dur={18} />
      <Txt x={M} y={816} inicio={F.nome + 0.35} tipo="rotulo" cor={CORES.cinza1} altura={1.5}>
        pagamento rápido · sem travar
        <br />
        recebimento com segurança
      </Txt>
      <Camada>
        <Traco
          d={caminhoRetangulo(M, 960, 380, 100, 16)}
          p={pLink}
          cor={CORES.destaque}
          largura={2.5}
          tracejado="9 7"
          opacidade={pLink >= 1 ? respiro : 1}
        />
        <Traco d="M412 988 V1030 M398 1018 L412 1032 L426 1018" p={progresso(frame, f(F.link) + 10, f(F.link) + 22)} cor={CORES.destaque} />
      </Camada>
      <Txt x={M + 34} y={988} inicio={F.link + 0.15} tipo="item" cor={CORES.textoForte}>
        Link na bio.
      </Txt>
    </Cena>
  );
};
