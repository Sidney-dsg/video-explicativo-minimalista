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
- **Logo do fechamento em SVG** (o usuário sempre envia): onde está o arquivo. Todo vídeo fecha com esse logo animado (ver passo 8 do fluxo).
- **Marca e chamada final** (ex.: "Link na bio.").
- **Assets próprios** (opcional: fotos, logos, embalagens, notas) e a pasta onde estão. O que faltar é pesquisado no passo 3; não peça ao usuário logo de marca nem foto de pessoas citadas na história.
- **Cor de destaque**: padrão azul `#5483E2`; a referência original usa amarelo `#C0BC30`.
- **Responsável pelas informações** (opcional): entra na segunda linha do aviso de IA, ex.: "A SAI é responsável pelas informações apresentadas."

Padrões que **não** precisam ser perguntados (só mude se o usuário pedir):

- **Narração**: gerada no ElevenLabs com o locutor **Sandro** (`voice_id` `qPfM2laM0pRL4rrZtBGl`), ver passo 5. Se o usuário mandar um áudio pronto (WAV/MP3), use o dele.
- **Aceleração**: a narração é acelerada para **115%** (1,15×, sem mudar o tom) — `velocidade` em `video.json`. Todos os tempos do projeto são em segundos da narração já acelerada.
- **Duração**: o vídeo final fica entre **1:00 e 1:40** (narração acelerada + ~5 s de fechamento com o logo). Na velocidade de 115%, isso equivale a um roteiro de cerca de **160 a 270 palavras**. Se o roteiro estiver fora dessa faixa, avise o usuário antes de gerar a narração; não corte nem estique o roteiro por conta própria.
- **Pesquisa de logo e imagens**: sempre feita, sem o usuário pedir — logo das marcas, retrato das pessoas citadas e provas da época (passo 3). Só não faça se ele disser que não quer imagens reais.
- **Legenda do post**: sempre escrita no fim, sem o usuário pedir (passo 12).
- **Formato**: 1080 × 1920, 30 fps.
- **Som**: só a narração, **sem fundo musical** e sem efeitos sonoros.
- **Aviso de IA**: todo vídeo leva no rodapé, do primeiro ao último frame, "Este vídeo foi produzido com auxílio de sistemas de inteligência artificial." (`avisoIA` em `video.json`, componente `AvisoIA`). Não é opcional; só o próprio usuário pode pedir para tirar.
- **Capítulos**: de 4 a 8, em `src/data/capitulos.ts`. A barra do topo mostra "03/08 · AS 3 MARGENS" e o tempo restante — é o que segura o espectador até o fim.
- **Desenho 3D**: recurso de ênfase, reservado aos momentos mais importantes — o resto do vídeo continua em diagrama plano (seção 5).

## 2. Fluxo de produção (com pausas para aprovação)

1. **Preparar o projeto.** Copie `template/` para a pasta do usuário (ex.: `<pasta>/projeto-<tema>`), rode `npm install`. Copie assets para `public/img/` com nomes sem acento nem espaço e registre em `src/components/Imagens.tsx` (`IMAGENS`). Preencha `src/data/video.json` (`nome`).
2. **Roteiro de locução.** Entregue uma versão limpa para o ElevenLabs: sem instruções de cena, datas/quantidades/valores **por extenso** ("dois mil e oito", "oitocentas caixas", "quarenta dólares"), mesmo texto e linguagem.
3. **Pesquisa de logo e imagens — padrão em todo vídeo.** Com o roteiro aprovado, leia [referencias/pesquisa-de-imagens.md](referencias/pesquisa-de-imagens.md) e busque na internet o logo de cada marca, o retrato de cada pessoa citada e provas da época (site antigo, primeira loja, produto). Baixe, abra cada imagem, trate em preto e branco (`npm run retrato`), registre em `IMAGENS` e grave `imagens/creditos.txt` com fonte, autor e licença. Mostre o que achou e o que ficou sem licença livre junto com a prévia, sem parar o fluxo por isso.
4. **Prévia de 5 s — obrigatória.** Implemente só a abertura, já com o logo e as imagens reais dela, com o acabamento final (cores, fontes, composição, ritmo), renderize `npm run previa` (150 frames) e **pare para aprovação**. Sem narração ainda, avise: "Prévia visual com sincronização provisória." Ajustes pedidos → revise só a abertura e reenvie. Não adiante as cenas seguintes.
5. **Narração.** Gere pelo conector do ElevenLabs: `creative_generate_speech` com o roteiro de locução inteiro numa só chamada (uma voz consistente), `voice_id` `qPfM2laM0pRL4rrZtBGl` (Sandro), `model_id` `eleven_v4` (o usuário pede sempre a versão 4), `generations_count` 1. Depois `creative_get_flow_run_status` com o `flow_id` e os `session_ids` devolve o `content_url` do MP3; baixe com `curl -L -o <pasta>/audio/narracao_original.mp3 "<content_url>"`. Se o usuário já tiver o áudio, use o dele. Então rode `npm run narracao -- "<arquivo>"`. Isso acelera para 115% (`velocidade` em `video.json`), normaliza para −15 LUFS, avisa se a duração final sair de 1:00–1:40, grava `public/audio/narracao.wav`, define a duração em `video.json` e lista os trechos de fala (`npm run falas -- roteiro.txt` repete o mapeamento, com uma frase por linha ao lado). Associe cada trecho à frase do roteiro **pela duração**; vírgulas longas viram trechos extras. Use `pausasInternas` para achar palavras-chave.
6. **Legendas e tempos.** Escreva `src/data/legendas.json` (fonte única da tela e do SRT; máx. 2 linhas, ~34 caracteres por linha, números em algarismos como no roteiro) e `src/data/tempos.ts` (início/fim de cada cena + momentos de cada animação, em segundos da narração).
7. **Cenas.** Uma cena por arquivo em `src/scenes/`, registrada em `Cenas` no `Root.tsx`. Siga a direção de arte (seção 3), a linguagem de animação (seção 4), o desenho 3D (seção 5) e os padrões de cena. Gere stills para conferir composição antes do render completo:
   `npx remotion bundle src/index.ts --out-dir=build` e depois `npx remotion still build Video out.png --frame=<n> --scale=0.4`.
8. **Fechamento com logo animado.** Rode `npm run logo -- "<logo.svg>"`: gera `src/data/logo.ts` com cada peça do SVG separada e lista as peças. Marque em `simbolo` os índices das peças do ícone, na ordem em que devem surgir (a primeira é a forma de fundo, desenhada em contorno e preenchida; as demais aparecem dentro dela). O resto entra como texto, letra a letra. Se o logo for só texto, deixe `simbolo: []`. `Encerramento.tsx` usa o logo no topo enquanto a marca é apresentada e, em `TEMPOS.encerramento.final` (fim da narração), tira os textos e leva o logo ao centro, maior, até o último frame. Use as cores do SVG; se o logo tiver gradiente, `<text>` ou `<image>`, o script avisa — peça um SVG com curvas e cores chapadas.
9. **Sem fundo musical (padrão).** O vídeo sai só com a narração: sem trilha e sem efeitos sonoros. Não rode `npm run trilha` e deixe `trilha: null` em `video.json`. Só se o usuário pedir música: `npm run trilha` gera um pad instrumental discreto (arpejo/pulsação opcionais em `src/data/trilha.json`).
10. **Render.** `npm run render` → `../Render/<nome>.mp4` (H.264 + AAC, faststart) e `../Render/<nome>.srt`. Sempre em partes (ver seção 7).
11. **Conferência e entrega.** Ver checklist (seção 8). Entregue MP4, SRT, o projeto editável e a lista de imagens com fonte e licença, com o crédito pronto para a legenda do post; ajustes posteriores → re-renderize só as partes afetadas.
12. **Legenda do post — padrão em todo vídeo.** Com o vídeo final conferido, leia [referencias/legenda-do-post.md](referencias/legenda-do-post.md), escreva a legenda da publicação, grave em `../Render/<nome>_legenda.txt` e mostre na mesma resposta da entrega, pronta para copiar.

## 3. Direção de arte

Tokens em `src/theme.ts` — nunca escreva cores ou tamanhos soltos dentro das cenas.

- **Fundo** `#050505`. **Texto** branco suave `#EDEDEA` / `#F5F5F2`.
- **Cinzas**: `cinza1 #B4B4B0` (auxiliar, ícones) · `cinza2 #7A7A77` (rótulos mono, setas) · `cinza3 #4A4A48` (linhas, bordas) · `cinza4 #262625` (separadores apagados) · `quadrado #CFCFCA`.
- **Destaque**: uma única cor (`CORES.destaque`), usada com parcimônia: o número que importa, o contorno tracejado do elemento-chave, o check de confirmação. `CORES.secundaria` só para o segundo grupo de uma comparação; quando a secundária coincidir com o destaque, o outro lado vira cinza.
- **Tipografia**: Inter (500/600) para títulos, valores e legendas; IBM Plex Mono (400/500) para cabeçalhos, datas, explicações e rótulos. Títulos semibold, sem letras gigantes. Cabeçalhos pequenos, caixa alta, espaçamento 0.1em, digitados letra a letra.
- **Grade de layout (1080 × 1920)**: margens de 96 px (largura útil 888). Cabeçalho da cena em y = 252; conteúdo a partir de y = 300; diagramas na região central e superior, até ~y = 1300. **Legenda** centralizada em y ≈ 1462 (~76% da altura), branca, Inter 600 40 px, até 2 linhas — acima da interface do Reels. Dentro dos diagramas, títulos e explicações alinhados à esquerda.
- **Elementos**: ícones de contorno fino (2,5 px), caixas com bordas delicadas (raio 14), setas discretas com ponta pequena, contornos tracejados (`9 7`) para destacar, pequenos quadrados em grade para representar quantidades (sempre com legenda "1 quadrado = …"), réguas finas sob os rótulos, notas de fonte/cálculo em mono pequeno no rodapé alinhado à direita.
- **Imagens reais** (fotos, logos, embalagens) entram em escala de cinza ou branco, com o mesmo acabamento: retratos em círculo com anel fino (`Retrato`), embalagens com contorno desenhado antes da imagem, logos com revelação da esquerda para a direita. Logo e fotos vêm do usuário ou da pesquisa do passo 3; o logo mantém a forma original. Se não houver imagem confiável, a marca entra como texto e a pessoa como ícone — nunca invente um símbolo nem gere por IA a foto de uma pessoa real.

## 4. Linguagem de animação

Cada animação ajuda a entender a história; nada entra "porque fica bonito".

- Elementos **se constroem enquanto são narrados**: linhas desenhadas progressivamente (`Traco`), quadrados surgindo em sequência (`Grade`), números revelados junto da representação, setas ligando causa e consequência.
- **Uma ideia em foco por vez**: o que já foi dito perde destaque (`apagar`, opacidade 0,3–0,5) quando a próxima informação entra.
- **Continuidade**: elementos se reorganizam para a próxima ideia (ex.: a caixa vira o primeiro quadrado da grade; um bloco sobe para comparar com o seguinte). Evite cortes secos entre cenas; use saída de 8 frames.
- **Ritmo**: movimentos controlados (bezier 0.33,0,0.2,1 para desenho; 0.16,1,0.3,1 para entradas), entradas de 10–16 frames, pequenas pausas para leitura. A virada da história pode ganhar mais movimento, mantendo a leitura confortável.
- **Tempos absolutos**: cenas e animações usam segundos da narração (`f(segundos)`), centralizados em `tempos.ts`. Não use `<Sequence>` para deslocar o tempo; `Cena` já controla início, fim e saída.

## 5. Desenho 3D e parallax

O 3D é **recurso de ênfase, não o visual do vídeo**. O padrão continua sendo o diagrama plano da seção 3: linhas finas, grades de quadrados, rótulos com régua. O 3D entra só nos momentos mais importantes — e é justamente a entrada dele que avisa o espectador de que aquilo importa. Se o vídeo inteiro gira, nada se destaca e o movimento vira enjoo.

**Quando usar:**

- O **objeto da história** sendo apresentado (a loja, o prédio, a embalagem, a máquina).
- A **virada**: o número que muda tudo, a comparação que fecha o argumento.
- O **salto de escala**: afastar a câmera para mostrar que aquilo é um entre muitos.

**Quando não usar** (fica 2D, sempre): quantidades em quadrados, listas e palavras numeradas, fluxos de etapas, interfaces e checkouts, linhas do tempo, retratos e logos, abertura e encerramento. Nada vira 3D só porque dá.

**Dose:** no máximo um terço das cenas, e raramente mais de três num vídeo de 1:00–1:40. Duas cenas 3D seguidas só quando forem o mesmo espaço contínuo (mesma câmera, objeto que permanece) — aí contam como um momento só. Nas cenas 2D, a câmera não existe: nada de `Mundo`, nada de `Palco`.

Quando a cena é 3D, ela é 3D de verdade: volumes em coordenadas do mundo projetados por uma câmera que deriva — nunca finja isso deslocando uma imagem plana.

**A projeção é axonométrica (paralela), não perspectiva.** Arestas paralelas do objeto continuam paralelas na tela; não há ponto de fuga nem horizonte. É por isso que a grade do chão pode ocupar o quadro inteiro, com losangos do mesmo tamanho em cima e embaixo. Em perspectiva o chão converge para o horizonte, sobe pelo quadro, passa por cima do objeto e dá agonia de ver — nenhum ajuste de câmera conserta isso, só trocar a projeção. Use `tipo: 'perspectiva'` apenas quando a cena pedir profundidade exagerada de propósito.

Motor em `src/camera.ts` e `src/components/Espaco3D.tsx`.

- **Mundo**: X para a direita, Y para cima, Z afastando-se da câmera. Unidades livres; mantenha uma escala coerente no vídeo inteiro (ex.: 1 andar = 18).
- **`<Mundo camera={...} movimento={1}>`** abre o espaço da cena e já desenha o próprio SVG (não precisa de `<Camada>` em volta). `movimento` 0 trava a câmera, 1 é a deriva padrão, acima de 1.6 enjoa.
- **Sinal de Z**: +Z **se afasta** da câmera. O lado visível de um objeto é o de z negativo. Desenhar o lado +Z como se fosse o da frente inverte a oclusão e o desenho fica do avesso sem parecer obviamente errado — confira sempre em qual lado estão as faces tampadas.
- **Teste da câmera**: projete `[0,0,-700]` e `[0,0,700]` no chão. O ponto perto da câmera tem de cair **mais embaixo** na tela. Se cair mais em cima, o sinal da inclinação está trocado e tudo vai ler como visto de baixo para cima.
- **Câmera** (`CAMERA_PADRAO`): `giro` de 26 a 34 graus e `inclinacao` de 18 a 24 dão a leitura da referência. Em axonometria o enquadramento é o `zoom` (não existe "chegar mais perto", só ampliar); para aproximar ou afastar dentro de uma cena, interpole `zoom` e passe o valor em `camera` — a deriva continua por cima.
- **Continuidade entre cenas**: exporte a câmera de uma cena (`export const CAMERA = ...`) e reaproveite nas seguintes. Mudar o enquadramento sem motivo quebra a sensação de um espaço único.
- **Peças**: `Volume` (caixa a partir do centro da base — prédio, cômodo, pacote), `Linha3D` (polilinha ou contorno, com `fechar`), `Aresta` (um segmento), `Face` (plano preenchido: com a cor do fundo oculta o que está atrás; com o destaque em opacidade ~0,15 acende uma face), `ChaoGrade` (piso em perspectiva — é ele que mais mostra o parallax).
- **Tudo se desenha progressivamente**: toda peça recebe `p` de 0 a 1, como o `Traco` 2D. O `Volume` desenha na ordem base, quinas, topo.
- **`Grupo`** desloca, gira e escala um objeto dentro do mundo sem mexer na câmera — para repetir o mesmo objeto em vários lotes ou girar uma peça.
- **Rótulos ancorados**: `Chamada3D` (linha fina com cotovelo até um título e uma explicação mono, ancorada numa peça; `alinhar="end"` joga o texto para a esquerda) e `Etiqueta3D` (texto solto num ponto do mundo). Como a âncora é 3D, o rótulo acompanha o objeto quando a câmera anda.
- **Recorte no plano próximo**: `recortar` já é aplicado na grade do chão. Sem ele, um ponto atrás da câmera projeta invertido e a linha cruza o quadro inteiro — se aparecer um X no topo do enquadramento, é isso.
- **Chão**: `ChaoGrade` é um trecho de piso em volta do objeto, não um plano infinito. Se a grade subir pelo quadro e passar acima do objeto, o desenho lê como se o espectador estivesse olhando de baixo para cima, de pescoço esticado — é o erro que mais estraga uma cena 3D, e quase sempre é o chão, não a inclinação da câmera.
- **Giro e faces**: `giro` baixo (16 a 22) deixa a câmera quase de lado e o topo do objeto aparece como uma faixa fina. Giro alto escancara o topo, e aí as faces largas (um capô, um para-brisa) viram abas soltas boiando sobre o objeto. Tampe só as faces que a câmera realmente vê de frente, e tampe com a cor do fundo: em arame puro o olho enxerga através da peça e a leitura vira gaiola.
- **Objetos orgânicos** (um carro, uma garrafa): não os monte com `Volume`. Desenhe a silhueta de perfil com `Linha3D` e extruda na largura, dando a cada vértice a própria meia-largura — é o afunilamento que separa um carro de um furgão. Recortes como caixa de roda entram no próprio perfil; sem eles a base vira uma reta que corta as rodas ao meio.
- **Legibilidade**: linha branca só no objeto em foco; vizinhos e contexto em `cinza3` e `cinza4`; destaque só no que a legenda está dizendo naquele momento. Repetição demais vira hachura — ao empilhar muitos módulos, desenhe apenas a laje de cada um, não a caixa inteira.

**Parallax em cenas que não são 3D**: `Palco` e `Plano z={...}` em `src/components/Parallax.tsx`. Mesma regra de dose — é para a cena plana que precisa de um empurrão de ênfase, não para todas. `z` 0 é o plano de foco, positivo vem para a frente, negativo recua. O texto que precisa ser lido fica entre 0 e 0,3; a legenda nunca entra num `Plano`.

## 6. Regras de conteúdo

- Preserve o roteiro integral e a ordem das falas.
- **Não invente números.** Mostre só os valores do roteiro. Se o roteiro arredondar, mostre a conta exata numa nota (ex.: "800 × US$ 40 = US$ 32.000 · valor aproximado no roteiro: cerca de US$ 30 mil").
- Representações conceituais (redes, fluxos, comparações) ficam sem quantidades inventadas.
- Checkout/formulários de exemplo usam só placeholders (`•••• ••••`), nunca dados reais.

## 7. Cuidados técnicos (aprendidos na prática)

- **Render sempre em partes** (`scripts/render-partes.sh`, 600 frames por parte, até 3 tentativas cada). Numa sessão única o Chrome trava o carregamento de fontes depois de ~2500 frames (`delayRender ... Loading font ... not cleared`). Partes já renderizadas são reaproveitadas: para ajustes, apague só as partes cujo intervalo de frames mudou (parte n = frames 600·n até 600·n + 599).
- **Fontes locais** com `@remotion/fonts` (`src/fontes.ts`, arquivos em `public/fonts/`). Não use `delayRender` manual nem fontes remotas. Os subconjuntos latinos não têm `≈` e `≠`; o fallback do sistema funciona.
- **Imagens** sempre com `<Img>` do Remotion (espera o carregamento). `<image>` dentro de SVG não espera e pode sair em branco.
- **Linhas tracejadas desenhadas progressivamente**: o `Traco` usa máscara para preservar o padrão do tracejado; prefira-o a `strokeDashoffset` direto.
- **Áudio** colocado pelo ffmpeg após juntar as partes: narração mono → estéreo, com limitador e silêncio até o fim do vídeo (`apad=whole_dur=<duração>`). Não use `apad` sem duração nem `-shortest` (cortam frames e geram falso "No space left on device"). Se houver trilha a pedido, ela entra × `volumeTrilha` (0,5) com `amix ... normalize=0`. Alvo final ≈ −13 LUFS, pico < −1 dBFS.
- **Node no Windows** não entende caminhos `/c/...` do Git Bash; use `C:/...` em scripts Node.
- Assets: copie para `public/img/` com nomes ASCII (`Cap'n McCain's.png` → `capn-mccains.png`).

## 8. Checklist antes de entregar

- [ ] `ffprobe`: 1080 × 1920, 30 fps, H.264 + AAC, contagem de frames = duração × 30.
- [ ] Stills de todas as cenas: nada cortado, nada sobreposto, margens de 96 px respeitadas, diagramas acima de ~1300 px.
- [ ] Legendas com no máximo 2 linhas, sincronizadas com a fala; SRT gerado do mesmo `legendas.json`.
- [ ] Logo e imagens pesquisados, cada pessoa confirmada pela legenda da fonte, e `imagens/creditos.txt` completo.
- [ ] Na entrega: imagens sem licença livre e marcas registradas avisadas, e crédito para a legenda do post.
- [ ] Legenda do post gravada e mostrada na entrega, só com fatos do roteiro, com a chamada final e os créditos das imagens.
- [ ] Números conferidos com o roteiro; arredondamentos explicados.
- [ ] Áudio: só a narração, sem fundo musical e sem SFX (salvo pedido do usuário).
- [ ] Aviso de IA legível no rodapé, do primeiro ao último frame.
- [ ] Barra de capítulos com o capítulo certo e o tempo restante batendo com a duração.
- [ ] 3D usado só nos momentos que importam: no máximo um terço das cenas, e cada uma justificável (objeto da história, virada, salto de escala).
- [ ] Cenas 3D: nenhuma linha cruzando o quadro, objeto em foco com mais contraste que os vizinhos, e rótulos sem sobrepor o objeto em nenhum momento da cena — confira começo, meio e fim, não só um still.
- [ ] Fechamento com o logo SVG animado, centralizado e visível até o último frame.
- [ ] Duração final entre 1:00 e 1:40, com a narração a 115%.
- [ ] Na entrega, diga o que não foi verificado (ex.: não assisti no celular).
