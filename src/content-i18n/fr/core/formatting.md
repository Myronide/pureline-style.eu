# Formatage

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formatage

### PL-FMT-001 — Préférez les appels horizontaux compacts

Préféré:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Éviter toute expansion verticale inutile:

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

Le formatage vertical est autorisé lorsqu'il révèle une structure sémantique significative.

Exemple :

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distingue entre l'expansion verticale inutile et le groupement sémantique significatif.

### PL-FMT-002 — Canonical Formatters Take Precedence

When a language has an official or project-standard formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), that formatter is the formatting authority.

Pureline never demands manual line packing or alignment that the project's formatter would undo. Prefer clear expression structure over formatting directives that fight the formatter.
