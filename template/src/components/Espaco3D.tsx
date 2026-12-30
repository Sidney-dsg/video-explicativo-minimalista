import React from 'react';
import {useCurrentFrame} from 'remotion';
import {progresso} from '../anim';
import {caminho, Camera, CAMERA_PADRAO, deriva, P3, projetar, Projetado, recortar} from '../camera';
import {CORES, LAYOUT, TIPO, VIDEO} from '../theme';
import {Traco} from './Desenho';

type Contexto = {cam: Camera; pr: (p: P3) => Projetado};
const Mundo3D = React.createContext<Contexto>({cam: CAMERA_PADRAO, pr: (p) => projetar(p, CAMERA_PADRAO)});
export const useMundo = () => React.useContext(Mundo3D);

/**
 * Espaço 3D de uma cena. Tudo que estiver dentro é projetado pela mesma câmera,
 * então os elementos compartilham a mesma perspectiva e derivam juntos.
 * Renderiza o próprio svg; não precisa de Camada em volta.
 */
export const Mundo: React.FC<{
  camera?: Partial<Camera>;
  /** 0 = câmera travada, 1 = deriva padrão. Acima de 1.6 começa a enjoar. */
  movimento?: number;
  opacidade?: number;
  children: React.ReactNode;
}> = ({camera, movimento = 1, opacidade = 1, children}) => {
  const frame = useCurrentFrame();
  const cam = deriva(frame, {...CAMERA_PADRAO, ...camera}, movimento);
  const valor = React.useMemo<Contexto>(() => ({cam, pr: (p: P3) => projetar(p, cam)}), [cam]);
  return (
    <Mundo3D.Provider value={valor}>
      <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute', inset: 0, opacity: opacidade}}>
        {children}
      </svg>
    </Mundo3D.Provider>
  );
};

/** Desloca, gira e escala um objeto dentro do mundo, sem mexer na câmera. */
export const Grupo: React.FC<{
  mover?: P3;
  /** giro do próprio objeto em torno do eixo vertical, em graus */
  girar?: number;
  escala?: number;
  children: React.ReactNode;
}> = ({mover = [0, 0, 0], girar = 0, escala = 1, children}) => {
  const {cam} = useMundo();
  const valor = React.useMemo<Contexto>(() => {
    const r = (girar * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    const pr = (p: P3) => {
      const x = p[0] * escala;
      const y = p[1] * escala;
      const z = p[2] * escala;
      return projetar([x * c + z * s + mover[0], y + mover[1], -x * s + z * c + mover[2]], cam);
    };
    return {cam, pr};
  }, [cam, mover[0], mover[1], mover[2], girar, escala]);
  return <Mundo3D.Provider value={valor}>{children}</Mundo3D.Provider>;
};

type ArestaProps = {
  p: number; // 0 a 1: quanto já foi desenhado
  cor?: string;
  largura?: number;
  tracejado?: string;
  opacidade?: number;
  /** espessura constante em tela (padrão) ou variando com a distância */
  comProfundidade?: boolean;
};

/** Polilinha no mundo (perfil de um objeto, rota, eixo). */
export const Linha3D: React.FC<ArestaProps & {pontos: P3[]; fechar?: boolean}> = ({
  pontos,
  fechar,
  p,
  cor = CORES.cinza1,
  largura = LAYOUT.traco,
  tracejado,
  opacidade = 1,
  comProfundidade,
}) => {
  const {pr} = useMundo();
  const proj = pontos.map(pr);
  const esc = comProfundidade ? proj.reduce((a, b) => a + b.escala, 0) / proj.length : 1;
  return (
    <Traco
      d={caminho(proj, fechar)}
      p={p}
      cor={cor}
      largura={largura * esc}
      tracejado={tracejado}
      opacidade={opacidade}
    />
  );
};

/** Uma aresta entre dois pontos do mundo, desenhada progressivamente. */
export const Aresta: React.FC<ArestaProps & {de: P3; ate: P3}> = ({de, ate, ...r}) => (
  <Linha3D pontos={[de, ate]} {...r} />
);

/**
 * Face preenchida. Use com a cor do fundo para esconder as arestas de trás
 * (oclusão) ou com a cor de destaque para acender um plano do objeto.
 */
export const Face: React.FC<{pontos: P3[]; cor?: string; opacidade?: number}> = ({
  pontos,
  cor = CORES.fundo,
  opacidade = 1,
}) => {
  const {pr} = useMundo();
  if (opacidade <= 0) return null;
  return <path d={caminho(pontos.map(pr), true)} fill={cor} opacity={opacidade} />;
};

const fatia = (p: number, i: number, n: number) => Math.min(1, Math.max(0, p * n - i));

/**
 * Caixa a partir do centro da base: a peça de construção de prédios, pacotes,
 * cômodos e blocos. `p` desenha na ordem base, verticais, topo.
 */
export const Volume: React.FC<{
  base: P3; // centro da base
  larg: number;
  alt: number;
  prof: number;
  p: number;
  cor?: string;
  largura?: number;
  tracejado?: string;
  opacidade?: number;
  /** tampa o topo com a cor do fundo, escondendo o que passa por trás */
  opaco?: boolean;
}> = ({base, larg, alt, prof, p, cor = CORES.cinza1, largura = LAYOUT.traco, tracejado, opacidade = 1, opaco = true}) => {
  const [cx, cy, cz] = base;
  const x0 = cx - larg / 2;
  const x1 = cx + larg / 2;
  const z0 = cz - prof / 2;
  const z1 = cz + prof / 2;
  const b: P3[] = [
    [x0, cy, z0],
    [x1, cy, z0],
    [x1, cy, z1],
    [x0, cy, z1],
  ];
  const t: P3[] = b.map(([x, , z]) => [x, cy + alt, z] as P3);
  return (
    <g opacity={opacidade}>
      {opaco && p >= 1 && <Face pontos={t} cor={CORES.fundo} />}
      <Linha3D pontos={b} fechar p={fatia(p, 0, 3)} cor={cor} largura={largura} tracejado={tracejado} />
      {t.map((pt, i) => (
        <Aresta key={i} de={b[i]} ate={pt} p={fatia(p, 1, 3)} cor={cor} largura={largura} tracejado={tracejado} />
      ))}
      <Linha3D pontos={t} fechar p={fatia(p, 2, 3)} cor={cor} largura={largura} tracejado={tracejado} />
    </g>
  );
};

/**
 * Grade do chão: dá escala ao objeto e é o que mais mostra o movimento da
 * câmera.
 *
 * Em **axonometria** (o padrão do estilo) ela é uma malha uniforme de losangos
 * que ocupa o quadro inteiro, com células do mesmo tamanho em cima e embaixo —
 * é assim na referência, e é o que permite a grade passar atrás do objeto sem
 * incomodar.
 *
 * Em **perspectiva** a mesma grade converge para o horizonte: se ela continuar
 * atrás do objeto, sobe pelo quadro, passa por cima dele e dá agonia de ver.
 * Por isso, nesse modo, o piso vai de `-alcance` só até `recuo` (0 por padrão,
 * ou seja, nada atrás da base do objeto).
 */
export const ChaoGrade: React.FC<{
  passo?: number;
  alcance?: number;
  /** quanto o piso avança para trás da base do objeto; 0 = nada atrás */
  recuo?: number;
  p: number;
  cor?: string;
  opacidade?: number;
  y?: number;
}> = ({passo, alcance, recuo, p, cor = CORES.cinza4, opacidade = 1, y = 0}) => {
  const {cam, pr} = useMundo();
  if (p <= 0) return null;
  const axo = cam.tipo !== 'perspectiva';
  // Em axonometria a grade cobre o quadro inteiro, com células do mesmo
  // tamanho em cima e embaixo — é a malha de losangos da referência.
  // Em perspectiva ela precisa parar antes do horizonte, senão sobe pelo quadro.
  const alc = alcance ?? (axo ? (VIDEO.width + VIDEO.height) / cam.zoom : cam.distancia * 0.6);
  const pas = passo ?? alc / (axo ? 14 : 8);
  const atras = recuo ?? (axo ? alc : 0);
  const perto = Math.max(60, cam.distancia * 0.3);
  const n = Math.floor(alc / pas);
  const nAtras = Math.floor(atras / pas);
  const linhas: {d: string; o: number}[] = [];

  const foraDoQuadro = (a: Projetado, b: Projetado) =>
    (a.x < -200 && b.x < -200) ||
    (a.x > VIDEO.width + 200 && b.x > VIDEO.width + 200) ||
    (a.y < -200 && b.y < -200) ||
    (a.y > VIDEO.height + 200 && b.y > VIDEO.height + 200);

  const por = (a: P3, b: P3, longe: number) => {
    const seg = recortar(a, b, cam, perto);
    if (!seg) return;
    // em perspectiva as bordas do piso somem, para o trecho parecer piso e não
    // um retângulo recortado; em axonometria a malha é uniforme
    const o = axo ? 1 : Math.max(0, 1 - longe / (n + 1)) ** 2.2;
    if (o < 0.04) return;
    const pa = pr(seg[0]);
    const pb = pr(seg[1]);
    if (foraDoQuadro(pa, pb)) return;
    linhas.push({d: caminho([pa, pb]), o});
  };

  for (let i = -n; i <= n; i++) {
    if (Math.abs(i) / (n + 1) > p) continue;
    por([i * pas, y, -alc], [i * pas, y, atras], Math.abs(i));
  }
  for (let i = -n; i <= nAtras; i++) {
    if (Math.abs(i) / (n + 1) > p) continue;
    por([-alc, y, i * pas], [alc, y, i * pas], Math.abs(i));
  }
  return (
    <g opacity={opacidade}>
      {linhas.map((l, i) => (
        <path key={i} d={l.d} fill="none" stroke={cor} strokeWidth={1.2} opacity={l.o} />
      ))}
    </g>
  );
};

/** Texto ancorado num ponto do mundo (rótulo de peça, valor sobre o objeto). */
export const Etiqueta3D: React.FC<{
  em: P3;
  inicio: number; // frames
  tipo?: keyof typeof TIPO;
  cor?: string;
  alinhar?: 'start' | 'middle' | 'end';
  deslocar?: [number, number];
  children: string;
}> = ({em, inicio, tipo = 'rotulo', cor = CORES.cinza2, alinhar = 'start', deslocar = [0, 0], children}) => {
  const frame = useCurrentFrame();
  const {pr} = useMundo();
  const o = progresso(frame, inicio, inicio + 10);
  if (o <= 0) return null;
  const q = pr(em);
  const t = TIPO[tipo];
  return (
    <text
      x={q.x + deslocar[0]}
      y={q.y + deslocar[1]}
      fill={cor}
      opacity={o}
      textAnchor={alinhar}
      style={{fontFamily: t.fontFamily, fontSize: t.fontSize, fontWeight: t.fontWeight, letterSpacing: t.letterSpacing}}
    >
      {children}
    </text>
  );
};

/**
 * Chamada: linha fina que sai de um ponto do objeto, faz um cotovelo e termina
 * num título com explicação mono. A âncora acompanha o objeto quando a câmera
 * anda, então o rótulo nunca descola da peça que ele nomeia.
 */
export const Chamada3D: React.FC<{
  em: P3;
  inicio: number; // frames
  titulo: string;
  sub?: string;
  /** deslocamento do rótulo em relação ao ponto, em px de tela */
  para?: [number, number];
  /** 'end' encosta o texto na ponta da chamada e o faz crescer para a esquerda */
  alinhar?: 'start' | 'end';
  cor?: string;
}> = ({em, inicio, titulo, sub, para = [-180, -260], alinhar = 'start', cor = CORES.cinza2}) => {
  const frame = useCurrentFrame();
  const {pr} = useMundo();
  const q = pr(em);
  const p = progresso(frame, inicio, inicio + 16);
  if (p <= 0) return null;
  const fimX = q.x + para[0];
  const fimY = q.y + para[1];
  const d = `M${q.x} ${q.y} L${q.x} ${fimY} L${fimX} ${fimY}`;
  const oTexto = progresso(frame, inicio + 10, inicio + 22);
  return (
    <g>
      <circle cx={q.x} cy={q.y} r={3} fill={cor} opacity={p} />
      <Traco d={d} p={p} cor={cor} largura={1.6} />
      <text
        x={fimX}
        y={fimY - 46}
        fill={CORES.textoForte}
        opacity={oTexto}
        textAnchor={alinhar}
        style={{...TIPO.cabecalho, fontSize: 26, fontWeight: 500}}
      >
        {titulo}
      </text>
      {sub && (
        <text x={fimX} y={fimY - 12} fill={cor} opacity={oTexto} textAnchor={alinhar} style={{...TIPO.monoPequeno}}>
          {sub}
        </text>
      )}
    </g>
  );
};
