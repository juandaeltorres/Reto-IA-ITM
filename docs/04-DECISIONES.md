# 04 · Registro de decisiones
> Agrega filas al final y haz `/guardar` enseguida. Nunca borres filas: si algo cambia, agrega una decisión nueva que reemplace la anterior.

| ID | Fecha y hora | Decisión | Alternativas | Motivo | Quién |
|---|---|---|---|---|---|
| D-001 | preparación | Stack: HTML + CSS + JS puro | frameworks, backend | simplicidad y cero instalación | A y B |
| D-002 | preparación | Persistencia con localStorage | archivos, base de datos | lo permiten las reglas y es lo más simple | A y B |
| D-003 | preparación | Una sola rama `main`, con `pull --rebase` y archivos por dueño | ramas por persona | en 4 horas, las ramas separadas generan más conflictos que beneficios | A y B |
| D-004 | preparación | Un solo `/director` por fase (quien dirige) y la otra persona usa `/sincro` | que ambos ejecuten `/director` | duplica el gasto de uso sin aportar | A y B |
| D-005 | preparación | Control de uso de sesión al cierre de cada fase; lo pesado va a quien tenga más margen | reparto fijo | el gasto depende del reto y es impredecible | A y B |
| D-006 | preparación | Documento 01 (alcance) a Persona B; en F1 trabajan en paralelo por documentos | todo en A | reparto más equitativo de responsabilidad | A y B |
| D-007 | 11-nov, F1 | MVP = flujo exigido por el reto; roles, código de entrega y notificaciones solo si sobra tiempo | hacer todo desde el inicio | quedan 3 h 20 min | A y B |
| D-008 | 11-nov, F1 | Se programa hasta las 11:30; colchón de 11:30 a 12:00. Plan de tiempos de F2 a F6 en `docs/05` | cerrar F6 a las 11:40 (propuesta inicial de B) | límite de tiempo para programar | A |
| D-009 | 11-nov, F2 | `tipo` (perdido/encontrado) y `estado` (activo/devuelto) son campos separados; "En custodia" va como lugar de custodia (S) | tres estados mezclados de `docs/00` | evita duplicar combinaciones y simplifica filtros | B (A debe confirmar) |
| D-010 | 11-nov, F2 | A confirma D-009. `docs/03` congelado: una entidad `Reporte`, `ubicacion` como una sola lista de zonas (sin sedes), funciones globales sin `import`/`export` | campo sede + zona; módulos ES | sedes es S (RF-06); los módulos no cargan al abrir con doble clic | A |
| D-011 | 11-nov, F2 | Un posible duplicado no se rechaza: la app pregunta si se agrega un reporte nuevo o se modifica el anterior. Contrato: `validarReporte` ya no revisa duplicados; se agregan `buscarDuplicado` y `actualizarReporte` | rechazar el duplicado automáticamente | puede ser otro objeto igual (por ejemplo, el segundo zapato) | A |
| D-012 | 11-nov, cierre F2 | F2 terminó 17 min tarde; F3 mantiene su fin a las 10:25 (58 min). En F3 solo requisitos M (RF-01 a RF-04); los S (roles, custodia, código) quedan para después de F4 si sobra tiempo | alargar F3 y mover el resto del plan | proteger F5 (verificación, 20 % de la nota) y la entrega | B |
| D-013 | 11-nov, inicio F4 | F4 empieza a las 10:06 (19 min antes del plan) y conserva su fin a las 10:45. Si la integración queda limpia a las 10:20, B suma RF-05 (selector de rol) solo en la interfaz, con corte duro a las 10:40 | cerrar F4 antes y mover el adelanto a F5 | RF-05 no cambia el contrato; el adelanto da margen para un requisito S pequeño | B |
| D-014 | 11-nov, F4 | El alias de contacto pasa a ser obligatorio (2 a 40 caracteres), porque el reto lo marca como obligatorio en `docs/00`. Cambios: `validarReporte`, etiqueta en `index.html`, `docs/03` y `docs/01` | dejarlo opcional | lo exige el texto del reto | A (propuesta) y B (aplicado) |
