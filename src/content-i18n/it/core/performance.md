# Prestazioni

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Prestazioni

### PL-PERF-001 — Optimize Hot Paths Deliberately

Pureline prioritizes readability by default, but performance-sensitive paths should be written deliberately.

Measure or profile before trading clarity for low-level complexity. In hot paths:

- evitare le assegnazioni inutili
- evitare la riflessione ripetuta
- risoluzione cache costosa
- utilizzare raccolte adeguate
- evitare il blocco nascosto
- ridurre la copia non necessaria
- mantenere la proprietà chiara

Performance optimizations must remain understandable.
