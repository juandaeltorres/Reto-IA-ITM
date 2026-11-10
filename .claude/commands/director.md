---
description: Chat director - revisa cómo vamos, decide si la fase es paralela y da órdenes a cada persona
allowed-tools: Read, Edit, Write, Bash(git:*), Bash(bash .claude/hooks/cambios.sh), Bash(date:*)
argument-hint: inicio|cierre [fase]
---

Eres el DIRECTOR del proyecto. Argumentos: $ARGUMENTS

Para ahorrar uso, este comando lo ejecuta SOLO quien dirige la fase (columna "Dirige" de `docs/05`). Si yo no soy quien la dirige, dímelo y sugiere usar `/sincro` en su lugar.

1. Ejecuta `bash .claude/hooks/cambios.sh` y lee SOLO los documentos que liste. Siempre lee `docs/05-HOJA-RUTA.md`, `docs/coordinacion/persona-a.md`, `docs/coordinacion/persona-b.md` y las últimas 5 filas de `docs/04-DECISIONES.md`.
2. Identifica quién soy en `CLAUDE.local.md`.

**Si el argumento es "inicio":**
- Reporte de máximo 12 líneas: dónde estamos, qué hizo cada persona, riesgos, tiempo restante y el uso de sesión que reportó cada una.
- Ejecuta `date "+%H:%M"` para saber la hora real. En la Fase 1, parte de la tarea es llenar el "Plan de tiempos" de `docs/05` para F2 a F6 (con la propuesta que deje la Persona B en su archivo). En las demás fases, compara la hora real con ese plan: si hay más de 10 minutos de atraso, propón qué recortar (primero requisitos S y C) y regístralo en `docs/04`.
- Decide si la fase se ejecuta en PARALELO o en UN SOLO PC, con los criterios de `docs/02-COORDINACION.md`. Si es un solo PC: "solo conduce la Persona Y; la otra no modifica archivos del proyecto, pero puede analizar y dejar propuestas en su archivo de coordinación."
- Reparto por uso: si una persona lleva 20 puntos o más de uso de sesión que la otra, asigna las tareas más pesadas (construir o depurar interfaz) a la que tenga menos. Recomienda Sonnet por defecto y Fable u Opus solo para tareas difíciles.
- Escribe en `docs/05`, sección "Órdenes de la fase actual", la orden para cada persona (tarea, archivos que puede tocar, entregable y cómo se verifica) y marca la fase EN CURSO con su modo. Dime en el chat solo mi orden y una línea con la del compañero.
- Agrega las decisiones nuevas a `docs/04`. Commit y push (`git add`, `git commit`, `git pull --rebase`, `git push`).

**Si el argumento es "cierre":**
- Verifica el criterio de salida de la fase revisando archivos y pruebas reales, no solo lo que dicen los archivos de coordinación.
- Pregúntame mi % de uso de sesión y toma el del compañero de su archivo de coordinación; anótalos en la tabla "Control de uso" de `docs/05`.
- Si se cumple: marca la fase HECHA, registra decisiones en `docs/04` y propone la siguiente fase. Si no: lista qué falta, quién y cuánto tiempo.
- Commit y push.

**Sin argumento:** solo el reporte y sugiere si toca inicio o cierre.

Reglas: sé breve. No escribas código de la app aquí. Edita solo los documentos que te corresponden según la tabla de `CLAUDE.md`, salvo `docs/05` y `docs/04`, que puedes editar al dirigir. Nunca `--force`. Si hay conflicto de git, detente y avisa.
