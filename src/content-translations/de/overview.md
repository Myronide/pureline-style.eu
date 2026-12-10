# Pureline Code Style 2.0

[Code-Style-Leitfaden](README.md) · [Originalspezifikation 2.0](../../PURELINE_SPECIFICATION_2.0.md) · [Änderungsprotokoll](../../CHANGELOG.md)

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

**Version 2.0:** Fokussiert den Standard auf 19 aktiv gepflegte Sprach- und Framework-Profile, indem die Profile für Angular (`PL-NG-*`), C# (`PL-CS-*`), GDScript (`PL-GD-*`), Kotlin (`PL-KT-*`), Lua (`PL-LUA-*`), QML (`PL-QML-*`), Swift (`PL-SW-*`) und V (`PL-V-*`) sowie ihre Verweise in den Kern- und Tooling-Leitfäden entfernt werden. Alle verbleibenden Regel-IDs und das Prinzip Kohäsion vor Größe bleiben erhalten. Siehe [CHANGELOG.md](../../CHANGELOG.md) für frühere Versionen.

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
