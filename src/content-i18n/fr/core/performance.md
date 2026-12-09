# Résultats

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Résultats

### PL-PERF-001 — Optimize Hot Paths Deliberately

Pureline priorise la lisibilité par défaut, mais les chemins sensibles aux performances doivent être écrits délibérément.

Measure or profile before trading clarity for low-level complexity. Dans les sentiers chauds:

- éviter les allocations inutiles
- éviter une réflexion répétée
- cache résolution coûteuse
- utiliser les collections appropriées
- éviter le blocage caché
- réduire la copie inutile
- de garder la propriété claire

Les optimisations de performance doivent rester compréhensibles.
