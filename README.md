# video-explicativo-minimalista

Skill para Claude Code que produz vídeos explicativos verticais (Reels, TikTok, Shorts) em motion graphics minimalista, no estilo *data storytelling* editorial: fundo preto, infográficos animados com linhas finas, grades de quadrados, Inter + IBM Plex Mono e uma única cor de destaque. Feito com Remotion, React e TypeScript, sincronizado com uma narração (ex.: ElevenLabs).

## Conteúdo

- `SKILL.md` — instruções da skill (fluxo de produção, direção de arte, linguagem de animação, checklist).
- `template/` — projeto Remotion pronto para copiar (Remotion 4, React 19, TypeScript).
- `exemplos/airbnb/` — vídeo completo de referência, cena por cena.
- `exemplos/predios/` — vídeo curto de referência do motor 3D/parallax (prédios na cidade, 10 s, sem locução).
- `referencias/padroes-de-cena.md` — componentes e padrões de cena.
- `referencias/pesquisa-de-imagens.md` — pesquisa padrão de logo e imagens reais, com fontes, licenças e créditos.
- `referencias/legenda-do-post.md` — legenda da publicação, escrita ao fim de todo vídeo.

## Instalação

Clone dentro da pasta de skills do Claude Code:

```bash
git clone https://github.com/Sidney-dsg/video-explicativo-minimalista ~/.claude/skills/video-explicativo-minimalista
```

Depois peça ao Claude algo como: "faça um vídeo explicativo minimalista com este roteiro".
