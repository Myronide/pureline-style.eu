# Formatting

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formatting

### PL-FMT-001. Prefereren Compacte horizontale oproepen

Voorkeur:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Vermijd onnodige verticale uitbreiding:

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

Verticale opmaak is toegestaan wanneer het betekenisvolle semantische structuur onthult.

Voorbeeld:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline maakt onderscheid tussen onnodige verticale uitbreiding en betekenisvolle semantische groepering.

### PL-FMT-002 — Canonical Formatters Take Precedence

When a language has an official or project-standard formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), that formatter is the formatting authority.

Pureline never demands manual line packing or alignment that the project's formatter would undo. Prefer clear expression structure over formatting directives that fight the formatter.
