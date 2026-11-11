# 05 · Hoja de ruta
> La edita quien dirige la fase (columna "Dirige"). Los minutos de la tabla son solo una referencia para 4 horas (220 de trabajo + 20 de colchón). **En la Fase 1 se reemplazan por el plan real** de la sección "Plan de tiempos".

| Fase | Dirige | Min | Modo | Persona A | Persona B | Entregable | Criterio de salida | Estado |
|---|---|---|---|---|---|---|---|---|
| F1 Análisis y ruta | A | 55 | PARALELO POR DOCUMENTOS (primero ambos leen el reto 5 min) | llena 00 y, al recibir las opciones de B, decide la ruta en 04 | llena 01 (opciones de solución, alcance y requisitos) y propone en `persona-b.md` el plan de tiempos de F2 a F6 | 00 y 01 completos; ruta decidida en 04; plan de tiempos copiado a esta hoja por A | reto entendido, MVP acordado, requisitos priorizados y F2 a F6 con hora de inicio y fin | HECHA 09:02 (pendiente menor: A pega el texto del reto en 00) |
| F2 Diseño | B | 15 | PARALELO | modelo de datos y contrato (03) | flujo de pantallas y esqueleto HTML/CSS | 03 congelado; esqueleto de pantalla | contrato congelado y aceptado por ambos | HECHA 09:27 |
| F3 Construcción | A | 75 | PARALELO | `datos.js` y `logica.js` | `index.html`, `estilos.css` y `ui.js` | cada módulo funciona por separado | cada módulo pasa sus pruebas con datos simulados | HECHA 10:04 |
| F4 Integración | B | 20 | UN SOLO PC (B integra; A no modifica archivos del proyecto) | prueba en su pantalla y anota los errores en su archivo de coordinación | une los módulos | flujo principal de punta a punta | la demo básica corre y los datos sobreviven a recargar | HECHA 11:05, junto con la ampliación (D-015) |
| F5 Verificación y pulido | A | 30 | PARALELO | pruebas de lógica y datos; corrige lo suyo | pruebas de UI y errores de entrada; corrige lo suyo | lista de pruebas pasadas; `/ejemplo` completos | los 3 ejemplos registrados y errores comunes cubiertos | HECHA 11:21 |
| F6 Marca, entrega y demo | B | 15 | PARALELO | `README.md` y `EJEMPLOS_IA.md`; presenta datos y lógica en la demo | `06-MARCA.md` aplicada; presenta flujo e interfaz en la demo | entregable final | repositorio listo, demo ensayada | EN CURSO desde 11:21: README y ejemplos al día; falta ensayar la demo a mano |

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
- **Fase:** AMPLIACIÓN (D-015), 10:30 a 11:05. Se reabre el alcance; dirige A. **Modo:** PARALELO (archivos distintos; contrato versión 2 en `docs/03`). Después: 11:05 a 11:20 integración y verificación; 11:20 a 11:30 README, ejemplos y marca; 11:30 a 12:00 colchón y ensayo de la demo. **Respaldo:** si a las 11:10 la versión nueva no corre de punta a punta, se entrega la etiqueta `v1-basica`.
- **Persona A:** reescribir `js/datos.js` y `js/logica.js` según `docs/03` versión 2 (sesión, reclamos, código, custodia, coincidencias, notificaciones). Archivos: solo esos dos y `docs/03`. Entregable: subidos a más tardar 10:50. Verificación: página de pruebas en Edge con localStorage real; resultado en `persona-a.md`.
- **Persona B:** rehacer `index.html`, `css/estilos.css` y `js/ui.js` con tres pantallas dentro de `index.html` (secciones que se muestran u ocultan según `obtenerSesion()`): (1) **Login**: usuario, rol y contraseña (no se verifica) → `iniciarSesion`. (2) **Usuario**: formulario de objeto perdido (tipo fijo "perdido"), "Mis reportes" (`listarMisReportes`), "Coincidencias" (`listarCoincidencias`) con botón "Reclamar" (`reclamarObjeto`), estado del reclamo y el código cuando esté aprobado, y "Ya lo recuperé" (`marcarDevuelto(id)`). (3) **Administrador**: formulario de objeto encontrado con lugar de custodia, lista completa con filtros y pestañas Activos/Resueltos (`listarReportes`), reclamos pendientes con "Aprobar" y "Rechazar", y "Entregar" pidiendo el código (`marcarDevuelto(id, codigo)`); **no mostrar el código al Administrador**. En ambas: campana con contador (`contarNotificacionesNuevas`), panel (`listarNotificaciones`, `marcarNotificacionesLeidas`) y "Cerrar sesión". Mientras llega la lógica nueva (10:50), avanzar con el HTML y el CSS. Entregable: a más tardar 11:05. Verificación: recorrer el flujo completo con dos usuarios y recargar. Actualizar `docs/01` con los requisitos nuevos.

## Control de uso (se llena al cierre de cada fase)
| Cierre de | Uso de sesión A (%) | Uso de sesión B (%) | Decisión |
|---|---|---|---|
| F1 | 31 | 13 | Diferencia de 18 puntos (menos de 20): reparto sin cambios. Hay 2 restablecimientos; por ahora no se limita el uso. |
| F2 | 43 | 15 | Diferencia de 28 puntos (20 o más): lo pesado de F3 (`ui.js`, la interfaz) va a B, que tiene menos uso. Semanal: A 16, B 17. |
| F3 | 67 | 17 (dato de las 09:42) | Diferencia de 50 puntos: en F4 y F5 lo pesado (integrar y depurar la interfaz) va a B; A solo prueba y corrige lo suyo. Semanal: A 19, B 17. Quedan 2 restablecimientos. |
| F4 | 8 (dato de las 10:34, tras restablecerse) | 17 (dato de las 09:42) | Sin reparto nuevo: quedaba solo la ampliación, en paralelo. Semanal A: 23. |
| F5 | no reportado | no reportado | Sin fase de construcción después: no aplica reparto. |

Regla: si una persona lleva 20 puntos o más que la otra, la tarea más pesada de la fase siguiente (construir o depurar interfaz) va a quien tenga menos. El reinicio gratis de Fable se usa solo cerca del tope. Fable y Opus, solo en tareas difíciles.

## Bitácora de cierres
- 2026-11-11 09:02 F1 cerrada, 7 min después del plan (08:55). Notas: 01 completo, ruta en D-007, tiempos en D-008 y en el plan. Queda pendiente pegar el texto del reto en 00 (A). Sigue F2, dirige B: `/director inicio F2`.
- 2026-11-11 09:27 F2 cerrada, 17 min después del plan (09:10). Notas: `docs/03` congelado (D-010, D-011); esqueleto `index.html` y `css/estilos.css` listo, sin probar en navegador. F3 conserva su fin a las 10:25 (58 min): solo requisitos M. Sigue F3, dirige A: `/director inicio F3`.
- 2026-11-11 10:04 F3 cerrada, 21 min antes del plan (10:25). Notas: `datos.js` y `logica.js` pasan 76 pruebas en Edge con localStorage real; `index.html` carga con los tres módulos, pinta la semilla y llena los desplegables; A recorrió el flujo de la demo en su pantalla y funcionó. Falta: pruebas de B sobre `ui.js` y entradas malas en pantalla (formulario vacío, fecha futura, pregunta de duplicado), que pasan a F4. Con el tiempo ganado, B decide al iniciar F4 si se suma algún requisito S. Sigue F4, dirige B: `/director inicio F4`.
- 2026-11-11 11:21 F4 y F5 cerradas junto con la ampliación (D-015 a D-020), 6 min después del plan (11:15). Notas: versión con roles, reclamos, código, foto, avisos y casos de error en `main`; 232 pruebas pasan en Edge sin ventana con localStorage real (pantalla 57, casos 33, aviso 17, foto 9, sincronización 6, lógica 110). No probado: recorrido a mano con dos pestañas en la versión final, aspecto visual y descarga para Excel. Respaldo: etiqueta `v1-basica`. Sigue F6 hasta 11:30 y luego solo ensayo de la demo, sin funciones nuevas.
