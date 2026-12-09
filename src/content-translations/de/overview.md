# Pureline Code Style 1.8

[Code-Style-Leitfaden](README.md) · [Originalspezifikation 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Änderungsprotokoll](../../CHANGELOG.md)

## Definition {#definition}

**Pureline** ist ein meinungsstarker Coding-Stil mit Fokus auf linearen Kontrollfluss, explizite Absicht, kompakte Formatierung, kleine Einheiten, klare Verantwortung und minimalen syntaktischen und architektonischen Lärm.

Pureline zielt nicht darauf ab, Zeichen zu minimieren. Es zielt darauf ab, **unnötigen Code** zu minimieren.

Die bevorzugte Leserichtung ist:

```text
Input
↓
Validation
↓
Transformation
↓
Execution
↓
Result
```

Nicht:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

Die zentralen Pureline-Prinzipien lauten:

> **Linearer Fluss. Explizite Absicht. Minimaler Lärm. Kleine Einheiten. Klare Verantwortung. Kohäsion vor Größe.**

**Version 1.8:** Vervollständigt die Kernregel-IDs (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), ergänzt eigene Kernleitfäden für Fehlerbehandlung (`PL-ERR-*`), Lebenszyklus und Nebenläufigkeit (`PL-LIFE-*`), Tests (`PL-TEST-*`) sowie Sicherheitsgrenzen (`PL-SEC-*`), definiert Schweregradklassen und das sprachübergreifende Unterdrückungsformat `pureline-ignore <RULE-ID>: <reason>` und etabliert `docs/code-style/` als Single Source of Truth für die generierte Spezifikation. Alle bestehenden Regel-IDs und das Prinzip Kohäsion vor Größe bleiben erhalten. Siehe [CHANGELOG.md](../../CHANGELOG.md) für frühere Versionen.

---

## Pureline im Überblick {#pureline-summary}

Pureline-Code soll sich anfühlen:

- linear
- explizit
- kompakt
- modern
- lärmarm
- modular
- kohäsiv, unabhängig von der Zeilenzahl
- vorhersehbar
- leicht zu überfliegen
- leicht zu refaktorieren
- schwer misszuverstehen

Die Kernregel bleibt:

> **Code ohne Lärm.**

Ein zweites Prinzip gilt für jedes Sprachprofil:

> **Pureline standardisiert Prinzipien, nicht Syntax.**

Eine Sprache soll idiomatisch bleiben. Pureline entfernt unnötigen Lärm, ohne die Eigenschaften zu beschneiden, die jede unterstützte Sprache überhaupt erst leistungsfähig machen.
