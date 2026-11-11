# Ejemplos de trabajo con IA

## 1. Tarea delegada
- **Tarea:** construir el esqueleto visual de Campus Rescue (`index.html` y `css/estilos.css`), sin JavaScript, y después `js/ui.js`.
- **Instrucción:** formulario con sus campos y un `<p>` de error por campo, filtros con "Limpiar filtros", listas "activos" y "resueltos" separadas, y colores en variables CSS. Pedimos el plan y esperamos aprobación antes de escribir.
- **Entregó:** la lista de ids propuestos y, ya aprobado, `index.html` y `estilos.css` a 360 px. Después `ui.js` con el flujo completo: validación, pregunta de duplicado (D-011), filtros, detalle y "Marcar devuelto".
- **Estado:** sin probar con los datos reales todavía; falta `datos.js` y `logica.js` de la Persona A.

## 2. Resultado refinado o rechazado
- **Qué no nos convenció:** al definir el modelo de datos (`docs/03`), el agente propuso rechazar automáticamente un reporte duplicado (mismo tipo, nombre, ubicación y fecha entre los activos).
- **Por qué:** puede ser otro objeto igual; por ejemplo, se pierde un zapato y luego el otro sin que la persona lo note.
- **Cómo lo ajustamos:** pedimos que la app pregunte primero: "Ya tienes un reporte activo parecido. ¿Deseas agregar un reporte nuevo o modificar el anterior?".
- **Resultado:** el agente cambió el contrato: `validarReporte` ya no revisa duplicados y se agregaron `buscarDuplicado` y `actualizarReporte`. Quedó registrado como decisión D-011 en `docs/04`.

## 3. Verificación
- **Qué revisamos:** que `js/datos.js` y `js/logica.js` cumplan el contrato de `docs/03` (validaciones, duplicados, filtros, marcar devuelto y guardado).
- **Cómo lo probamos:** el PC no tenía Node, así que el agente armó una página con 76 pruebas y la ejecutó en Edge sin ventana, con el localStorage real. Casos: reporte válido, campos vacíos, textos muy largos, valores fuera de lista, fecha inválida o futura, posible duplicado, marcar devuelto dos veces y datos guardados dañados.
- **Resultado:** 75 pasaron y 1 falló: si lo guardado tenía elementos basura (`[null, 5, "x"]`), aparecían en la lista. Se corrigió en `cargar()` para descartarlos y, al repetir, pasaron las 76.
- **Pendiente:** falta probarlo con la pantalla real y recargando la página a mano (Fase 4).
