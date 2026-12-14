# Campus Rescue

Aplicación web para reportar y recuperar **objetos perdidos y encontrados en el campus** del ITM. Hecha para el reto *Prompt & Solve* (ITM + SoftServe, 11-nov-2026) con agentes de IA.

Es HTML + CSS + JavaScript puro, sin frameworks ni servidor. Los datos viven en una base de datos SQL (SQLite, con la librería sql.js incluida en `js/lib/`) que corre dentro del navegador y se guarda en el propio navegador (localStorage). No hay que instalar nada: se abre `index.html` con doble clic.

## Puesta en marcha

1. Descarga o clona el repositorio:
   ```
   git clone https://github.com/juandaeltorres/Reto-IA-ITM.git
   ```
2. Abre `index.html` con **doble clic** (Edge, Chrome o Firefox).

No hay que instalar nada ni conectarse a internet.

## Cómo usarla

Al abrir la página aparece el inicio de sesión. Escribe un **correo institucional** (debe terminar en `@correo.itm.edu.co` o `@itm.edu.co`; cualquier otro se rechaza), elige un rol y escribe una contraseña cualquiera: **la contraseña no se verifica ni se guarda** (es una simulación para la demo).

| Rol | Qué puede hacer |
|---|---|
| **Usuario** (perdió algo) | Reportar objetos perdidos (con foto opcional), ver solo sus reportes y las coincidencias, reclamar un objeto o decir "No es mío", ver su código de verificación y marcar "Ya lo recuperé" |
| **Administrador** (oficina de objetos perdidos) | Registrar objetos encontrados con su lugar de custodia, ver todo con filtros, avisar a un usuario de una posible coincidencia, aprobar o rechazar reclamos, entregar pidiendo el código y descargar los reportes (Excel) |

Una **coincidencia** es un objeto encontrado de la misma categoría que algo que el usuario perdió, o uno que la oficina le sugirió con **Avisar a este usuario**.

### Si el objeto no corresponde
- El Usuario pulsa **No es mío**: el objeto sale de sus coincidencias y, si lo había reclamado, el reclamo se retira.
- El Administrador puede **Rechazar** un reclamo pendiente o **Cancelar reclamo** si ya lo había aprobado (el código deja de servir).
- Un reporte cerrado por error se recupera con **Reabrir (se cerró por error)** en su detalle.

Cuentas listas para probar (los datos de ejemplo ya las tienen):
- Usuario `matefan@correo.itm.edu.co`: tiene una coincidencia (la calculadora) y una notificación.
- Administrador: cualquier correo institucional con rol Administrador, por ejemplo `oficina@itm.edu.co`.

Dentro de la app, el nombre de usuario son solo las letras de la parte del correo que va antes de la arroba: `juantorres115566@correo.itm.edu.co` entra como `juantorres`. Si ya habías abierto la app antes, pulsa **Restaurar datos de ejemplo** para cargar los usuarios de ejemplo actuales.

### Flujo de la demo
1. Entra como Usuario (`matefan@correo.itm.edu.co`) y reporta una mochila perdida.
2. Entra como Administrador y registra una mochila encontrada con su lugar de custodia.
3. Como Usuario, abre la campana (hay una notificación), mira la coincidencia y pulsa **Reclamar este objeto**.
4. Como Administrador, abre **Reclamos** y pulsa **Aprobar**. El Administrador no ve el código.
5. Como Usuario, abre el objeto y copia tu **código de verificación** de 4 dígitos.
6. Como Administrador, abre el objeto, escribe el código y pulsa **Entregar**. El objeto pasa a **Reportes resueltos**, con su fecha, y se ve atenuado.
7. Recarga la página: los datos siguen.

Para ver a los dos roles a la vez, abre `index.html` en **dos pestañas**: la sesión es propia de cada pestaña y las listas se actualizan solas cuando la otra pestaña cambia algo.

### Datos de ejemplo
Se cargan solos la primera vez (12 reportes ficticios, 4 de ellos con foto, y 2 notificaciones). El Administrador tiene el botón **Restaurar datos de ejemplo**, que borra lo guardado y vuelve a empezar. Si ya abriste la página antes de esta versión, púlsalo para ver los reportes con foto (mochila azul, llaves, cuaderno y botella).

### Descargar los reportes
El Administrador tiene el botón **Descargar reportes (Excel)**: baja `reportes-objetos-perdidos.csv` con lo que muestran los filtros (tipo, objeto, categoría, descripción, ubicación, fecha, contacto y estado). Se abre con doble clic en Excel; no incluye las fotos.

## Modo oscuro
El botón redondo de abajo a la izquierda cambia entre modo claro y oscuro. La elección se recuerda en el navegador; la primera vez se usa la del sistema.

## Validaciones
Los campos vacíos, nombres o descripciones fuera de rango, fechas futuras, valores fuera de lista, alias de contacto vacío o teléfono inválido muestran un mensaje en rojo junto al campo y no guardan. Si ya tienes un reporte activo parecido, la app pregunta si agregas uno nuevo o modificas el anterior. Todos los datos son ficticios: **no escribas datos personales reales**.

## Estructura
```
index.html         pantallas (login, Usuario, Administrador)
css/estilos.css    estilos con la identidad del ITM
img/logo-itm.png   logo anterior (ya no se usa en la pantalla; el del encabezado es un vectorial dentro de index.html)
img/icono-itm.svg  ícono de la pestaña del navegador
js/fotos-ejemplo.js fotos de los datos de ejemplo
js/datos.js        base de datos SQLite (tablas reportes y notificaciones) y datos de ejemplo
js/lib/sql-asm.js  librería SQLite para el navegador (sql.js 1.16.0); no se edita
js/logica.js       reglas, validaciones, reclamos, coincidencias y notificaciones
js/ui.js           pantalla, eventos y mensajes de error
docs/              decisiones, modelo de datos y hoja de ruta del proyecto
EJEMPLOS_IA.md     ejemplos de trabajo con IA
```
El contrato entre los módulos está en `docs/03-MODELO-DATOS.md` y las decisiones del equipo en `docs/04-DECISIONES.md`.

## Versión básica
La primera versión (sin inicio de sesión, solo reportar, filtrar y marcar devuelto) quedó guardada en la etiqueta de git `v1-basica`. Para verla: `git checkout v1-basica`, y `git checkout main` para volver.

## Limitaciones
- La contraseña no se verifica y no hay servidor: cualquiera que abra la página puede entrar con cualquier rol. Es una simulación.
- Los datos viven en el navegador: otro navegador u otro equipo no los ve, y borrar los datos del sitio los elimina.
- No hay correos reales; las notificaciones son solo dentro de la app.
- La coincidencia automática solo compara la categoría; para lo demás está el aviso manual del Administrador.
- Las fotos se reducen a 400 px para que quepan en el navegador; si se llena el espacio, la app avisa y no guarda.
- Fuera de esta versión: evidencia de entrega.

## Equipo
Persona A (Juan David) y Persona B (Sara), Tecnología en Desarrollo de Software, ITM. Trabajo hecho con Claude Code, GitHub y VS Code.
