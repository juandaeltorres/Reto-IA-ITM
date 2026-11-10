---
description: Hace commit, sincroniza con el compañero y sube los cambios a GitHub
allowed-tools: Bash(git status:*), Bash(git add:*), Bash(git commit:*), Bash(git pull:*), Bash(git push:*), Bash(git diff:*), Bash(git branch:*)
---

Guarda mi trabajo en GitHub. Haz esto en orden y sin explicaciones largas:

1. `git status` y `git diff --stat` para ver qué cambió.
2. `git add` solo de los archivos que cambié.
3. `git commit` con un mensaje corto en español que describa el cambio. Si escribí un mensaje, úsalo: $ARGUMENTS
4. `git pull --rebase` para traer lo de mi compañero. Si hay conflicto, DETENTE y avísame.
5. `git push` a la rama actual. Nunca uses --force.

Al final responde en una sola línea: rama, mensaje del commit y si el push salió bien.
