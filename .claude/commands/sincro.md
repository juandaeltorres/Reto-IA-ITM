---
description: Trae lo del compañero y dice qué documentos cambiaron
allowed-tools: Bash(bash .claude/hooks/cambios.sh), Read
---

Ejecuta `bash .claude/hooks/cambios.sh`.

- Si dice SIN CAMBIOS: responde solo "Sin cambios." y no leas nada más.
- Si lista documentos cambiados: léelos SOLO a ellos y resume en máximo 5 líneas qué cambió y si afecta mi trabajo actual.
- Si dice PRIMERA sincronización: lee lo que indica, en orden, y resume en máximo 8 líneas.
- Si avisa que no pudo sincronizar: detente y dímelo.
