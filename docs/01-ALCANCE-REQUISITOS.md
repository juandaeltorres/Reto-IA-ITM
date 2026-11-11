# 01 · Alcance y requerimientos
> Lo llena la Persona B en la Fase 1, mientras la Persona A llena el 00. Una pantalla, no una tesis. La Persona A decide la ruta con las opciones de aquí.

## Problema (1 o 2 frases)
En el campus, los objetos perdidos y encontrados no tienen un lugar único para reportarse, así que casi nunca regresan a su dueño. Campus Rescue centraliza los reportes y registra cuándo se devuelve cada objeto.

## Usuario objetivo
Estudiantes y personal del campus (reportan y consultan) y un administrador (custodia y marca las devoluciones).

## Opciones de solución
| Opción | Idea | Ventaja | Riesgo | Esfuerzo (1-5) |
|---|---|---|---|---|
| A | Solo lo M: reportar, listar/filtrar, marcar devuelto, localStorage | Seguro y rápido de terminar | Poco llamativo | 2 |
| B | A + lo S: roles, custodia, varias sedes, código de verificación | Más completo y realista | Puede no alcanzar el tiempo | 3 |
| C | B + lo C: foto, coincidencias, notificaciones | Muy completo | Demasiado para 4 horas | 5 |

**Elegida:** A como base, sumando lo S por orden si hay tiempo (registrar en `04-DECISIONES.md`).

## Alcance
**Dentro (MVP):**
- Crear reporte (perdido/encontrado) con tipo, nombre del objeto, categoría, descripción, ubicación (sede/zona), fecha, alias de contacto y estado. Descripción, ubicación y alias de contacto obligatorios (D-014).
- Listar, filtrar por categoría, ubicación y tipo, y ver detalle.
- Marcar como devuelto con fecha de resolución; activos y resueltos separados.
- localStorage y datos de ejemplo ficticios.

**Fuera (no se hará):**
- Correos reales, contraseñas, backend.

## Requisitos funcionales
| ID | Requisito | Prioridad (M/S/C) | Criterio de aceptación | Estado |
|---|---|---|---|---|
| RF-01 | Crear reporte con todos los campos; descripción y ubicación obligatorias | M | Sin descripción o ubicación, muestra error y no guarda | pendiente |
| RF-02 | Listar reportes y filtrar por categoría, ubicación y tipo; ver detalle | M | Los filtros reducen la lista; el detalle muestra todos los campos | pendiente |
| RF-03 | Marcar como devuelto con fecha de resolución; activos y resueltos separados | M | El reporte pasa a "Resueltos" con su fecha y sale de "Activos" | pendiente |
| RF-04 | Guardar en localStorage y cargar datos de ejemplo ficticios | M | Tras recargar, los datos siguen; la primera vez hay ejemplos | pendiente |
| RF-05 | Selector de rol: Administrador (ve todo y marca devuelto) y Usuario (crea y consulta) | S | Solo el Administrador ve el botón "Marcar devuelto" | pendiente |
| RF-06 | Lugar de custodia (Oficina de objetos perdidos, Portería, En manos de un estudiante, Otro), hora, nombre de quien reporta o encontró, varias sedes en perdidos | S | Los campos se guardan y se ven en el detalle | pendiente |
| RF-07 | Código de verificación para la entrega | S | Solo se marca devuelto si el código coincide | pendiente |
| RF-08 | Foto reducida, evidencia de entrega, coincidencias sugeridas y notificaciones internas aprobadas por el administrador | C | Si hay tiempo | pendiente |

M = imprescindible, S = si hay tiempo, C = opcional.

## Requisitos no funcionales
- RNF-01 Persistencia: los datos siguen ahí al recargar (localStorage).
- RNF-02 Errores de entrada: campos vacíos, negativos y texto en vez de número muestran un mensaje claro y la app no se rompe; un posible duplicado pregunta si se agrega uno nuevo o se modifica el anterior (D-011).
- RNF-03 Se abre con doble clic en `index.html`, sin instalar nada.
- RNF-04 Legible en pantalla de portátil.

## Flujo principal para la demo
1. Registrar una mochila encontrada (con descripción y ubicación).
2. Hallarla en la lista con los filtros de tipo, categoría y ubicación, y abrir su detalle.
3. Marcarla como devuelta y ver que pasa a "Resueltos" con su fecha; recargar y confirmar que sigue.

## Riesgos
- No alcanzar el tiempo para lo S: se recorta en orden C, luego S.
- Fecha o ubicación mal escritas rompen los filtros: usar listas desplegables.
- Pérdida de datos si se borra localStorage: dejar un botón para recargar los datos de ejemplo.
