---
description: Registra mi avance y mi uso de sesión en mi archivo de coordinación y lo sube a GitHub
allowed-tools: Read, Edit, Write, Bash(git:*), Bash(date:*)
argument-hint: resumen corto del avance
---

Actualiza mi avance. Resumen que di: $ARGUMENTS

1. Mira en `CLAUDE.local.md` si soy Persona A o B. Mi archivo es `docs/coordinacion/persona-a.md` o `persona-b.md`.
2. Si no me has dicho mi % de uso de sesión en este mensaje, pregúntamelo en una línea y espera. Si digo que no lo sé, escribe "no reportado".
3. Reescribe el archivo con el mismo formato: Estado (LIBRE, TRABAJANDO o BLOQUEADO), fecha y hora (ejecuta `date "+%Y-%m-%d %H:%M"`), uso de sesión (%), fase, en qué trabajo, archivos que toco, qué terminé, qué sigue, documentos compartidos que cambié y qué necesito de la otra persona. Usa solo hechos de esta sesión. Máximo 12 líneas.
4. `git add` de mis cambios, `git commit` con mensaje corto en español, `git pull --rebase`, `git push`. Nunca `--force`. Si hay conflicto, detente y avísame.
5. Responde en una sola línea.
