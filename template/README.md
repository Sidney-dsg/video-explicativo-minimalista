# Vídeo explicativo minimalista (modelo)

Vertical 1080 × 1920, 30 fps, Remotion. Roteiro e duração definidos por projeto.

## Onde ajustar
- `src/data/video.json`: nome do arquivo final, duração, narração, trilha.
- `src/theme.ts`: cores (inclusive a cor de destaque), fontes, margens, tamanhos.
- `src/data/tempos.ts`: início/fim das cenas e momentos de cada animação.
- `src/data/legendas.json`: legendas da tela e do SRT.
- `src/scenes/`: uma cena por arquivo; a ordem fica em `Cenas` no `src/Root.tsx`.
- `src/components/Imagens.tsx`: assets de `public/img/`.

## Comandos
- `npm install` — instala as dependências.
- `npm run studio` — editor visual do Remotion.
- `npm run previa` — prévia dos 5 primeiros segundos em `../Render/previa_5s.mp4`.
- `npm run narracao -- "<arquivo.mp3>"` — acelera a narração para 115%, normaliza e lista os trechos de fala.
- `npm run retrato -- "<foto>" <nome> <centroX> <topo> <lado>` — recorta um retrato em preto e branco para `public/img/`.
- `npm run logo -- "<logo.svg>"` — importa o logo oficial para o fechamento animado (`src/data/logo.ts`).
- `npm run falas -- roteiro.txt` — mapeia trechos de fala ao lado das frases do roteiro.
- `npm run trilha` — opcional: gera uma trilha instrumental discreta. O padrão é sem fundo musical; use só se o usuário pedir.
- `npm run srt` — gera o SRT.
- `npm run render` — renderiza em partes, junta e mixa: `../Render/<nome>.mp4` + `.srt`.
- `npm run tipos` — confere a tipagem.
