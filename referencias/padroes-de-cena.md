# Padrões de cena

Componentes em `template/src/components/`. Implementações completas em `exemplos/airbnb/scenes/` (o arquivo de cada exemplo está indicado). Coordenadas em px de 1080 × 1920; tempos em segundos da narração.

## Componentes base

| Componente | Arquivo | Uso |
|---|---|---|
| `Cena` | Base.tsx | Envolve cada cena: aparece entre `inicio` e `fim` (segundos) e sai com fade de 8 frames. |
| `Camada` | Base.tsx | SVG do tamanho do quadro para linhas, ícones, grades e contornos. |
| `Txt` | Base.tsx | Texto absoluto com entrada (fade + leve subida). `tipo` = token de `TIPO`. |
| `Rotulo` | Base.tsx | Título + explicação mono + régua fina: o "cabeçalho de bloco" da referência. |
| `LinhaH` | Base.tsx | Linha horizontal (sólida ou tracejada) desenhada da esquerda para a direita. |
| `Grade` | Base.tsx | Quadrados que surgem em sequência; `corNova` + `trocaEm` acendem em onda; `deBaixo` empilha para cima. |
| `Traco` | Desenho.tsx | Qualquer caminho SVG desenhado progressivamente; `tracejado` preserva o padrão. |
| `caminhoRetangulo` | Desenho.tsx | Retângulo arredondado como caminho (cartões, contornos de destaque). |
| `PontaSeta` | Desenho.tsx | Ponta de seta discreta para conectores verticais. |
| `Icone` | Icones.tsx | Ícones de contorno (pessoa, casa, predio, hotel, conta, cartao, navegador, lampada, check, cadeado, caixa, urna, grafico). Novo ícone = novos caminhos em `ICONES`. |
| `Imagem` | Imagens.tsx | Asset com entrada; `revelar` faz a revelação da esquerda para a direita (logos). |
| `Retrato` | Imagens.tsx | Foto em círculo com anel fino desenhado (personagens reais). |
| `Cabecalho` | Textos.tsx | Cabeçalho mono em caixa alta, digitado letra a letra, em y = 252. |
| `Legendas` | Textos.tsx | Camada global: mostra a fala ativa de `legendas.json`. |

Helpers de `anim.ts`: `f(s)` segundos → frames · `progresso(frame, a, b)` 0→1 com easing · `entrada(frame, a)` · `apagar(frame, a, para)` perde destaque · `mover(frame, a, b, de, para)`.

## Padrões de diagrama

**Abertura com marca e gancho** (`Abertura.tsx`). Cabeçalho "TEMA · ANO" → logo (revelação) com duas linhas mono ao lado → conector tracejado em cotovelo até o objeto da história desenhado em linhas → contorno tracejado de destaque → frase curta do gancho com régua e rótulo mono. Deixe os elementos posicionados para a cena seguinte reaproveitar.

**Quantidade em quadrados** (`Numeros.tsx`). `Rotulo` "Título · 1 quadrado = N" → `Grade` (ex.: 40 quadrados, 10 colunas, 30 px, gap 8) surgindo enquanto o número é falado → valor à direita da grade. Valores derivados entram em blocos abaixo; o resultado final acende a grade com a cor de destaque. Conta exata no rodapé mono, alinhada à direita, sobre uma `LinhaH`.

**Transformação objeto → dado** (`Numeros.tsx`). Um retângulo interpola posição e tamanho da face do objeto até o primeiro quadrado da grade; o objeto sai enquanto a grade nasce.

**Antes e depois / reorganização** (`Numeros.tsx`, "Hoje"). Blocos antigos saem (`apagar(..., 0)`), o bloco de referência sobe (`mover`) e um conector tracejado liga ao novo valor, com contorno na cor de comparação.

**Personagens e contexto** (`AntesDisso.tsx`). `Retrato` + nome (`item`) + papel (mono) → conectores convergindo para um cartão do lugar ou da situação → cartões menores lado a lado com mini-visualizações (linha que não sobe, colunas de blocos que crescem com `deBaixo`). Problemas sem valores inventados.

**Conversa → ideia → produto** (`Eleicoes.tsx`). Retratos + lâmpada (destaque) → duas grades "falando" que acendem quando cada nome é dito → a conversa recua e uma seta na cor de destaque desce até os produtos → contorno desenhado e depois a imagem real → lista numerada (01, 02, 03) com o item-chave em destaque e um contorno tracejado com etiqueta mono sobre a borda.

**Relação improvável** (`Persistencia.tsx`). Dois ícones em lados opostos ligados por linha tracejada com "?" num círculo; na negação, o "?" vira "≠". Em seguida, a palavra-conceito grande (`palavra`) com sublinhado tracejado em destaque e explicação mono.

**Conexão com quem decide** (`Persistencia.tsx`, Y Combinator). Retratos pequenos → seta tracejada → cartão com nome da instituição + ação em mono → check na cor de destaque no momento da decisão.

**Uma palavra por vez** (`Compram.tsx`). O conceito antigo é riscado e recua; entram palavras grandes numeradas (01–03) separadas por réguas apagadas; a palavra ativa fica branca e o número em destaque, as anteriores caem para 50%.

**Rede / plataforma** (`Crescimento.tsx`). Casa central → linhas finas para pequenas casas em duas órbitas, surgindo alternando lados → o centro vira um cartão tracejado "Marca · plataforma" → nota mono em destaque ("hotéis próprios: nenhum").

**Comparação em duas colunas** (`Crescimento.tsx`, `Comparacao`). Divisor vertical em x = 540; cada coluna com ícone, título, explicação mono e uma `Grade` (cinza × destaque); a coluna anterior perde destaque quando a segunda entra.

**Fluxo de etapas** (`Pagamento.tsx`). Cartões verticais (620 × 104, passo 144) ligados por setas tracejadas: Ideia → Interesse → Compra → Pagamento. Desvio lateral tracejado terminando em "×" para o caminho que falha ("quase vende"). A etapa-chave ganha contorno tracejado em destaque e as anteriores recuam.

**Interface simplificada** (`Pagamento.tsx`, `Checkout`). Cartão com título e marca, poucos campos com placeholders digitados, botão branco que aperta → "Processando" com barra de progresso → "Pagamento aprovado" na cor de destaque, e confirmação com check abaixo, cada passo no momento da fala.

**Fechamento com logo animado** (`template/src/scenes/Encerramento.tsx` + `LogoAnimado.tsx`). Logo oficial em SVG importado com `npm run logo` → o contorno da forma de fundo do símbolo se desenha → ela se preenche com um leve "pulo" → as peças internas do símbolo surgem → o texto do logo sobe letra a letra, da esquerda para a direita. Abaixo: régua → benefícios em mono → chamada final num contorno tracejado em destaque com seta, "respirando". No fim da narração, os textos saem e o logo vai para o centro, maior, com uma régua curta em destaque e o slogan em mono, até o último frame. Sem SVG, o nome entra como texto em `marca`.

**Etapas dentro de uma cena** (`Fase` em `Fases.tsx`). Agrupa os elementos de uma etapa: `recua` tira o destaque quando a próxima ideia entra, `sai` remove a etapa antes do fim da cena para dar lugar à seguinte. `Xis` (× desenhado) e `SetaCima` (crescimento) completam os sinais simples.
