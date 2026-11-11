# Coordinación · Persona A (Juan David)
> Solo la Persona A edita este archivo. `/avance` lo actualiza.

- **Estado:** TRABAJANDO
- **Actualizado:** 2026-11-11 08:58
- **Uso de sesión (%):** 31 (semanal 14). Tenemos 2 restablecimientos; por ahora no limitamos el uso.
- **Fase actual:** F1 Análisis y ruta (por cerrar)
- **Trabajando en:** cierre de F1; plan de tiempos ya copiado a `docs/05`.
- **Archivos que estoy tocando:** ninguno
- **Terminé:** supuestos de Campus Rescue en `docs/00`; D-007 (MVP = flujo exigido; lo demás si sobra tiempo) y D-008 (se programa hasta 11:30, colchón hasta 12:00) en `docs/04`; plan de tiempos de F2 a F6 en `docs/05`.
- **Sigue:** `/director cierre F1` y órdenes de F2; luego modelo de datos y contrato (`docs/03`). Falta pegar el texto del reto en `docs/00`.
- **Documentos compartidos que cambié:** `docs/00`, `docs/04`, `docs/05`
- **Necesito de la otra persona:** que haga `/sincro` y lea `docs/03` (congelado) con el cambio D-011: el duplicado ya no se rechaza. En `ui.js`, tras `validarReporte` sin errores, llamar `buscarDuplicado(datos)`; si devuelve un reporte, preguntar "Ya tienes un reporte activo parecido. ¿Deseas agregar un reporte nuevo o modificar el anterior?" y llamar `crearReporte` o `actualizarReporte(id, datos)`. Propuesta para `docs/01`: ajustar RNF-02 (los duplicados preguntan, no dan error).
