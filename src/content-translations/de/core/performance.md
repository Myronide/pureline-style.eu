# Performance

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Performance {#performance}

### PL-PERF-001 — Hot Paths gezielt optimieren {#pl-perf-001--optimize-hot-paths-deliberately}

Pureline stellt standardmäßig die Lesbarkeit an die erste Stelle, aber performancekritische Pfade sollen bewusst geschrieben werden.

Miss oder profiliere, bevor du Klarheit gegen Low-Level-Komplexität eintauschst. In Hot Paths gilt:

- unnötige Allokationen vermeiden
- wiederholte Reflection vermeiden
- teure Auflösungen zwischenspeichern
- passende Collections verwenden
- verstecktes Blockieren vermeiden
- unnötiges Kopieren reduzieren
- Ownership klar halten

Performance-Optimierungen müssen verständlich bleiben.
