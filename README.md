# video-explicativo-minimalista

Skill para Claude Code que produz vídeos explicativos verticais (Reels, TikTok, Shorts) em motion graphics minimalista, no estilo *data storytelling* editorial: fundo preto, infográficos animados com linhas finas, grades de quadrados, Inter + IBM Plex Mono e uma única cor de destaque. Feito com Remotion, React e TypeScript, sincronizado com uma narração (ex.: ElevenLabs).

## Conteúdo

- `SKILL.md` — instruções da skill (fluxo de produção, direção de arte, linguagem de animação, checklist).
- `template/` — projeto Remotion pronto para copiar (Remotion 4, React 19, TypeScript).
- `exemplos/airbnb/` — vídeo completo de referência, cena por cena.
- `referencias/padroes-de-cena.md` — componentes e padrões de cena.

## Instalação

Clone dentro da pasta de skills do Claude Code:

```bash
git clone https://github.com/<seu-usuario>/video-explicativo-minimalista ~/.claude/skills/video-explicativo-minimalista
```

Depois peça ao Claude algo como: "faça um vídeo explicativo minimalista com este roteiro".
