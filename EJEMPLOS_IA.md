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

### Refinado 2: redirección del alcance (la app quedaba muy básica)
- **Qué no nos convenció:** la versión que funcionaba (reportar, filtrar, marcar devuelto y un selector de rol) nos pareció muy básica: el administrador solo servía para un botón y no había reclamos.
- **Por qué:** al preguntarle al agente por las reclamaciones y el papel del administrador, respondió que no existían y que la lógica ni siquiera revisaba el rol. Él recomendó no ampliar por el tiempo (quedaban 60 min); decidimos ampliar de todos modos.
- **Cómo lo redirigimos:** pedimos login, pantalla de usuario y de administrador, solo dos actores (oficina y quien extravió algo), que el usuario vea solo lo que coincide con lo suyo, reclamos que aprueba el administrador, código de verificación, lugar de custodia y notificaciones.
- **Resultado:** el agente guardó la versión básica en la etiqueta `v1-basica` como respaldo, reescribió el contrato (`docs/03` versión 2, decisión D-015) y la lógica, con 88 de 88 pruebas pasando. La pantalla nueva estaba pendiente al anotar esto.

## 3. Verificación
- **Qué revisamos:** que `js/datos.js` y `js/logica.js` cumplan el contrato de `docs/03` (validaciones, duplicados, filtros, marcar devuelto y guardado).
- **Cómo lo probamos:** el PC no tenía Node, así que el agente armó una página con 76 pruebas y la ejecutó en Edge sin ventana, con el localStorage real. Casos: reporte válido, campos vacíos, textos muy largos, valores fuera de lista, fecha inválida o futura, posible duplicado, marcar devuelto dos veces y datos guardados dañados.
- **Resultado:** 75 pasaron y 1 falló: si lo guardado tenía elementos basura (`[null, 5, "x"]`), aparecían en la lista. Se corrigió en `cargar()` para descartarlos y, al repetir, pasaron las 76.
- **Pendiente:** falta probarlo con la pantalla real y recargando la página a mano (Fase 4).

### Verificación 2: la pantalla (`js/ui.js`) con los módulos reales
- **Qué revisamos:** que `ui.js` funcione con `datos.js` y `logica.js` reales: formulario, validaciones, duplicados, filtros, detalle, marcar devuelto y datos al recargar.
- **Cómo lo probamos:** una copia de `index.html` con un script que escribe en los campos, envía el formulario y hace clic en los botones, en Edge sin ventana y con localStorage real. Para la recarga se cerró y se volvió a abrir Edge con el mismo perfil.
- **Resultado:** 50 pruebas pasaron (campos vacíos, nombre de 2 y de 61 caracteres, fecha futura, valores fuera de lista, HTML en el nombre, los tres botones del duplicado, recarga y JSON dañado). La primera ejecución falló porque la prueba corría antes de que `ui.js` llenara los desplegables; se corrigió la prueba, no la app.
- **Pendiente:** el aspecto visual a 360 px y el uso real con mouse y teclado se revisan a mano.
