# Performance

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Performance {#performance}

### PL-PERF-001 — Optimiser délibérément les chemins critiques {#pl-perf-001--optimize-hot-paths-deliberately}

Pureline privilégie par défaut la lisibilité, mais les chemins sensibles à la performance doivent être écrits de façon délibérée.

Mesurez ou profilez avant de sacrifier la clarté au profit d'une complexité bas niveau. Dans les chemins critiques :

- évitez les allocations inutiles
- évitez la réflexion répétée
- mettez en cache les résolutions coûteuses
- utilisez les collections adaptées
- évitez les blocages cachés
- réduisez les copies inutiles
- gardez la propriété (ownership) claire

Les optimisations de performance doivent rester compréhensibles.
