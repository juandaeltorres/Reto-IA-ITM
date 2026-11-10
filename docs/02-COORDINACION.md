# 02 · Coordinación entre las dos sesiones de Claude
> Documento estático. Solo se edita si el protocolo cambia.

## Cómo se comunican
Las dos sesiones de Claude no se hablan entre sí. El canal es GitHub. Cada una deja su estado en un archivo y la otra lo lee solo cuando cambia.

## Archivos
- `docs/coordinacion/persona-a.md`: solo lo edita la Persona A (con `/avance`).
- `docs/coordinacion/persona-b.md`: solo lo edita la Persona B (con `/avance`).
- Al ser archivos separados, no chocan en git.

## Cómo sabe tu Claude qué cambió
- Al iniciar sesión, el hook `.claude/hooks/cambios.sh` hace `git pull --rebase`, compara el último commit que este PC vio (`.claude/ultimo-visto`, local) con el actual, ignora tus propios commits y lista los documentos que cambió tu compañero.
- Si dice "SIN CAMBIOS", no se relee nada. Eso ahorra uso.
- En sesiones largas, `/sincro` hace lo mismo.

## Quién edita qué
- Documentos 00 y 03: Persona A. Documentos 01 y 06: Persona B.
- Documento 04 (decisiones): cualquiera, solo agregando filas al final y guardando enseguida con `/guardar`.
- Documento 05 (hoja de ruta): quien dirige la fase (columna "Dirige").
- La otra persona propone cambios en su archivo de coordinación.

## Cuándo se puede trabajar en paralelo
Solo si se cumplen las tres:
1. Cada persona toca archivos distintos.
2. Ninguna tarea depende de lo que la otra está haciendo ahora.
3. El contrato de `03-MODELO-DATOS.md` está congelado (o la fase es la que lo define, con partes separadas).

Si falta alguna, el director declara la fase **UN SOLO PC**: solo quien conduce edita archivos del proyecto. La otra persona no los modifica, pero puede analizar en su propia sesión y dejar propuestas en su archivo de coordinación.

## Semáforo (campo Estado en cada archivo de persona)
- LIBRE: puedo recibir una tarea.
- TRABAJANDO: estoy en algo; ver "Archivos que estoy tocando".
- BLOQUEADO: necesito algo de la otra persona; ver "Necesito de la otra persona".

## Reparto del uso de los límites
- Cada persona tiene su propia cuenta, con su límite de 5 horas y su límite semanal.
- Lo que más gasta es construir y depurar código (sobre todo la interfaz) y ejecutar `/director`. Por eso solo lo ejecuta quien dirige la fase.
- Al cierre de cada fase se anota el uso de ambos en `docs/05` ("Control de uso"). Si una persona lleva 20 puntos o más que la otra, la tarea más pesada de la fase siguiente va a quien tenga menos.
- El reinicio gratis de Fable se usa solo cerca del tope. Fable y Opus se reservan para tareas difíciles; el resto, con Sonnet.

## Ritual
1. Inicio de fase: quien dirige la fase ejecuta `/director inicio` y deja las órdenes de ambos en `docs/05`. La otra persona ejecuta `/sincro` y lee su orden (así no se duplica el gasto).
2. Durante la fase: trabajar, `/avance` al cerrar cada bloque, `/sincro` antes de una tarea nueva.
3. Fin de fase: cada persona hace `/avance` e incluye su % de uso de sesión; después, quien dirige ejecuta `/director cierre`.
