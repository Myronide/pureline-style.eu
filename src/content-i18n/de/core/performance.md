# Leistung

[Code style guide](../README.md) · [Original specification 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Leistung

### PL-PERF-001 — Optimize Hot Paths Deliberately

Pureline prioritizes Lesbarkeit standardmäßig, aber leistungssensible Pfade sollten bewusst geschrieben werden.

Measure or profile before trading clarity for low-level complexity. Auf heißen Wegen:

- unnötige Zuweisungen vermeiden
- wiederholte Reflexion vermeiden
- teure Auflösung zwischenspeichern
- geeignete Sammlungen verwenden
- Vermeiden Sie versteckte Sperrungen
- unnötiges Kopieren reduzieren
- Halten Sie Eigentum frei

Leistungsoptimierungen müssen verständlich bleiben.
