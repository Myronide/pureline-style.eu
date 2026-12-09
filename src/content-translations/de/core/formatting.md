# Formatierung

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formatierung {#formatting}

### PL-FMT-001 — Kompakte horizontale Aufrufe bevorzugen {#pl-fmt-001--prefer-compact-horizontal-calls}

Bevorzugt:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Unnötige vertikale Aufspaltung vermeiden:

```java
var box = Block.box(
    min,
    min,
    max,
    max,
    max,
    16
);
```

Vertikale Formatierung ist erlaubt, wenn sie eine sinnvolle semantische Struktur sichtbar macht.

Beispiel:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline unterscheidet zwischen unnötiger vertikaler Aufspaltung und sinnvoller semantischer Gruppierung.

### PL-FMT-002 — Kanonische Formatter haben Vorrang {#pl-fmt-002--canonical-formatters-take-precedence}

Wenn eine Sprache einen offiziellen oder projektweiten Standard-Formatter hat (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), ist dieser Formatter die maßgebliche Autorität für die Formatierung.

Pureline verlangt niemals manuelles Packen oder Ausrichten von Zeilen, das der Formatter des Projekts wieder rückgängig machen würde. Bevorzuge eine klare Ausdrucksstruktur gegenüber Formatierungsdirektiven, die gegen den Formatter arbeiten.
