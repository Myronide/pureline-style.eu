# Formato

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formato {#formatting}

### PL-FMT-001 — Prefiere las llamadas compactas en horizontal {#pl-fmt-001--prefer-compact-horizontal-calls}

Preferible:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Evita la expansión vertical innecesaria:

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

El formato vertical se permite cuando revela una estructura semántica con sentido.

Ejemplo:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distingue entre la expansión vertical innecesaria y la agrupación semántica con sentido.

### PL-FMT-002 — Los formateadores canónicos tienen prioridad {#pl-fmt-002--canonical-formatters-take-precedence}

Cuando un lenguaje dispone de un formateador oficial o estándar del proyecto (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), ese formateador es la autoridad de formato.

Pureline nunca exige ajustes manuales de líneas ni alineaciones que el formateador del proyecto desharía. Prefiere una estructura de expresiones clara en lugar de directivas de formato que luchen contra el formateador.
