# Rendimiento

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Rendimiento {#performance}

### PL-PERF-001 — Optimiza las rutas críticas de forma deliberada {#pl-perf-001--optimize-hot-paths-deliberately}

Pureline prioriza la legibilidad por defecto, pero las rutas sensibles al rendimiento deben escribirse de forma deliberada.

Mide o perfila antes de cambiar claridad por complejidad de bajo nivel. En las rutas críticas:

- evita las asignaciones innecesarias
- evita la reflexión repetida
- guarda en caché las resoluciones costosas
- usa las colecciones adecuadas
- evita los bloqueos ocultos
- reduce las copias innecesarias
- mantén clara la propiedad de los recursos

Las optimizaciones de rendimiento deben seguir siendo comprensibles.
