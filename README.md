# Campus Rescue

Aplicación web para reportar y recuperar **objetos perdidos y encontrados en el campus** del ITM. Hecha para el reto *Prompt & Solve* (ITM + SoftServe, 11-nov-2026) con agentes de IA.

Es HTML + CSS + JavaScript puro, sin frameworks ni servidor. Los datos se guardan en el navegador (localStorage).

## Puesta en marcha

1. Descarga o clona el repositorio:
   ```
   git clone https://github.com/tojuanchot-bit/Reto-IA-ITM.git
   ```
2. Abre `index.html` con **doble clic** (Edge, Chrome o Firefox).

No hay que instalar nada ni conectarse a internet.

## Cómo usarla

Al abrir la página aparece el inicio de sesión. Escribe cualquier usuario (2 a 20 caracteres), elige un rol y escribe una contraseña cualquiera: **la contraseña no se verifica ni se guarda** (es una simulación para la demo).

| Rol | Qué puede hacer |
|---|---|
| **Usuario** (perdió algo) | Reportar objetos perdidos, ver solo sus reportes y las coincidencias, reclamar un objeto, ver su código de verificación y marcar "Ya lo recuperé" |
| **Administrador** (oficina de objetos perdidos) | Registrar objetos encontrados con su lugar de custodia, ver todo con filtros, aprobar o rechazar reclamos y entregar pidiendo el código |

Cuentas listas para probar (los datos de ejemplo ya las tienen):
- Usuario `mate_fan`: tiene una coincidencia (la calculadora) y una notificación.
- Administrador: cualquier usuario con rol Administrador, por ejemplo `oficina`.

### Flujo de la demo
1. Entra como Usuario (`mate_fan`) y reporta una mochila perdida.
2. Entra como Administrador y registra una mochila encontrada con su lugar de custodia.
3. Como Usuario, abre la campana (hay una notificación), mira la coincidencia y pulsa **Reclamar este objeto**.
4. Como Administrador, abre **Reclamos** y pulsa **Aprobar**. El Administrador no ve el código.
5. Como Usuario, abre el objeto y copia tu **código de verificación** de 4 dígitos.
6. Como Administrador, abre el objeto, escribe el código y pulsa **Entregar**. El objeto pasa a **Reportes resueltos**, con su fecha, y se ve atenuado.
7. Recarga la página: los datos siguen.

Para ver a los dos roles a la vez, abre `index.html` en **dos pestañas**: la sesión es propia de cada pestaña y las listas se actualizan solas cuando la otra pestaña cambia algo.

### Datos de ejemplo
Se cargan solos la primera vez (12 reportes ficticios, 4 de ellos con foto, y 2 notificaciones). El Administrador tiene el botón **Restaurar datos de ejemplo**, que borra lo guardado y vuelve a empezar.

## Validaciones
Los campos vacíos, nombres o descripciones fuera de rango, fechas futuras, valores fuera de lista, alias de contacto vacío o teléfono inválido muestran un mensaje en rojo junto al campo y no guardan. Si ya tienes un reporte activo parecido, la app pregunta si agregas uno nuevo o modificas el anterior. Todos los datos son ficticios: **no escribas datos personales reales**.

## Estructura
```
index.html         pantallas (login, Usuario, Administrador)
css/estilos.css    estilos con la identidad del ITM
img/logo-itm.png   logo
js/datos.js        guardado en localStorage y datos de ejemplo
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
- Fuera de esta versión: foto del objeto y evidencia de entrega.

## Equipo
Persona A (Juan David) y Persona B (Sara), Tecnología en Desarrollo de Software, ITM. Trabajo hecho con Claude Code, GitHub y VS Code.
