# Rendimiento

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Rendimiento

### PL-PERF-001 — Optimize Hot Paths Deliberately

Pureline prioriza la legibilidad por defecto, pero las rutas sensibles al rendimiento deben escribirse deliberadamente.

Measure or profile before trading clarity for low-level complexity. En los caminos calientes:

- evitar asignaciones innecesarias
- evitar la reflexión repetida
- resolución de caché caro
- utilizar colecciones apropiadas
- evitar bloqueos ocultos
- reducir la copia innecesaria
- mantener la propiedad clara

Las optimizaciones de rendimiento deben seguir siendo comprensibles.
