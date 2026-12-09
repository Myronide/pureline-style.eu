# Formatierung

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formatierung

### PL-FMT-001 — Kompakte horizontale Anrufe bevorzugen

Preferred:

```java
var box = Block.box(min, min, max, max, max, 16);
```

unnötige vertikale Erweiterung vermeiden:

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

Vertikale Formatierung ist erlaubt, wenn sie eine sinnvolle semantische Struktur offenbart.

Beispiel:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline unterscheidet zwischen unnötiger vertikaler Ausdehnung und sinnvoller semantischer Gruppierung.

### PL-FMT-002 — Canonical Formatters Take Precedence

When a language has an official or project-standard formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), that formatter is the formatting authority.

Pureline never demands manual line packing or alignment that the project's formatter would undo. Prefer clear expression structure over formatting directives that fight the formatter.
