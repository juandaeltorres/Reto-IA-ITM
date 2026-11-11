# 03 · Modelo de datos y contrato entre módulos
> Lo llena la Persona A en la Fase 2. Se congela al final de esa fase.

## Entidades
Una sola entidad: `Reporte`. `tipo` y `estado` son campos separados (D-009).

| Entidad | Campo | Tipo | Obligatorio | Validación |
|---|---|---|---|---|
| Reporte | id | número | sí (lo pone `logica.js`) | único; mayor id existente + 1 |
| | tipo | texto | sí | `"perdido"` o `"encontrado"` |
| | nombre | texto | sí | 3 a 60 caracteres, sin contar espacios de los extremos |
| | categoria | texto | sí | uno de `CATEGORIAS` |
| | descripcion | texto | sí | 5 a 300 caracteres |
| | ubicacion | texto | sí | uno de `UBICACIONES` |
| | fecha | texto `AAAA-MM-DD` | sí | fecha válida y no futura (día en que se perdió o encontró) |
| | contacto | texto | no | alias ficticio, máximo 40 caracteres; puede ir vacío `""` |
| | estado | texto | sí (lo pone `logica.js`) | `"activo"` al crear; `"devuelto"` al resolver |
| | fechaResolucion | texto `AAAA-MM-DD` o `null` | no | `null` mientras esté activo; fecha de hoy al marcar devuelto |

**Posible duplicado (D-011):** hay posible duplicado si ya existe un reporte **activo** con el mismo `tipo`, `nombre` (sin importar mayúsculas), `ubicacion` y `fecha`. **No se rechaza:** antes de guardar, la pantalla pregunta "Ya tienes un reporte activo parecido. ¿Deseas agregar un reporte nuevo o modificar el anterior?" (puede ser otro objeto, por ejemplo el segundo zapato). Según la respuesta, `ui.js` llama a `crearReporte` o a `actualizarReporte`.

**Listas fijas** (constantes globales en `logica.js`; `ui.js` las usa para llenar los desplegables):
- `CATEGORIAS`: Tecnología, Ropa y accesorios, Bolsos y mochilas, Llaves, Cascos, Billeteras o carteras, Documentos, Otro.
- `UBICACIONES`: Biblioteca, Cafetería, Salones, Laboratorios, Zonas deportivas, Parqueadero, Portería, Otro.

**Fuera del modelo por ahora (S, solo si sobra tiempo):** rol, lugar de custodia, hora, nombre de quien reporta, sedes, código de verificación. Si se agregan, serán campos nuevos opcionales y se registra en `docs/04`.

## Almacenamiento
- Clave de localStorage: `campusRescue.reportes`
- Formato: JSON con la lista completa de reportes. Ejemplo:
```json
[
  {
    "id": 1,
    "tipo": "encontrado",
    "nombre": "Mochila negra",
    "categoria": "Bolsos y mochilas",
    "descripcion": "Mochila negra con un llavero rojo y cuadernos adentro.",
    "ubicacion": "Biblioteca",
    "fecha": "2026-11-09",
    "contacto": "lector22",
    "estado": "activo",
    "fechaResolucion": null
  }
]
```
- Datos de ejemplo (semilla), todos ficticios. Se cargan solos la primera vez (cuando la clave no existe):

| id | tipo | nombre | categoria | descripcion | ubicacion | fecha | contacto | estado | fechaResolucion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | encontrado | Mochila negra | Bolsos y mochilas | Mochila negra con un llavero rojo y cuadernos adentro. | Biblioteca | 2026-11-09 | lector22 | activo | null |
| 2 | perdido | Calculadora científica | Tecnología | Calculadora gris con una calcomanía de estrella atrás. | Salones | 2026-11-10 | mate_fan | activo | null |
| 3 | encontrado | Llaves con llavero azul | Llaves | Tres llaves y un llavero azul en forma de balón. | Cafetería | 2026-11-10 | porteria1 | activo | null |
| 4 | perdido | Casco de moto rojo | Cascos | Casco rojo talla M con visor transparente. | Parqueadero | 2026-11-08 | motero07 | activo | null |
| 5 | encontrado | Carné estudiantil | Documentos | Carné a nombre de un estudiante ficticio de Sistemas. | Laboratorios | 2026-11-07 | lab_monitor | devuelto | 2026-11-09 |
| 6 | perdido | Buzo gris con capucha | Ropa y accesorios | Buzo gris talla L con un logo pequeño en el pecho. | Zonas deportivas | 2026-11-06 | corredor3 | devuelto | 2026-11-08 |
| 7 | encontrado | Billetera café | Billeteras o carteras | Billetera de cuero café, sin dinero, con una foto. | Portería | 2026-11-10 | porteria1 | activo | null |

## Contrato entre módulos
Reglas generales:
- Sin módulos de JavaScript (`import`/`export`): no funcionan al abrir con doble clic. Son funciones globales, y `index.html` carga los archivos en este orden: `js/datos.js`, `js/logica.js`, `js/ui.js`.
- Solo `datos.js` toca localStorage. `ui.js` solo llama a `logica.js` (y a `restaurarEjemplos()`).
- Ninguna función lanza excepciones a la pantalla: los errores vuelven como lista de mensajes en español, listos para mostrar.
- "Resultado" es un objeto `{ ok, errores, reporte }`: `ok` es `true` o `false`, `errores` es una lista de textos (vacía si `ok`) y `reporte` es el reporte guardado (o `null` si falló).

| Módulo | Función | Entrada | Salida | Errores |
|---|---|---|---|---|
| datos.js | cargar() | — | lista de reportes | si la clave no existe, guarda y devuelve la semilla; si el JSON está dañado, devuelve lista vacía |
| datos.js | guardar(lista) | lista de reportes | — | |
| datos.js | restaurarEjemplos() | — | lista (la semilla) | reemplaza todo lo guardado por la semilla |
| logica.js | CATEGORIAS, UBICACIONES | — | listas de textos | |
| logica.js | validarReporte(datos) | objeto con `tipo`, `nombre`, `categoria`, `descripcion`, `ubicacion`, `fecha`, `contacto` (textos del formulario) | lista de mensajes de error (vacía si todo está bien) | campo vacío, largo inválido, valor fuera de lista, fecha inválida o futura (ya **no** revisa duplicados) |
| logica.js | buscarDuplicado(datos) | el mismo objeto de `validarReporte` | el reporte activo parecido, o `null` si no hay | nunca falla. `ui.js` la llama **antes** de `crearReporte`, solo si `validarReporte` no dio errores |
| logica.js | crearReporte(datos) | el mismo objeto de `validarReporte` | Resultado | los de `validarReporte`; si falla, no guarda nada. Guarda aunque haya un parecido: preguntar es tarea de `ui.js` |
| logica.js | actualizarReporte(id, datos) | número y el mismo objeto de `validarReporte` | Resultado | los de `validarReporte`, "El reporte no existe" o "No se puede modificar un reporte devuelto". Conserva `id`, `estado` y `fechaResolucion` |
| logica.js | listarReportes(filtros) | objeto `{ estado, tipo, categoria, ubicacion }`; un campo vacío `""` o ausente significa "todos" | lista filtrada, del más reciente al más antiguo por `fecha` | nunca falla; sin coincidencias devuelve lista vacía |
| logica.js | obtenerReporte(id) | número | reporte o `null` | `null` si no existe |
| logica.js | marcarDevuelto(id) | número | Resultado | "El reporte no existe" o "El reporte ya estaba devuelto" |
| ui.js | iniciar() | — | — | se ejecuta al cargar la página: llena desplegables, conecta eventos y pinta la lista |
| ui.js | mostrarLista() | — | — | lee los filtros y la pestaña (Activos/Resueltos) y pinta con `listarReportes` |
| ui.js | mostrarDetalle(id) | número | — | si `obtenerReporte` da `null`, muestra un aviso |
| ui.js | mostrarErrores(errores) | lista de textos | — | lista vacía = borra los avisos |

Las funciones de `ui.js` son internas de la Persona B: puede cambiarlas sin avisar. Las de `datos.js` y `logica.js` son el contrato.

**Congelado:** SÍ (2026-11-11, F2; cambio D-011 a las 09:10: duplicados con pregunta). Si cambia después de congelarlo: registrar en `04-DECISIONES.md` y avisar en tu archivo de coordinación.
