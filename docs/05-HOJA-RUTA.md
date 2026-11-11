# 05 · Hoja de ruta
> La edita quien dirige la fase (columna "Dirige"). Los minutos de la tabla son solo una referencia para 4 horas (220 de trabajo + 20 de colchón). **En la Fase 1 se reemplazan por el plan real** de la sección "Plan de tiempos".

| Fase | Dirige | Min | Modo | Persona A | Persona B | Entregable | Criterio de salida | Estado |
|---|---|---|---|---|---|---|---|---|
| F1 Análisis y ruta | A | 55 | PARALELO POR DOCUMENTOS (primero ambos leen el reto 5 min) | llena 00 y, al recibir las opciones de B, decide la ruta en 04 | llena 01 (opciones de solución, alcance y requisitos) y propone en `persona-b.md` el plan de tiempos de F2 a F6 | 00 y 01 completos; ruta decidida en 04; plan de tiempos copiado a esta hoja por A | reto entendido, MVP acordado, requisitos priorizados y F2 a F6 con hora de inicio y fin | HECHA 09:02 (pendiente menor: A pega el texto del reto en 00) |
| F2 Diseño | B | 15 | PARALELO | modelo de datos y contrato (03) | flujo de pantallas y esqueleto HTML/CSS | 03 congelado; esqueleto de pantalla | contrato congelado y aceptado por ambos | HECHA 09:27 |
| F3 Construcción | A | 75 | PARALELO | `datos.js` y `logica.js` | `index.html`, `estilos.css` y `ui.js` | cada módulo funciona por separado | cada módulo pasa sus pruebas con datos simulados | HECHA 10:04 |
| F4 Integración | B | 20 | UN SOLO PC (B integra; A no modifica archivos del proyecto) | prueba en su pantalla y anota los errores en su archivo de coordinación | une los módulos | flujo principal de punta a punta | la demo básica corre y los datos sobreviven a recargar | pendiente |
| F5 Verificación y pulido | A | 30 | PARALELO | pruebas de lógica y datos; corrige lo suyo | pruebas de UI y errores de entrada; corrige lo suyo | lista de pruebas pasadas; `/ejemplo` completos | los 3 ejemplos registrados y errores comunes cubiertos | pendiente |
| F6 Marca, entrega y demo | B | 15 | PARALELO | `README.md` y `EJEMPLOS_IA.md`; presenta datos y lógica en la demo | `06-MARCA.md` aplicada; presenta flujo e interfaz en la demo | entregable final | repositorio listo, demo ensayada | pendiente |

## Plan de tiempos (se llena en la F1)
- Hora real de inicio: 08:00  ·  Hora de cierre del evento: 12:00  ·  Minutos totales: 240
- Se programa hasta las 11:30; de 11:30 a 12:00 es colchón (D-008).
- Reglas: dejar 20 min de colchón; los últimos 30 min son solo para la demo y la entrega (sin funciones nuevas); la F3 es la fase más larga; si el reto es más complejo, se recortan requisitos S y C antes que tiempo de verificación (F5).

| Fase | Inicio | Fin | Min | Notas |
|---|---|---|---|---|
| F1 | 08:00 | 08:55 | 55 | |
| F2 | 08:55 | 09:10 | 15 | |
| F3 | 09:10 | 10:25 | 75 | 5 min menos que la propuesta de B |
| F4 | 10:25 | 10:45 | 20 | |
| F5 | 10:45 | 11:15 | 30 | 5 min menos que la propuesta de B |
| F6 | 11:15 | 11:30 | 15 | fin del tiempo para programar |
| Colchón | 11:30 | 12:00 | 30 | sin funciones nuevas |

Si al iniciar una fase vamos más de 10 min atrasados, el director propone qué recortar y lo registra en `04-DECISIONES.md`.

## Órdenes de la fase actual (las escribe quien dirige)
- **Fase:** F3 Construcción (09:28 a 10:25, plan 09:10 a 10:25)  ·  **Modo:** PARALELO (archivos distintos; el contrato de `docs/03` está congelado). Solo requisitos M (D-012).
- **Persona A:** escribir `js/datos.js` (`cargar`, `guardar`, `restaurarEjemplos`, semilla de 7 reportes) y `js/logica.js` (`CATEGORIAS`, `UBICACIONES`, `validarReporte`, `buscarDuplicado`, `crearReporte`, `actualizarReporte`, `listarReportes`, `obtenerReporte`, `marcarDevuelto`), tal cual `docs/03`. Archivos: solo `js/datos.js` y `js/logica.js`. Entregable: ambos subidos **a más tardar 09:55**, para que B pruebe con ellos. Verificación: probar cada función con datos simulados (crear válido, campos vacíos, fecha futura, valor fuera de lista, posible duplicado, marcar devuelto dos veces, JSON dañado, recargar) y anotar el resultado en `persona-a.md`.
- **Persona B:** escribir `js/ui.js` y ajustar `index.html` y `css/estilos.css`. Cargar los scripts en orden (`js/datos.js`, `js/logica.js`, `js/ui.js`). Flujo: formulario → `validarReporte` → `buscarDuplicado` (si hay parecido, preguntar: agregar nuevo o modificar el anterior) → `crearReporte` o `actualizarReporte`; lista con filtros y pestañas Activos/Resueltos (`listarReportes`); detalle (`obtenerReporte`); botón "Marcar devuelto" (`marcarDevuelto`); botón para recargar los datos de ejemplo (`restaurarEjemplos`); desplegables llenos desde `CATEGORIAS` y `UBICACIONES`. Archivos: solo `index.html`, `css/estilos.css` y `js/ui.js`. Entregable: pantalla completa subida a más tardar 10:20. Verificación: abrir `index.html` con doble clic (el esqueleto aún no se ha probado en navegador), hacer `/sincro` hacia las 09:55 para traer `datos.js` y `logica.js`, y recorrer el flujo de la demo. Sonnet es suficiente.

## Control de uso (se llena al cierre de cada fase)
| Cierre de | Uso de sesión A (%) | Uso de sesión B (%) | Decisión |
|---|---|---|---|
| F1 | 31 | 13 | Diferencia de 18 puntos (menos de 20): reparto sin cambios. Hay 2 restablecimientos; por ahora no se limita el uso. |
| F2 | 43 | 15 | Diferencia de 28 puntos (20 o más): lo pesado de F3 (`ui.js`, la interfaz) va a B, que tiene menos uso. Semanal: A 16, B 17. |
| F3 | 67 | 17 (dato de las 09:42) | Diferencia de 50 puntos: en F4 y F5 lo pesado (integrar y depurar la interfaz) va a B; A solo prueba y corrige lo suyo. Semanal: A 19, B 17. Quedan 2 restablecimientos. |
| F4 | | | |
| F5 | | | |

Regla: si una persona lleva 20 puntos o más que la otra, la tarea más pesada de la fase siguiente (construir o depurar interfaz) va a quien tenga menos. El reinicio gratis de Fable se usa solo cerca del tope. Fable y Opus, solo en tareas difíciles.

## Bitácora de cierres
- 2026-11-11 09:02 F1 cerrada, 7 min después del plan (08:55). Notas: 01 completo, ruta en D-007, tiempos en D-008 y en el plan. Queda pendiente pegar el texto del reto en 00 (A). Sigue F2, dirige B: `/director inicio F2`.
- 2026-11-11 09:27 F2 cerrada, 17 min después del plan (09:10). Notas: `docs/03` congelado (D-010, D-011); esqueleto `index.html` y `css/estilos.css` listo, sin probar en navegador. F3 conserva su fin a las 10:25 (58 min): solo requisitos M. Sigue F3, dirige A: `/director inicio F3`.
- 2026-11-11 10:04 F3 cerrada, 21 min antes del plan (10:25). Notas: `datos.js` y `logica.js` pasan 76 pruebas en Edge con localStorage real; `index.html` carga con los tres módulos, pinta la semilla y llena los desplegables; A recorrió el flujo de la demo en su pantalla y funcionó. Falta: pruebas de B sobre `ui.js` y entradas malas en pantalla (formulario vacío, fecha futura, pregunta de duplicado), que pasan a F4. Con el tiempo ganado, B decide al iniciar F4 si se suma algún requisito S. Sigue F4, dirige B: `/director inicio F4`.
