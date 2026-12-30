import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {VIDEO} from '../theme';

/**
 * Parallax de camadas, para cenas que não são desenhos 3D (diagramas, grades,
 * blocos de texto). Não substitui o Mundo 3D: aqui não há projeção, só camadas
 * em profundidades diferentes que se deslocam em velocidades diferentes.
 *
 * Regra: o conteúdo que o espectador precisa ler fica em `z` baixo (0 a 0.3).
 * Fundo decorativo vai para `z` negativo, detalhe em primeiro plano para `z` alto.
 */

type Offset = {x: number; y: number};
const Palco3D = React.createContext<Offset>({x: 0, y: 0});

export const Palco: React.FC<{
  /** 0 trava tudo; 1 é o padrão (uns poucos pixels de deslocamento) */
  movimento?: number;
  children: React.ReactNode;
}> = ({movimento = 1, children}) => {
  const frame = useCurrentFrame();
  const t = frame / VIDEO.fps;
  const valor = React.useMemo(
    () => ({
      x: Math.sin((t * Math.PI * 2) / 12) * 26 * movimento,
      y: Math.sin((t * Math.PI * 2) / 9 + 0.8) * 14 * movimento,
    }),
    [t, movimento],
  );
  return <Palco3D.Provider value={valor}>{children}</Palco3D.Provider>;
};

/**
 * Uma camada do palco. `z` é a profundidade: 0 fica parado no plano de foco,
 * valores maiores andam mais (estão mais perto) e ganham um leve aumento de
 * escala; valores negativos andam menos e encolhem (estão mais longe).
 */
export const Plano: React.FC<{z?: number; children: React.ReactNode}> = ({z = 0, children}) => {
  const o = React.useContext(Palco3D);
  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${(o.x * z).toFixed(2)}px, ${(o.y * z).toFixed(2)}px, 0) scale(${1 + z * 0.018})`,
        transformOrigin: '50% 48%',
        willChange: 'transform',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
