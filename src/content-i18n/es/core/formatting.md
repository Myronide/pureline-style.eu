# Formato

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formato

### PL-FMT-001 — Prefiere llamadas horizontales compactas

Preferido:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Evitar la expansión vertical innecesaria:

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

El formato vertical está permitido cuando revela una estructura semántica significativa.

Ejemplo

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distingue entre expansión vertical innecesaria y agrupación semántica significativa.

### PL-FMT-002 — Canonical Formatters Take Precedence

When a language has an official or project-standard formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), that formatter is the formatting authority.

Pureline never demands manual line packing or alignment that the project's formatter would undo. Prefer clear expression structure over formatting directives that fight the formatter.
