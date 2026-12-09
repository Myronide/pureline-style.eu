# Formatowanie

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formatowanie {#formatting}

### PL-FMT-001 — Preferuj zwarte wywołania w poziomie {#pl-fmt-001--prefer-compact-horizontal-calls}

Zalecane:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Unikaj zbędnego rozbijania w pionie:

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

Formatowanie w pionie jest dozwolone, gdy ujawnia znaczącą strukturę semantyczną.

Przykład:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline odróżnia zbędne rozbijanie w pionie od znaczącego grupowania semantycznego.

### PL-FMT-002 — Kanoniczne formattery mają pierwszeństwo {#pl-fmt-002--canonical-formatters-take-precedence}

Gdy język posiada oficjalny lub standardowy dla projektu formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), to ten formatter rozstrzyga o formatowaniu.

Pureline nigdy nie wymaga ręcznego upychania linii ani wyrównywania, które formatter projektu by cofnął. Preferuj przejrzystą strukturę wyrażeń zamiast dyrektyw formatowania walczących z formatterem.
