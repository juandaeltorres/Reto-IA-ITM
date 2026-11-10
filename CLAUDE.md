# CLAUDE.md — Reto Prompt & Solve (ITM + SoftServe)

Reglas fijas del proyecto. Son cortas a propósito: respétalas siempre.

## 1. Contexto
- Equipo de 2 estudiantes (ITM, Tecnología en Desarrollo de Software). Solo conocemos Java; NO somos expertos en web. Explica breve y claro.
- Competencia de 4 horas: app funcional hecha con agentes de IA. Entregables: app ejecutable, `README.md` (puesta en marcha) y `EJEMPLOS_IA.md` (tarea delegada, resultado refinado o rechazado, verificación con su resultado).
- La app debe tener un flujo principal completo y conservar los datos al recargar (localStorage).
- Idioma: respuestas, comentarios del código y commits en español.
- Quién soy: ver `CLAUDE.local.md` (Persona A o Persona B). Si no existe, pregúntalo y créalo con una línea: "Soy Persona A" o "Soy Persona B".

## 2. Principios
1. **Simplicidad:** HTML + CSS + JavaScript puro, sin frameworks ni backend. Lo más simple que funcione. No agregues nada que no se pidió.
2. **Ahorro de uso:** respuestas cortas, cambios mínimos, no leas lo que no cambió, una tarea por conversación (`/clear` al cambiar, `/compact` si crece). Si algo no está claro, UNA pregunta corta.
3. **Modularidad:** el trabajo va por fases con entregables. Cada fase se hace en paralelo solo si el director lo indica.
4. **Todo en Claude:** Claude Code + GitHub + VS Code.
5. **Automatización:** sincronizar y guardar con comandos, no a mano.

## 3. Protocolo de sincronización (obligatorio)
- Al iniciar sesión, un hook trae lo del compañero y lista qué documentos cambiaron. **Lee solo esos.** Si dice "SIN CAMBIOS", no releas los documentos.
- En sesiones largas, ejecuta `/sincro` antes de empezar una tarea nueva.
- Una sola rama: `main`. Siempre `pull --rebase` antes de `push`. Nunca `--force`.
- Cada persona edita solo su archivo de coordinación (`docs/coordinacion/persona-a.md` o `persona-b.md`) y los archivos de su rol.
- Si hay conflicto de git: detente y avisa. No lo resuelvas a ciegas.
- Al terminar un bloque de trabajo: `/avance`.
- Registro de decisiones: cuando el usuario y tú decidan algo que cambie el alcance, los datos o la estructura, o que descarte una alternativa, propónlo en una línea ("¿La registro en docs/04?"). Si confirma, agrégala al final de `docs/04` y haz `/guardar`. Si el usuario dice "decidimos X" (acuerdo hablado con su compañero), regístralo igual.
- Mantén al día tus documentos (los que te corresponden según la tabla): si tu trabajo cambia algo en ellos, actualízalos en ese momento, no al final. Si el cambio afecta un documento de la otra persona, déjalo como propuesta en tu archivo de coordinación.
- Un solo `/director` por fase: lo ejecuta quien dirige la fase (columna "Dirige" de `docs/05`) y deja las órdenes de ambos en `docs/05`. La otra persona solo hace `/sincro` y lee su orden.
- Fase en UN SOLO PC: solo quien conduce edita archivos del proyecto. La otra persona no los modifica, pero puede analizar en su propia sesión y dejar propuestas en su archivo de coordinación.
- Al cerrar cada fase, cada persona anota su % de uso de sesión (`/avance`). El director asigna lo más pesado de la fase siguiente a quien tenga más margen.
- Los Claude no se hablan entre sí; el canal es GitHub (ver `docs/02-COORDINACION.md`).

## 4. Documentos vivos (`docs/`)
| Documento | Para qué | Edita | Léelo cuando |
|---|---|---|---|
| 00-CONTEXTO | reto, reglas, restricciones | A | aparece en la lista de cambios |
| 01-ALCANCE-REQUISITOS | opciones, qué se hace y qué no | B | aparece en la lista de cambios |
| 02-COORDINACION | protocolo entre sesiones | nadie (estático) | dudas de coordinación |
| 03-MODELO-DATOS | datos y contrato entre módulos | A | vas a tocar datos o conectar módulos |
| 04-DECISIONES | registro de decisiones | cualquiera (solo agregar filas al final y guardar enseguida) | antes de decidir algo nuevo |
| 05-HOJA-RUTA | fases, estado, paralelo o no | quien dirige la fase | inicio y cierre de fase |
| 06-MARCA | nombre, colores, tono | B (solo en la Fase 6) | Fase 6 |
| coordinacion/persona-x | estado de cada persona | cada una el suyo | aparece en la lista de cambios |

## 5. Fases (detalle en `docs/05-HOJA-RUTA.md`)
F1 Análisis y ruta → F2 Diseño → F3 Construcción → F4 Integración → F5 Verificación y pulido → F6 Marca, entrega y demo.
En la F1 se planifican F2 a F6 con la hora real y el tiempo restante (sección "Plan de tiempos" de `docs/05`); en cada fase se compara la hora con ese plan.
El director (`/director`) decide en cada fase si se trabaja en paralelo o en UN SOLO PC. Si dice un solo PC, solo quien conduce edita archivos del proyecto; la otra persona puede analizar y dejar propuestas en su archivo de coordinación.

## 6. Archivos de la app y dueños
```
index.html         estructura (B)
css/estilos.css    estilos (B)
js/datos.js        localStorage (A)
js/logica.js       reglas y validaciones (A)
js/ui.js           pantalla, eventos, errores (B)
README.md          cómo ejecutar
EJEMPLOS_IA.md     los 3 ejemplos exigidos
```
Cada módulo expone funciones simples (contrato en `docs/03`); los demás solo las usan.

## 7. Verificación (vale 20 % de la nota)
Tras cada cambio importante: abrir `index.html`, probar el flujo principal, probar entradas malas (vacías, negativas, texto en vez de número, duplicados), recargar y confirmar que los datos siguen. Si falla: describir el error, corregir, volver a probar. Registrar lo relevante con `/ejemplo`.
No digas que algo "funciona" sin decir cómo lo probaste. Si no pudiste probarlo, dilo.

## 8. Comandos
- `/director inicio|cierre [fase]` → reporte, decide paralelo o un solo PC, da órdenes a cada persona (solo lo ejecuta quien dirige la fase; el otro usa `/sincro`).
- `/sincro` → trae lo del compañero y dice qué documentos cambiaron.
- `/avance [resumen]` → actualiza mi archivo de coordinación (incluye mi % de uso de sesión) y lo sube.
- `/guardar [mensaje]` → commit, pull --rebase y push.
- `/ejemplo delegada|refinada|verificacion` → anota el ejemplo en `EJEMPLOS_IA.md`.
- `/sos [problema o duda]` → asesor de ayuda: diagnostica y explica qué hacer. No edita ningún archivo.
