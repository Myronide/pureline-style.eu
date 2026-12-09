# Principios básicos

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Pureline Core

Estas reglas se aplican a todos los idiomas compatibles donde el idioma les permite naturalmente.

| ID |Artículo|
|---|---|
| PL-CORE-001 |El flujo de control debe ser lo más lineal posible|
| PL-CORE-002 |Evitar `else`|
| PL-CORE-003 |Prefiere las cláusulas de protección|
| PL-CORE-004 |Utilice el formulario de flujo de control más claro para el idioma; los idiomas basados en el ortodoncia utilizan bloques explícitos|
| PL-CORE-005 |Se permite la taquigrafía del idioma nativo cuando permanece inmediatamente legible|
| PL-CORE-006 |Las funciones deben ser pequeñas y estar centradas|
| PL-CORE-007 |Los nombres deben tener significado|
| PL-CORE-008 |Evitar abstracciones innecesarias|
| PL-CORE-009 |Evite las clases y los módulos de Dios|
| PL-CORE-010 |Preferir el estado inmutable|
| PL-CORE-011 |Prefiere las características del lenguaje moderno donde mejoran la claridad|
| PL-CORE-012 |Evitar el formato vertical innecesario|
| PL-CORE-013 |Los comentarios no deben compensar el código no claro|
| PL-CORE-014 |Manejar estados de error y no válidos temprano|
| PL-CORE-015 |Mantener visibles los efectos secundarios importantes|
| PL-CORE-016 |Los recursos deben tener un ciclo de vida claro|
| PL-CORE-017 |Prefiere las API de origen marco|
| PL-CORE-018 |Evitar los valores mágicos|
| PL-CORE-019 |Hacer explícitas las concesiones|
| PL-CORE-020 |Optimice los caminos calientes deliberadamente, no accidentalmente|
| PL-CORE-021 |Mantenga los paquetes y carpetas de origen lo suficientemente pequeños como para escanear de un vistazo|
| PL-CORE-022 |Cohesión sobre el tamaño: Prefieren una responsabilidad coherente sobre los límites arbitrarios de las líneas de clase|
| PL-CORE-023 | Canonical language formatters take precedence over manual line wrapping |
| PL-CORE-024 | Test observable behaviour across normal, invalid, and failure paths |
| PL-CORE-025 | Validate untrusted input at system boundaries and keep secrets out of code and logs |
