# Formatting

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formatting

### PL-FMT-001 — Prefer Compact Horizontal Calls

Preferred:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Avoid unnecessary vertical expansion:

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

Vertical formatting is allowed when it reveals meaningful semantic structure.

Example:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distinguishes between unnecessary vertical expansion and meaningful semantic grouping.

### PL-FMT-002 — Canonical Formatters Take Precedence

When a language has an official or project-standard formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), that formatter is the formatting authority.

Pureline never demands manual line packing or alignment that the project's formatter would undo. Prefer clear expression structure over formatting directives that fight the formatter.
