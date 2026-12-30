# Pesquisa de logo e imagens reais (padrão em todo vídeo)

Feita logo depois do roteiro aprovado e antes da prévia de 5 s, sem precisar que o usuário peça. O pedido do vídeo já inclui a autorização para baixar as imagens desta pesquisa. Se o usuário mandou uma imagem, a dele vale mais que a pesquisada; pesquise só o que faltar.

## O que procurar

Liste a partir do roteiro, com a cena em que cada item entra:

1. **Logo** de cada marca que é personagem da história (SVG de preferência).
2. **Retrato** de cada pessoa citada pelo nome.
3. **Prova da época**: site antigo, primeira loja, produto original, embalagem, documento. Costuma ser a imagem mais forte do vídeo.
4. **Lugar ou objeto** central, só se ajudar a entender a história.

De 3 a 8 imagens bastam. O diagrama continua sendo o visual principal; a imagem real entra onde o nome é dito.

## Onde procurar, nesta ordem

1. **Wikimedia Commons**: licença e autor na página do arquivo. Baixe por `https://commons.wikimedia.org/wiki/Special:FilePath/<arquivo>?width=2000`.
2. **Página de imprensa ou de marca** da própria empresa (logo e fotos oficiais, com as regras de uso).
3. **Internet Archive (Wayback Machine)** para sites antigos. Confira a data da captura e se a página é mesmo daquela empresa: o domínio pode ter tido outro dono ou estar estacionado. Baixe um arquivo de cada vez, com pausa; se vier erro 429, pare.
4. **Entrevistas e reportagens** com o nome da pessoa na legenda da foto.

Use um User-Agent genérico, sem nome, e-mail ou projeto do usuário. Site que recusa acesso automático (403) não se contorna: procure outra fonte.

## Regras

- **Identidade pela legenda, nunca pelo rosto.** Só use um retrato quando a página de origem disser quem é a pessoa. Em foto de grupo, só com a ordem dos nomes escrita.
- **Abra cada imagem antes de usar**: pessoa certa, nitidez suficiente, sem marca d'água. Imagem com marca d'água de banco de imagens não entra.
- **Licença livre primeiro.** Se só houver imagem sem licença informada, ela pode entrar, mas marcada em `creditos.txt` e avisada na entrega.
- **Logo é marca registrada**, mesmo quando o arquivo é livre. Mantenha a forma e as proporções; o vídeo só passa para branco e cinza. Avise o usuário e registre as regras da marca, se encontrar.
- **Não falsifique**: nada de alterar rosto, corpo ou cena, e nada de gerar por IA a foto de uma pessoa real. Só recorte e preto e branco.
- **Foto de outra época** não pode parecer ser da data da história. Em prova da época, ponha a data e a fonte em mono pequeno (ex.: "página de 2005 · Internet Archive").
- **Não achou?** Pessoa vira ícone de contorno com o nome; marca vira texto. Nunca invente um símbolo nem use a foto de alguém parecido. Diga na entrega o que ficou sem imagem.

## Tratamento

- Originais, sem mexer, em `<pasta do vídeo>/imagens/originais/`. Versões tratadas em `public/img/`, com nomes ASCII.
- **Retrato**: `npm run retrato -- "<foto>" <nome> <centroX> <topo> <lado>` recorta o quadrado (em pixels da foto original), passa para preto e branco e grava `public/img/<nome>.jpg` em 480 × 480. Deixe o rosto ocupar cerca de metade do quadro, com um respiro acima da cabeça.
- **Logo em SVG**: troque as cores por `#F5F5F2` (forma principal), `#B4B4B0` (sombra) e `#050505` (o que era branco dentro da forma). Ponha `width` e `height` no `<svg>`, senão o `<Img>` pode sair sem tamanho.
- **Site ou documento antigo**: só escala de cinza, em tamanho próximo do original. Não amplie muito uma imagem pequena.
- Registre tudo em `IMAGENS` e use `Retrato` e `Imagem` (com `revelar` nos logos).

## Onde usar

- Logo na abertura, no lugar do nome em texto, e de novo no momento em que a marca nasce.
- Retrato quando o nome é dito pela primeira vez (120–130 px, nome e papel ao lado). Depois ele substitui o ícone de pessoa sempre que aquela pessoa voltar. `cor={CORES.destaque}` no anel de quem está em foco.
- Prova da época dentro da janela, do cartão ou da caixa que o diagrama já desenha.

## Créditos

Grave `<pasta do vídeo>/imagens/creditos.txt` com, para cada imagem: o que é, link da página, autor, licença e o que foi alterado. Separe em **licença livre**, **marca registrada** e **sem licença informada**. Termine com o crédito pronto para a legenda do post (CC BY e CC BY-SA exigem autor, licença e aviso de edição).
