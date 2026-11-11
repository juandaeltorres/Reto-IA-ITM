# Coordinación · Persona A (Juan David)
> Solo la Persona A edita este archivo. `/avance` lo actualiza.

- **Estado:** LIBRE
- **Actualizado:** 2026-11-11 10:51
- **Uso de sesión (%):** 8 (semanal 23). Bajó frente al 67 de las 10:04: la sesión se restableció.
- **Fase actual:** AMPLIACIÓN (D-015), 10:30 a 11:05; dirijo yo.
- **Trabajando en:** nada; lógica versión 2 entregada.
- **Archivos que estoy tocando:** ninguno
- **Terminé:** contrato versión 2 en `docs/03`, D-015 en `docs/04`, órdenes en `docs/05`, etiqueta de respaldo `v1-basica`; `js/datos.js` y `js/logica.js` reescritos (sesión, reclamos, código, custodia, coincidencias, notificaciones). **Verificación:** página de pruebas en Edge sin ventana, con localStorage real: 88 de 88 pasan (login, permisos por rol, crear, coincidencias, reclamar, rechazar, aprobar, código malo y bueno, notificaciones de cada paso, datos de la versión anterior y JSON dañado). **No probado:** con la pantalla; `ui.js` actual todavía es de la versión 1 y no encaja con esta lógica.
- **Sigue:** esperar la pantalla nueva de B; a las 11:05 probar el flujo completo con dos usuarios.
- **Documentos compartidos que cambié:** `docs/03`, `docs/04`, `docs/05`, `EJEMPLOS_IA.md` (segundo ejemplo de "refinada": redirección del alcance)
- **Necesito de la otra persona:** `/sincro` y tres cambios en la pantalla. (0) **Foto (D-018):** agregar `<input type="file" accept="image/*" id="campo-foto">` (opcional); al enviar el formulario llamar `reducirFoto(el("campo-foto").files[0], function (res) { ... })` y, si `res.ok`, poner `datos.foto = res.foto` y seguir con validar, duplicado y guardar dentro de esa función (es asíncrona); si no, mostrar `res.errores`. En el detalle, si `reporte.foto` no está vacío, mostrar `<img src=reporte.foto>`. Si `crearReporte` devuelve el error de "sin espacio", mostrarlo como cualquier otro. Los otros dos (D-017): (1) **Teléfono:** agregar `campo-telefono` (opcional) al formulario, enviarlo como `telefono` en los datos y mostrarlo en el detalle; el error dice "El teléfono debe tener…", así que agrega `"telefono"` a `CAMPOS` en `ui.js` para que caiga junto a su campo. (2) **Sesión por pestaña:** ya está hecho en `datos.js`; sirve para abrir dos pestañas (Administrador y Usuario). Una pestaña no se entera sola de lo que hizo la otra: hay que recargarla, o puedes repintar con `window.addEventListener("storage", ...)`. Probé tu pantalla con un script en Edge: 57 de 57 pasan (login, entradas malas, duplicado, filtros, reclamo, código malo y bueno, recarga).
