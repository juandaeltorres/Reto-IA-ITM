# 00 · Contexto del proyecto
> Lo llena la Persona A en la Fase 1. Se edita solo si cambia el contexto. Léelo únicamente si aparece en la lista de cambios.

## Evento
- Prompt & Solve: Reto de IA ITM + SoftServe. 11-nov-2026, 8 am a 12 m (4 horas).
- Entregables: app ejecutable, instrucciones breves de puesta en marcha, 3 ejemplos cortos de trabajo con IA.
- La app muestra un flujo principal completo y conserva los datos al recargar.
- Permitido: datos de ejemplo, almacenamiento local, plantillas preparadas, cualquier herramienta de IA. Integraciones externas e IA dentro de la app son opcionales.
- Se evalúa: demostración funcional 20 %, verificación y depuración 20 %, resolución del problema 15 %, UX y acabado 15 %, descomposición de tareas 15 %, gestión del contexto 15 %.

## Reto
- Texto del reto (pegado tal cual): ver la sección "Texto del reto" al final de este documento.
- Reto elegido: Campus Rescue (objetos perdidos y encontrados en el campus).
- Restricciones o datos entregados por la organización: se programa hasta las 11:30; de 11:30 a 12:00 es colchón.

## Equipo y herramientas
- Persona A: Juan David. Persona B: Sara.
- Claude Code + GitHub + VS Code. Stack: HTML, CSS y JS puro + localStorage.

## Supuestos y glosario
Ideas del equipo para Campus Rescue (no vienen del texto del reto):
- **Roles:** Administrador (personal de objetos perdidos, ve y gestiona todo) y Usuario (estudiante o personal). Login simulado con selector de rol, sin contraseñas.
- **Lugares de custodia:** Oficina de objetos perdidos, Portería, En manos de un estudiante, Otro (texto libre).
- **Categorías:** Tecnología, Ropa y accesorios, Bolsos y mochilas, Llaves, Cascos, Billeteras o carteras, Documentos, Otro.
- **Tipo y estado (D-009):** el tipo es Perdido o Encontrado; el estado es Activo o Devuelto. "En custodia" pasa a ser el lugar de custodia (S).
- **Sin backend:** no hay correos reales; las notificaciones son dentro de la app.
- **Datos personales ficticios.**

## Texto del reto
Pegado tal cual (va en un bloque para no alterar sus títulos ni tablas):

````markdown
# 0 · RETO: Campus Rescue

**Evento:** Prompt & Solve — Reto de Inteligencia Artificial ITM + SoftServe (11 de noviembre de 2026, 8 am – 12 m)
**Equipo:** Juan David Torres Gómez y Sara
**Reto elegido:** Campus Rescue (objetos perdidos en el campus)

---

## 1. Objetivo

Construir, en unas 4 horas y con ayuda de agentes de programación con IA, una **aplicación web funcional** que ayude a los estudiantes a **reportar pertenencias perdidas** y a **encontrar objetos recuperados** en el campus.

## 2. Qué debe hacer la aplicación

1. **Registrar un reporte** de un objeto *perdido* o *encontrado*.
2. **Consultar y filtrar** los reportes por categoría, ubicación o tipo (perdido / encontrado).
3. **Ver el detalle** de cada reporte.
4. **Marcar un objeto como devuelto** a su propietario.

## 3. Datos de cada reporte

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| Tipo de reporte | Sí | Perdido o Encontrado |
| Nombre del objeto | Sí | |
| Categoría | Sí | Ej.: mochila, electrónicos, documentos, llaves, ropa, otros |
| Descripción | **Sí (regla)** | No se puede guardar sin descripción |
| Ubicación | **Sí (regla)** | Descripción textual del lugar; no se necesita mapa |
| Fecha | Sí | |
| Alias de contacto | Sí | Usar alias o datos ficticios, no datos personales reales |
| Estado | Sí | Activo o Resuelto (devuelto) |
| Foto | Opcional | |

## 4. Reglas de negocio

- Exigir **descripción** y **ubicación** al crear un reporte; mostrar un mensaje de error claro si faltan.
- Distinguir claramente los reportes **activos** de los **resueltos** (por ejemplo, con pestañas, etiquetas o color).
- Un reporte marcado como devuelto pasa a *Resuelto* y deja de aparecer como activo.

## 5. Alcance común del evento

- Los datos **deben conservarse al recargar la página**. Se permite **almacenamiento local** (localStorage) y **datos de ejemplo**.
- Inicio de sesión, integraciones externas y funciones de IA dentro de la app son **opcionales**. No son prioridad.
- Se puede usar código o plantillas preparadas, y cualquier herramienta de IA (Claude, Codex, Gemini, opencode), con modelos o API keys propias.
- Usar **datos personales ficticios** en las demostraciones.
- **Priorizar el flujo principal completo antes de agregar funciones extra.**

## 6. Demostración mínima (lo que se mostrará al jurado en vivo)

1. Registrar una **mochila encontrada**.
2. **Localizarla con los filtros** (categoría, ubicación o tipo).
3. **Marcarla como devuelta** a su propietario.
4. Recargar la página y comprobar que los datos siguen ahí.

## 7. Qué se entrega

1. La **aplicación ejecutable**.
2. **Instrucciones breves de puesta en marcha**.
3. **Tres ejemplos cortos de trabajo con IA:**
   - una **tarea delegada** al agente,
   - un **resultado que se refinó o rechazó** (y por qué),
   - una **verificación** con su resultado.

Los jueces evalúan **decisiones y evidencias**, no la cantidad de instrucciones, el costo de las herramientas ni la proporción de código generado por IA.

## 8. Criterios de evaluación

Cada criterio se califica de 0 (ausente) a 4 (excelente).

| Criterio | Peso | Qué se evalúa |
| --- | --- | --- |
| Demostración funcional | 20 % | El flujo principal funciona en vivo de principio a fin. |
| Resolución del problema | 15 % | La app cumple los requisitos del reto. |
| Experiencia de usuario y acabado | 15 % | Interfaz intuitiva y buen manejo de errores comunes de entrada. |
| Descomposición de tareas | 15 % | Tareas manejables y ajuste de instrucciones según se necesite. |
| Gestión del contexto | 15 % | Se dan al agente requisitos, archivos y restricciones relevantes. |
| Verificación y depuración | 20 % | Se revisa el trabajo generado, se investigan problemas y se validan las correcciones. |

## 9. Principios del evento

La IA potencia la creatividad y la capacidad técnica del equipo, **no reemplaza el criterio del desarrollador**. Se espera trabajo auténtico, transparencia en la interacción con los agentes, crédito a los recursos usados, respeto entre participantes y juego limpio.

## 10. Restricciones y enfoque del equipo

- Cada equipo lleva su propio portátil.
- Simplicidad ante todo: una app sencilla, modular y que funcione de principio a fin.
- Todo el trabajo se hace en el ecosistema Claude (Claude Code, Claude, GitHub, Visual Studio).
- Los integrantes solo han programado en Java y están en Estructura de Datos: las explicaciones del agente deben ser claras y el código fácil de leer.
````
