# 03 · Modelo de datos y contrato entre módulos
> Lo llena la Persona A en la Fase 2. Se congela al final de esa fase.

## Entidades
| Entidad | Campo | Tipo | Obligatorio | Validación |
|---|---|---|---|---|
| [Entidad] | id | número | sí | único |
| | | | | |

## Almacenamiento
- Clave de localStorage: `[nombre]`
- Formato: JSON. Ejemplo:
```json
[
  { "id": 1 }
]
```
- Datos de ejemplo (semilla): [..]

## Contrato entre módulos
| Módulo | Función | Entrada | Salida | Errores |
|---|---|---|---|---|
| datos.js | cargar() | — | lista | lista vacía si no hay datos |
| datos.js | guardar(lista) | lista | — | |
| logica.js | | | | |
| ui.js | | | | |

**Congelado:** NO. Si cambia después de congelarlo: registrar en `04-DECISIONES.md` y avisar en tu archivo de coordinación.
