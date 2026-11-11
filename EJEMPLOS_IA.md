# Ejemplos de trabajo con IA

## 1. Tarea delegada

## 2. Resultado refinado o rechazado
- **Qué no nos convenció:** al definir el modelo de datos (`docs/03`), el agente propuso rechazar automáticamente un reporte duplicado (mismo tipo, nombre, ubicación y fecha entre los activos).
- **Por qué:** puede ser otro objeto igual; por ejemplo, se pierde un zapato y luego el otro sin que la persona lo note.
- **Cómo lo ajustamos:** pedimos que la app pregunte primero: "Ya tienes un reporte activo parecido. ¿Deseas agregar un reporte nuevo o modificar el anterior?".
- **Resultado:** el agente cambió el contrato: `validarReporte` ya no revisa duplicados y se agregaron `buscarDuplicado` y `actualizarReporte`. Quedó registrado como decisión D-011 en `docs/04`.

## 3. Verificación
