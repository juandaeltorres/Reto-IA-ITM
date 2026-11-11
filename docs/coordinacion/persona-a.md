# Coordinación · Persona A (Juan David)
> Solo la Persona A edita este archivo. `/avance` lo actualiza.

- **Estado:** LIBRE
- **Actualizado:** 2026-11-11 09:33
- **Uso de sesión (%):** 43 (semanal 16), reportado a las 09:24.
- **Fase actual:** F3 Construcción (mi parte entregada)
- **Trabajando en:** nada; `js/datos.js` y `js/logica.js` ya están subidos.
- **Archivos que estoy tocando:** ninguno
- **Terminé:** `js/datos.js` y `js/logica.js` completos según `docs/03` (incluye `buscarDuplicado` y `actualizarReporte`). **Verificación:** página de pruebas en Edge sin ventana, con localStorage real: 76 pruebas, 76 pasan. Cubre: crear válido, campos vacíos, largos, valores fuera de lista, fecha inválida/futura, posible duplicado, actualizar, filtros y orden, marcar devuelto dos veces, restaurar ejemplos y JSON dañado. Una falló al inicio (elementos basura en lo guardado pasaban a la lista) y se corrigió en `cargar()`. **No probado aún:** con la pantalla real (`ui.js`), ni recargando la página a mano.
- **Sigue:** esperar `ui.js` de B; en F4 probar el flujo completo en mi pantalla. Falta pegar el texto del reto en `docs/00`.
- **Documentos compartidos que cambié:** `docs/05` (órdenes de F3)
- **Necesito de la otra persona:** `/sincro` para traer `js/datos.js` y `js/logica.js` y probar `ui.js` con ellos. Notas de uso: los ids pueden llegar como texto (`obtenerReporte("3")` funciona); `fecha` debe ir como `AAAA-MM-DD` (lo que entrega `<input type="date">`); en `listarReportes` el estado es `"activo"` o `"devuelto"`.
