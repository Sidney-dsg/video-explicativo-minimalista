---
name: video-explicativo-minimalista
description: Produz vídeos explicativos verticais (Reels, TikTok, Shorts) em motion graphics minimalista no estilo data storytelling editorial — fundo preto, infográficos animados com linhas finas, grades de quadrados, Inter + IBM Plex Mono e uma única cor de destaque — usando Remotion, React e TypeScript, sincronizados com uma narração (ex.: ElevenLabs). Use quando pedirem um vídeo explicativo/animado/faceless nesse estilo, "no estilo do vídeo do Airbnb", um explainer com roteiro e narração, ou para aplicar este estilo a um novo roteiro. O roteiro e a duração são definidos em cada projeto.
---

# Vídeo explicativo minimalista

Estilo: **explainer em motion graphics minimalista**, linguagem de *data storytelling* editorial. Uma história contada por diagramas que se constroem no ritmo da narração, com muito espaço vazio e uma só cor chamando atenção.

O projeto-modelo pronto está em `template/` (Remotion 4.0.350, React 19, TypeScript). O vídeo do Airbnb completo, cena por cena, está em `exemplos/airbnb/` como referência de como cada padrão foi resolvido. Antes de criar uma cena nova, leia [referencias/padroes-de-cena.md](referencias/padroes-de-cena.md).

## 1. O que pedir antes de começar

Pergunte só o que faltar, numa única rodada:

- **Roteiro** completo (obrigatório). Preserve a sequência e o conteúdo; não comprima.
- **Logo do fechamento em SVG** (o usuário sempre envia): onde está o arquivo. Todo vídeo fecha com esse logo animado (ver passo 7 do fluxo).
- **Marca e chamada final** (ex.: "Link na bio.").
- **Assets** (fotos, logos, embalagens, notas) e a pasta onde estão.
- **Cor de destaque**: padrão azul `#5483E2`; a referência original usa amarelo `#C0BC30`.

Padrões que **não** precisam ser perguntados (só mude se o usuário pedir):

- **Narração**: gerada no ElevenLabs com o locutor **Sandro** (`voice_id` `qPfM2laM0pRL4rrZtBGl`), ver passo 4. Se o usuário mandar um áudio pronto (WAV/MP3), use o dele.
- **Aceleração**: a narração é acelerada para **115%** (1,15×, sem mudar o tom) — `velocidade` em `video.json`. Todos os tempos do projeto são em segundos da narração já acelerada.
- **Duração**: o vídeo final fica entre **1:00 e 1:40** (narração acelerada + ~5 s de fechamento com o logo). Na velocidade de 115%, isso equivale a um roteiro de cerca de **160 a 270 palavras**. Se o roteiro estiver fora dessa faixa, avise o usuário antes de gerar a narração; não corte nem estique o roteiro por conta própria.
- **Formato**: 1080 × 1920, 30 fps.

## 2. Fluxo de produção (com pausas para aprovação)

1. **Preparar o projeto.** Copie `template/` para a pasta do usuário (ex.: `<pasta>/projeto-<tema>`), rode `npm install`. Copie assets para `public/img/` com nomes sem acento nem espaço e registre em `src/components/Imagens.tsx` (`IMAGENS`). Preencha `src/data/video.json` (`nome`).
2. **Roteiro de locução.** Entregue uma versão limpa para o ElevenLabs: sem instruções de cena, datas/quantidades/valores **por extenso** ("dois mil e oito", "oitocentas caixas", "quarenta dólares"), mesmo texto e linguagem.
3. **Prévia de 5 s — obrigatória.** Implemente só a abertura com o acabamento final (cores, fontes, composição, ritmo), renderize `npm run previa` (150 frames) e **pare para aprovação**. Sem narração ainda, avise: "Prévia visual com sincronização provisória." Ajustes pedidos → revise só a abertura e reenvie. Não adiante as cenas seguintes.
4. **Narração.** Gere pelo conector do ElevenLabs: `creative_generate_speech` com o roteiro de locução inteiro numa só chamada (uma voz consistente), `voice_id` `qPfM2laM0pRL4rrZtBGl` (Sandro), `model_id` `eleven_multilingual_v2`, `generations_count` 1. Depois `creative_get_flow_run_status` com o `flow_id` e os `session_ids` devolve o `content_url` do MP3; baixe com `curl -L -o <pasta>/audio/narracao_original.mp3 "<content_url>"`. Se o usuário já tiver o áudio, use o dele. Então rode `npm run narracao -- "<arquivo>"`. Isso acelera para 115% (`velocidade` em `video.json`), normaliza para −15 LUFS, avisa se a duração final sair de 1:00–1:40, grava `public/audio/narracao.wav`, define a duração em `video.json` e lista os trechos de fala (`npm run falas -- roteiro.txt` repete o mapeamento, com uma frase por linha ao lado). Associe cada trecho à frase do roteiro **pela duração**; vírgulas longas viram trechos extras. Use `pausasInternas` para achar palavras-chave.
5. **Legendas e tempos.** Escreva `src/data/legendas.json` (fonte única da tela e do SRT; máx. 2 linhas, ~34 caracteres por linha, números em algarismos como no roteiro) e `src/data/tempos.ts` (início/fim de cada cena + momentos de cada animação, em segundos da narração).
6. **Cenas.** Uma cena por arquivo em `src/scenes/`, registrada em `Cenas` no `Root.tsx`. Siga a direção de arte (seção 3), a linguagem de animação (seção 4) e os padrões de cena. Gere stills para conferir composição antes do render completo:
   `npx remotion bundle src/index.ts --out-dir=build` e depois `npx remotion still build Video out.png --frame=<n> --scale=0.4`.
7. **Fechamento com logo animado.** Rode `npm run logo -- "<logo.svg>"`: gera `src/data/logo.ts` com cada peça do SVG separada e lista as peças. Marque em `simbolo` os índices das peças do ícone, na ordem em que devem surgir (a primeira é a forma de fundo, desenhada em contorno e preenchida; as demais aparecem dentro dela). O resto entra como texto, letra a letra. Se o logo for só texto, deixe `simbolo: []`. `Encerramento.tsx` usa o logo no topo enquanto a marca é apresentada e, em `TEMPOS.encerramento.final` (fim da narração), tira os textos e leva o logo ao centro, maior, até o último frame. Use as cores do SVG; se o logo tiver gradiente, `<text>` ou `<image>`, o script avisa — peça um SVG com curvas e cores chapadas.
8. **Trilha.** `npm run trilha` gera um pad instrumental discreto **sem efeitos sonoros** (só use SFX se o usuário pedir). Viradas da história podem ganhar arpejo/pulsação em `src/data/trilha.json`.
9. **Render.** `npm run render` → `../Render/<nome>.mp4` (H.264 + AAC, faststart) e `../Render/<nome>.srt`. Sempre em partes (ver seção 6).
10. **Conferência e entrega.** Ver checklist (seção 7). Entregue MP4, SRT e o projeto editável; ajustes posteriores → re-renderize só as partes afetadas.

## 3. Direção de arte

Tokens em `src/theme.ts` — nunca escreva cores ou tamanhos soltos dentro das cenas.

- **Fundo** `#050505`. **Texto** branco suave `#EDEDEA` / `#F5F5F2`.
- **Cinzas**: `cinza1 #B4B4B0` (auxiliar, ícones) · `cinza2 #7A7A77` (rótulos mono, setas) · `cinza3 #4A4A48` (linhas, bordas) · `cinza4 #262625` (separadores apagados) · `quadrado #CFCFCA`.
- **Destaque**: uma única cor (`CORES.destaque`), usada com parcimônia: o número que importa, o contorno tracejado do elemento-chave, o check de confirmação. `CORES.secundaria` só para o segundo grupo de uma comparação; quando a secundária coincidir com o destaque, o outro lado vira cinza.
- **Tipografia**: Inter (500/600) para títulos, valores e legendas; IBM Plex Mono (400/500) para cabeçalhos, datas, explicações e rótulos. Títulos semibold, sem letras gigantes. Cabeçalhos pequenos, caixa alta, espaçamento 0.1em, digitados letra a letra.
- **Grade de layout (1080 × 1920)**: margens de 96 px (largura útil 888). Cabeçalho da cena em y = 252; conteúdo a partir de y = 300; diagramas na região central e superior, até ~y = 1300. **Legenda** centralizada em y ≈ 1462 (~76% da altura), branca, Inter 600 40 px, até 2 linhas — acima da interface do Reels. Dentro dos diagramas, títulos e explicações alinhados à esquerda.
- **Elementos**: ícones de contorno fino (2,5 px), caixas com bordas delicadas (raio 14), setas discretas com ponta pequena, contornos tracejados (`9 7`) para destacar, pequenos quadrados em grade para representar quantidades (sempre com legenda "1 quadrado = …"), réguas finas sob os rótulos, notas de fonte/cálculo em mono pequeno no rodapé alinhado à direita.
- **Imagens reais** (fotos, logos, embalagens) entram em escala de cinza ou branco, com o mesmo acabamento: retratos em círculo com anel fino (`Retrato`), embalagens com contorno desenhado antes da imagem, logos com revelação da esquerda para a direita. Logo de marca só se o usuário fornecer; sem logo, o nome entra como texto — nunca invente um símbolo.

## 4. Linguagem de animação

Cada animação ajuda a entender a história; nada entra "porque fica bonito".

- Elementos **se constroem enquanto são narrados**: linhas desenhadas progressivamente (`Traco`), quadrados surgindo em sequência (`Grade`), números revelados junto da representação, setas ligando causa e consequência.
- **Uma ideia em foco por vez**: o que já foi dito perde destaque (`apagar`, opacidade 0,3–0,5) quando a próxima informação entra.
- **Continuidade**: elementos se reorganizam para a próxima ideia (ex.: a caixa vira o primeiro quadrado da grade; um bloco sobe para comparar com o seguinte). Evite cortes secos entre cenas; use saída de 8 frames.
- **Ritmo**: movimentos controlados (bezier 0.33,0,0.2,1 para desenho; 0.16,1,0.3,1 para entradas), entradas de 10–16 frames, pequenas pausas para leitura. A virada da história pode ganhar mais movimento, mantendo a leitura confortável.
- **Tempos absolutos**: cenas e animações usam segundos da narração (`f(segundos)`), centralizados em `tempos.ts`. Não use `<Sequence>` para deslocar o tempo; `Cena` já controla início, fim e saída.

## 5. Regras de conteúdo

- Preserve o roteiro integral e a ordem das falas.
- **Não invente números.** Mostre só os valores do roteiro. Se o roteiro arredondar, mostre a conta exata numa nota (ex.: "800 × US$ 40 = US$ 32.000 · valor aproximado no roteiro: cerca de US$ 30 mil").
- Representações conceituais (redes, fluxos, comparações) ficam sem quantidades inventadas.
- Checkout/formulários de exemplo usam só placeholders (`•••• ••••`), nunca dados reais.

## 6. Cuidados técnicos (aprendidos na prática)

- **Render sempre em partes** (`scripts/render-partes.sh`, 600 frames por parte, até 3 tentativas cada). Numa sessão única o Chrome trava o carregamento de fontes depois de ~2500 frames (`delayRender ... Loading font ... not cleared`). Partes já renderizadas são reaproveitadas: para ajustes, apague só as partes cujo intervalo de frames mudou (parte n = frames 600·n até 600·n + 599).
- **Fontes locais** com `@remotion/fonts` (`src/fontes.ts`, arquivos em `public/fonts/`). Não use `delayRender` manual nem fontes remotas. Os subconjuntos latinos não têm `≈` e `≠`; o fallback do sistema funciona.
- **Imagens** sempre com `<Img>` do Remotion (espera o carregamento). `<image>` dentro de SVG não espera e pode sair em branco.
- **Linhas tracejadas desenhadas progressivamente**: o `Traco` usa máscara para preservar o padrão do tracejado; prefira-o a `strokeDashoffset` direto.
- **Mixagem** feita no ffmpeg após juntar as partes: narração mono → estéreo + trilha × `volumeTrilha` (0,5), `amix ... normalize=0`. Não use `apad`/`-shortest` (corta frames e gera falso "No space left on device"). Alvo final ≈ −13 LUFS, pico < −1 dBFS.
- **Node no Windows** não entende caminhos `/c/...` do Git Bash; use `C:/...` em scripts Node.
- Assets: copie para `public/img/` com nomes ASCII (`Cap'n McCain's.png` → `capn-mccains.png`).

## 7. Checklist antes de entregar

- [ ] `ffprobe`: 1080 × 1920, 30 fps, H.264 + AAC, contagem de frames = duração × 30.
- [ ] Stills de todas as cenas: nada cortado, nada sobreposto, margens de 96 px respeitadas, diagramas acima de ~1300 px.
- [ ] Legendas com no máximo 2 linhas, sincronizadas com a fala; SRT gerado do mesmo `legendas.json`.
- [ ] Números conferidos com o roteiro; arredondamentos explicados.
- [ ] Volume: narração em primeiro plano, trilha discreta, sem SFX (salvo pedido).
- [ ] Fechamento com o logo SVG animado, centralizado e visível até o último frame.
- [ ] Duração final entre 1:00 e 1:40, com a narração a 115%.
- [ ] Na entrega, diga o que não foi verificado (ex.: não assisti no celular).
