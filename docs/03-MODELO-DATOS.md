# 03 · Modelo de datos y contrato entre módulos
> Lo llena la Persona A. **Versión 2 (D-015, 10:30):** inicio de sesión, dos roles, reclamos con aprobación, código de verificación, lugar de custodia, coincidencias y notificaciones. La versión básica quedó guardada en la etiqueta de git `v1-basica`.

## Quién usa la app
Solo dos actores (se quitan portería y "estudiante que encontró"):
- **Administrador** = oficina de objetos perdidos. Registra los objetos **encontrados** que llegan a la oficina, ve todo, aprueba reclamos y entrega con código.
- **Usuario** = persona que extravió algo. Reporta objetos **perdidos**, ve solo sus reportes y los objetos encontrados que coinciden con ellos, y puede reclamarlos.

## Entidades
### Reporte
| Campo | Tipo | Obligatorio | Validación |
|---|---|---|---|
| id | número | sí (lo pone `logica.js`) | único; mayor id + 1 |
| tipo | texto | sí | `"perdido"` o `"encontrado"`. El Usuario solo puede crear `"perdido"` |
| nombre | texto | sí | 3 a 60 caracteres |
| categoria | texto | sí | uno de `CATEGORIAS` |
| descripcion | texto | sí | 5 a 300 caracteres |
| ubicacion | texto | sí | uno de `UBICACIONES` (dónde se perdió o se encontró) |
| fecha | texto `AAAA-MM-DD` | sí | fecha válida y no futura |
| contacto | texto | sí | alias ficticio, 2 a 40 caracteres (D-014) |
| telefono | texto | no | teléfono de contacto ficticio; si se escribe, 7 a 10 dígitos (se quitan espacios y guiones); vacío `""` si no hay (D-017) |
| foto | texto | no | imagen reducida como texto `data:image/...` (máximo 200 000 caracteres), o `""` si no hay (D-018). Se obtiene con `reducirFoto` |
| custodia | texto | solo si `tipo` es `"encontrado"` | uno de `CUSTODIAS`; en los perdidos va `""` |
| autor | texto | sí (lo pone `logica.js`) | usuario de la sesión que creó el reporte |
| estado | texto | sí (lo pone `logica.js`) | `"activo"` o `"devuelto"` |
| fechaResolucion | texto o `null` | no | fecha de hoy al marcar devuelto |
| descartadoPor | lista de textos | no (lo pone `logica.js`) | usuarios que dijeron "no es mío" (D-020); `[]` al crear |
| cerradoPor | texto | no (lo pone `logica.js`) | usuario que entregó el objeto o lo marcó como recuperado (D-024); el reclamo guarda además `aprobadoPor` |
| (tema) | texto | no | fuera del reporte: clave `campusRescue.tema` con "claro" u "oscuro" (D-025); la manejan `cargarTema()` y `guardarTema(tema)` de `datos.js` |
| sugeridoA | lista de textos | no (lo pone `logica.js`) | usuarios a los que la oficina les sugirió este objeto (D-019); `[]` al crear |
| reclamo | objeto o `null` | no (lo pone `logica.js`) | solo en encontrados: `{ usuario, fecha, estado, codigo }` |

`reclamo.estado` es `"pendiente"`, `"aprobado"` o `"rechazado"`. `reclamo.codigo` es `null` hasta que el Administrador aprueba; ahí se genera un código de 4 dígitos. **La pantalla del Administrador no debe mostrar el código**: lo ve solo el Usuario que reclamó y lo dice en la oficina.

### Notificación
| Campo | Tipo | Notas |
|---|---|---|
| id | número | único |
| para | texto | un usuario, o `"rol:administrador"` para la oficina |
| mensaje | texto | listo para mostrar |
| fecha | texto `AAAA-MM-DD HH:MM` | |
| leida | booleano | `false` al crearla |
| reporteId | número | reporte al que se refiere |

### Sesión
`{ usuario, rol }`. El usuario se guarda en minúsculas. La contraseña se pide pero **no se verifica ni se guarda**.

**Listas fijas** (constantes globales en `logica.js`):
- `ROLES`: `"usuario"`, `"administrador"`.
- `CATEGORIAS`: Tecnología, Ropa y accesorios, Bolsos y mochilas, Llaves, Cascos, Billeteras o carteras, Documentos, Otro.
- `UBICACIONES`: Biblioteca, Cafetería, Salones, Laboratorios, Zonas deportivas, Parqueadero, Portería, Otro.
- `CUSTODIAS`: Mostrador de la oficina, Estantería, Caja de seguridad, Otro.

## Reglas
- **Coincidencia:** un objeto encontrado y activo coincide con un Usuario si su `categoria` es igual a la de algún reporte perdido y activo de ese Usuario.
- **Qué ve el Usuario:** sus reportes (`listarMisReportes`) y sus coincidencias (`listarCoincidencias`, que también incluye los objetos que él reclamó). Nada más.
- **Qué ve el Administrador:** todo (`listarReportes`).
- **Reclamo:** Usuario reclama (pendiente) → Administrador aprueba (se genera el código) o rechaza → al entregar, el Administrador escribe el código que le dice el Usuario → devuelto. Un objeto solo admite un reclamo vigente a la vez; si se rechaza, se puede volver a reclamar.
- **Devolver:** un encontrado solo se marca devuelto con reclamo aprobado y código correcto. Un perdido lo cierra su autor ("ya lo recuperé") o el Administrador, sin código.
- **Posible duplicado (D-011):** mismo `autor`, `tipo`, `nombre`, `ubicacion` y `fecha` entre los activos. No se rechaza: la pantalla pregunta.
- **Notificaciones automáticas:**
  - Usuario crea un perdido → a la oficina: "Nuevo objeto perdido…". Si ya hay encontrados de esa categoría → al Usuario.
  - Administrador registra un encontrado → a cada Usuario con un perdido activo de esa categoría: "Apareció un objeto…".
  - Usuario reclama → a la oficina. Administrador aprueba (con el código), rechaza o entrega → al Usuario.

## Almacenamiento
| Clave de localStorage | Contenido |
|---|---|
| `campusRescue.sqlite` | **(D-027)** base SQLite completa (tablas `reportes` y `notificaciones`) guardada como texto base64. Reemplaza a las dos claves siguientes, que solo se leen una vez para migrar |
| `campusRescue.reportes` | (versión anterior) lista de reportes en JSON |
| `campusRescue.notificaciones` | (versión anterior) lista de notificaciones en JSON |
| `campusRescue.sesion` | sesión actual. **Va en sessionStorage, no en localStorage (D-017):** es propia de cada pestaña, sigue al recargar y se pierde al cerrar la pestaña. Permite tener una pestaña de Administrador y otra de Usuario a la vez, compartiendo los reportes |

Semilla (ficticia): 8 reportes (5 encontrados de la oficina y 3 perdidos de `matefan`, `motero` y `corredor`) y 2 notificaciones. Para probar rápido: entrar como usuario `matefan` muestra una coincidencia (la calculadora). Los reportes guardados con la versión anterior se completan solos al cargar (`autor`, `custodia`, `reclamo`).

## Contrato entre módulos
- Sin `import`/`export`: funciones globales. Orden en `index.html`: `js/datos.js`, `js/logica.js`, `js/ui.js`.
- Solo `datos.js` toca la base de datos y localStorage; `ui.js` solo llama a `logica.js` y a `restaurarEjemplos()`.
- **Sincronización entre pestañas:** `datos.js` revisa cada segundo si otra pestaña cambió los reportes o las notificaciones y, si es así, lanza el evento `storage` en la ventana. `ui.js` solo tiene que escuchar `window.addEventListener("storage", ...)` y repintar (ya lo hace). Los guardados propios no lo disparan.
- `logica.js` lee la sesión por dentro: **no hay que pasarle el usuario**. Sin sesión, las funciones que guardan devuelven el error "Debes iniciar sesión."
- "Resultado" = `{ ok, errores, reporte }` (`errores` es una lista de textos en español).

| Módulo | Función | Entrada | Salida | Errores o notas |
|---|---|---|---|---|
| datos.js | cuandoBaseLista(funcion, siFalla) | dos funciones | — | **D-028:** corre `funcion` cuando el motor SQLite ya cargó (o `siFalla` si no se pudo). La pantalla arranca con ella; antes de eso no se puede llamar a `cargar()` |
| datos.js | cargar() / guardar(lista) | — / lista | lista / — | siembra la semilla la primera vez; base dañada = lista vacía. **D-027:** internamente es SQLite (tabla `reportes`; las listas y el reclamo van como JSON en su columna); `guardar` devuelve `false` si no hubo espacio |
| datos.js | restaurarEjemplos() | — | lista | reemplaza reportes y notificaciones por la semilla (no cierra la sesión) |
| datos.js | cargarNotificaciones() / guardarNotificaciones(lista), cargarSesion() / guardarSesion(s) / borrarSesion() | | | internas de `logica.js`; `ui.js` no las usa |
| logica.js | ROLES, CATEGORIAS, UBICACIONES, CUSTODIAS | — | listas de textos | para los desplegables |
| logica.js | iniciarSesion(usuario, rol, clave) | tres textos | `{ ok, errores, sesion }` | usuario de 2 a 20 caracteres, rol de la lista, contraseña no vacía  **D-022:** el primer dato debe ser un correo institucional (`@correo.itm.edu.co` o `@itm.edu.co`); la sesión guarda como `usuario` solo las letras de la parte antes de la arroba (D-023). |
| logica.js | obtenerSesion() | — | `{ usuario, rol }` o `null` | para decidir qué pantalla mostrar al cargar |
| logica.js | cerrarSesion() | — | — | |
| logica.js | validarReporte(datos) | objeto con `tipo`, `nombre`, `categoria`, `descripcion`, `ubicacion`, `fecha`, `contacto`, `telefono`, `foto`, `custodia` | lista de mensajes | cada mensaje nombra su campo; `custodia` solo se exige en encontrados |
| logica.js | reducirFoto(archivo, alTerminar) | el archivo de un `<input type="file">` y una función | nada; al terminar llama `alTerminar({ ok, errores, foto })` | **asíncrona**. Reduce a 400 px. Sin archivo: `ok` con `foto` `""`. Si no es imagen: error. Poner `res.foto` en `datos.foto` antes de `crearReporte` |
| logica.js | buscarDuplicado(datos) | el mismo objeto | reporte parecido o `null` | solo entre los reportes del usuario en sesión |
| logica.js | crearReporte(datos) | el mismo objeto | Resultado | los de validar; "Como usuario solo puedes reportar objetos perdidos."; crea las notificaciones |
| logica.js | actualizarReporte(id, datos) | número y objeto | Resultado | no existe; devuelto; solo el autor o el Administrador |
| logica.js | listarReportes(filtros) | `{ estado, tipo, categoria, ubicacion }` | lista (todo) | **solo para la pantalla del Administrador** |
| logica.js | listarMisReportes(filtros) | igual | reportes del usuario en sesión | pantalla del Usuario |
| logica.js | listarCoincidencias(filtros) | igual | encontrados que coinciden con el usuario en sesión, más los que reclamó | pantalla del Usuario |
| logica.js | obtenerReporte(id) | número | reporte o `null` | |
| logica.js | sugerirCoincidencia(idEncontrado, idPerdido) | dos números | Resultado | solo Administrador (D-019). Le avisa al autor del perdido y agrega el encontrado a sus coincidencias (`sugeridoA`). Errores: objeto devuelto o inexistente, perdido no activo, "Ya le avisaste a … sobre este objeto." |
| logica.js | reclamarObjeto(id) | número | Resultado | solo Usuario; solo encontrados activos; "Ya reclamaste este objeto."; "Otra persona ya está reclamando este objeto." |
| logica.js | aprobarReclamo(id) | número | Resultado | solo Administrador; debe haber reclamo pendiente; genera el código |
| logica.js | rechazarReclamo(id) | número | Resultado | solo Administrador; reclamo pendiente, o aprobado para cancelarlo (D-020: anula el código) |
| logica.js | descartarCoincidencia(id) | número | Resultado | solo Usuario (D-020). "No es mío": lo quita de sus coincidencias; si tenía reclamo vigente, lo retira. Avisa a la oficina |
| logica.js | reabrirReporte(id) | número | Resultado | reabre un devuelto por error (D-020). Encontrado: solo Administrador, borra el reclamo. Perdido: su autor o el Administrador |
| logica.js | marcarDevuelto(id, codigo) | número y texto | Resultado | encontrado: solo Administrador, reclamo aprobado y "El código de verificación no coincide."; perdido: sin código |
| logica.js | listarNotificaciones() | — | lista del usuario en sesión (o de la oficina), de la más nueva a la más vieja | |
| logica.js | contarNotificacionesNuevas() | — | número de no leídas | para el contador de la campana |
| logica.js | marcarNotificacionesLeidas() | — | — | llamarla al abrir el panel de notificaciones |

`ui.js` es interno de la Persona B. Recomendación: tres pantallas dentro de `index.html` (login, Usuario, Administrador) como secciones que se muestran u ocultan según `obtenerSesion()`; así se abre con doble clic y los datos se comparten sin problema.

**Congelado:** SÍ (versión 2, 2026-11-11 10:30, D-015). Si cambia: registrar en `04-DECISIONES.md` y avisar en tu archivo de coordinación.
