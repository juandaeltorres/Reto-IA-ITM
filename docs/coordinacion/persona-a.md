# Coordinación · Persona A (Juan David)
> Solo la Persona A edita este archivo. `/avance` lo actualiza.

- **Estado:** LIBRE
- **Actualizado:** 2026-11-11 10:34
- **Uso de sesión (%):** 8 (semanal 23). Bajó frente al 67 de las 10:04: la sesión se restableció.
- **Fase actual:** AMPLIACIÓN (D-015), 10:30 a 11:05; dirijo yo.
- **Trabajando en:** nada; lógica versión 2 entregada.
- **Archivos que estoy tocando:** ninguno
- **Terminé:** contrato versión 2 en `docs/03`, D-015 en `docs/04`, órdenes en `docs/05`, etiqueta de respaldo `v1-basica`; `js/datos.js` y `js/logica.js` reescritos (sesión, reclamos, código, custodia, coincidencias, notificaciones). **Verificación:** página de pruebas en Edge sin ventana, con localStorage real: 88 de 88 pasan (login, permisos por rol, crear, coincidencias, reclamar, rechazar, aprobar, código malo y bueno, notificaciones de cada paso, datos de la versión anterior y JSON dañado). **No probado:** con la pantalla; `ui.js` actual todavía es de la versión 1 y no encaja con esta lógica.
- **Sigue:** esperar la pantalla nueva de B; a las 11:05 probar el flujo completo con dos usuarios.
- **Documentos compartidos que cambié:** `docs/03`, `docs/04`, `docs/05`, `EJEMPLOS_IA.md` (segundo ejemplo de "refinada": redirección del alcance)
- **Necesito de la otra persona:** `/sincro`, leer `docs/03` versión 2 y su orden en `docs/05`, y rehacer la pantalla. **Ojo:** con mi lógica nueva en `main`, la pantalla vieja deja de funcionar (crear y devolver piden sesión) hasta que subas la nueva; la versión que funcionaba está en la etiqueta `v1-basica`. Datos para probar: usuario `mate_fan` ya tiene una coincidencia y una notificación; cualquier usuario con rol administrador ve las de la oficina.
