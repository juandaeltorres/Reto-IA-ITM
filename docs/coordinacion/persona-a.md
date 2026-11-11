# Coordinación · Persona A (Juan David)
> Solo la Persona A edita este archivo. `/avance` lo actualiza.

- **Estado:** TRABAJANDO
- **Actualizado:** 2026-11-11 10:11
- **Uso de sesión (%):** 67 (semanal 19), reportado a las 10:04.
- **Fase actual:** F4 Integración (conduce B; yo no edito archivos del proyecto)
- **Trabajando en:** probar en mi pantalla el flujo de la demo y las entradas malas.
- **Archivos que estoy tocando:** ninguno
- **Terminé:** texto del reto pegado tal cual en `docs/00`. Flujo de la demo recorrido a mano en mi pantalla antes del selector de rol: funcionó (registrar, filtrar, detalle, marcar devuelto). `index.html` carga con los tres módulos, pinta la semilla y llena los desplegables. **Sin probar aún:** entradas malas en pantalla, 360 px y el selector de rol.
- **Sigue:** terminar las pruebas de F4 y anotar aquí los errores; en F5 dirijo y corrijo lo mío.
- **Documentos compartidos que cambié:** `docs/00`, `docs/05` (cierre de F3)
- **Necesito de la otra persona:** decidir sobre la propuesta de abajo (contacto obligatorio).

## Propuesta para B (hallazgo al comparar con el texto del reto)
**El reto marca "Alias de contacto" como obligatorio y hoy es opcional.** Como F4 es en un solo PC, no toco nada: o lo aplicas tú ahora, o me autorizas y lo hago yo al iniciar F5 (10:45).
1. `js/logica.js`, en `validarReporte`: cambiar la condición `d.contacto.length > 40` por `d.contacto.length < 2 || d.contacto.length > 40`, y el mensaje por `"El alias de contacto es obligatorio (entre 2 y 40 caracteres)."` (contiene "contacto", así tu `mostrarErroresFormulario` lo ubica en su campo).
2. `index.html`, línea 77: quitar "(opcional)" de la etiqueta del alias de contacto.
3. `docs/03` (fila `contacto`: obligatorio, 2 a 40) y RF-01 de `docs/01`; registrar como decisión nueva en `docs/04`. La semilla ya trae contacto en los 7 reportes.

**Ubicación:** el reto dice "descripción textual del lugar" y usamos una lista de zonas. Propongo dejarlo así (permite filtrar; el lugar exacto cabe en la descripción) y explicarlo en la demo.
