# Leistung

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Leistung

### PL-PERF-001 — Heiße Pfade auf eine sehr lange Zeit optimieren

Pureline prioritizes Lesbarkeit standardmäßig, aber leistungssensible Pfade sollten bewusst geschrieben werden.

Messen oder Profil vor dem Handel Klarheit für niedrige Komplexität. Auf heißen Wegen:

- unnötige Zuweisungen vermeiden
- wiederholte Reflexion vermeiden
- teure Auflösung zwischenspeichern
- geeignete Sammlungen verwenden
- Vermeiden Sie versteckte Sperrungen
- unnötiges Kopieren reduzieren
- Halten Sie Eigentum frei

Leistungsoptimierungen müssen verständlich bleiben.
