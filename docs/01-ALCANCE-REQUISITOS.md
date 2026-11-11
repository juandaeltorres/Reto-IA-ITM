# 01 · Alcance y requerimientos
> Lo llena la Persona B. **Actualizado a la versión 2 (D-015, ampliación de alcance, 10:30).** El contrato de datos está en `03-MODELO-DATOS.md`.

## Problema (1 o 2 frases)
En el campus, los objetos perdidos y encontrados no tienen un lugar único para reportarse, así que casi nunca regresan a su dueño. Campus Rescue centraliza los reportes, sugiere coincidencias y registra la entrega de cada objeto con un código de verificación.

## Usuario objetivo
Solo dos actores (D-015):
- **Usuario:** persona que extravió algo. Reporta objetos perdidos, ve solo sus reportes y las coincidencias, reclama y recibe notificaciones.
- **Administrador:** la oficina de objetos perdidos. Registra los objetos encontrados, ve todo, aprueba o rechaza reclamos y entrega con código.

## Opciones de solución
| Opción | Idea | Ventaja | Riesgo | Esfuerzo (1-5) |
|---|---|---|---|---|
| A | Solo lo M: reportar, listar/filtrar, marcar devuelto, localStorage | Seguro y rápido de terminar | Poco llamativo | 2 |
| B | A + sesión con dos roles, custodia, código, coincidencias y notificaciones | Completo y realista | Tiempo de verificación reducido | 4 |
| C | B + foto y evidencia de entrega | Muy completo | Demasiado para 4 horas | 5 |

**Elegida:** B (D-015, reemplaza a D-007 y D-012). Respaldo: la versión básica está en la etiqueta de git `v1-basica`.

## Alcance
**Dentro:**
- Inicio de sesión con usuario, rol y contraseña (no se verifica ni se guarda) y cierre de sesión.
- Usuario: reporta objetos perdidos, ve solo sus reportes y sus coincidencias, reclama un objeto, ve su código cuando se aprueba y marca "ya lo recuperé".
- Administrador: registra objetos encontrados con lugar de custodia, ve todo con filtros, aprueba o rechaza reclamos y entrega pidiendo el código (nunca lo ve).
- Reporte con tipo, nombre, categoría, descripción, ubicación, fecha y alias de contacto, todos obligatorios (D-014); activos y resueltos separados, con fecha de resolución.
- Notificaciones dentro de la app para ambos roles, con campana y contador.
- localStorage y datos de ejemplo ficticios.

**Fuera (no se hará):**
- Correos reales, verificación de contraseñas, backend.
- Foto reducida, evidencia de entrega, hora, nombre de quien encontró, varias sedes.
- Portería y "estudiante que encontró" como actores (D-015).

## Requisitos funcionales
Con D-015 todos los requisitos de la versión 2 pasan a obligatorios. "Hecho" = construido y probado con pruebas automáticas en Edge (A: 88 de lógica; B: 58 de pantalla); falta la prueba a mano con dos personas.

| ID | Requisito | Prioridad | Criterio de aceptación | Estado |
|---|---|---|---|---|
| RF-01 | Crear reporte con todos los campos; descripción, ubicación y alias de contacto obligatorios | M | Un campo vacío o inválido muestra el error junto al campo y no guarda | hecho |
| RF-02 | Listar reportes y filtrar por categoría, ubicación y tipo; ver detalle | M | Los filtros reducen la lista; el detalle muestra todos los campos | hecho |
| RF-03 | Marcar como devuelto con fecha de resolución; activos y resueltos separados | M | El reporte pasa a "Resueltos" con su fecha y sale de "Activos" | hecho |
| RF-04 | Guardar en localStorage y cargar datos de ejemplo ficticios | M | Tras recargar, los datos y la sesión siguen; la primera vez hay ejemplos | hecho |
| RF-05 | Inicio de sesión con usuario, rol y contraseña; pantalla de Usuario y de Administrador | M | Sin sesión solo se ve el login; cada rol ve solo lo suyo; la sesión sobrevive a recargar | hecho |
| RF-06 | Lugar de custodia (Mostrador de la oficina, Estantería, Caja de seguridad, Otro) en los objetos encontrados | M | Un encontrado sin custodia da error; se ve en el detalle | hecho |
| RF-07 | Código de verificación para la entrega | M | Con reclamo aprobado se genera un código de 4 dígitos; solo lo ve el Usuario que reclamó; el Administrador entrega solo si el código coincide | hecho |
| RF-08 | Coincidencias: un encontrado activo coincide con el Usuario si comparte categoría con un perdido activo suyo | M | El Usuario ve solo las coincidencias propias | hecho |
| RF-09 | Reclamo: el Usuario reclama, el Administrador aprueba o rechaza; tras rechazar se puede reclamar de nuevo | M | Un objeto admite un solo reclamo vigente; el estado se ve en ambas pantallas | hecho |
| RF-10 | Notificaciones internas con campana y contador para ambos roles | M | Se generan al crear, reclamar, aprobar, rechazar y entregar; al abrir el panel se marcan leídas | hecho |
| RF-11 | Foto reducida y evidencia de entrega | C | No se hará en esta versión | descartado |

## Requisitos no funcionales
- RNF-01 Persistencia: los datos y la sesión siguen ahí al recargar (localStorage).
- RNF-02 Errores de entrada: campos vacíos, textos fuera de rango, fechas futuras y valores fuera de lista muestran un mensaje claro junto al campo y la app no se rompe; un posible duplicado pregunta si se agrega uno nuevo o se modifica el anterior (D-011).
- RNF-03 Se abre con doble clic en `index.html`, sin instalar nada.
- RNF-04 Legible en portátil y en pantalla de 360 px de ancho; con la identidad del ITM (D-016) y contraste suficiente.

## Flujo principal para la demo
1. Entrar como Usuario (`mate_fan`) y reportar una mochila perdida.
2. Entrar como Administrador y registrar una mochila encontrada (con lugar de custodia); aparece una notificación para el Usuario.
3. Como Usuario, ver la coincidencia y reclamarla.
4. Como Administrador, aprobar el reclamo (no ve el código).
5. Como Usuario, ver el código; como Administrador, entregar con ese código y ver el objeto en "Resueltos" con su fecha.
6. Recargar y confirmar que los datos siguen.

## Riesgos
- La ampliación (D-015) dejó poco tiempo de verificación: se prioriza el flujo de la demo y se conserva `v1-basica` como respaldo.
- Fecha o ubicación mal escritas rompen los filtros: se usan listas desplegables.
- Pérdida de datos si se borra localStorage: el Administrador tiene un botón para restaurar los datos de ejemplo.
- La contraseña no se verifica: es solo una simulación de login para la demo; no usar datos reales.
