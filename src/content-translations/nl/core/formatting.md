# Opmaak

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Opmaak {#formatting}

### PL-FMT-001 — Geef de voorkeur aan compacte horizontale aanroepen {#pl-fmt-001--prefer-compact-horizontal-calls}

Aanbevolen:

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

Verticale opmaak is toegestaan wanneer die een betekenisvolle semantische structuur zichtbaar maakt.

Voorbeeld:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline maakt onderscheid tussen onnodige verticale uitbreiding en betekenisvolle semantische groepering.

### PL-FMT-002 — Canonieke formatters hebben voorrang {#pl-fmt-002--canonical-formatters-take-precedence}

Wanneer een taal een officiële of projectstandaard-formatter heeft (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), is die formatter de opmaakautoriteit.

Pureline eist nooit handmatige regelindeling of uitlijning die de formatter van het project weer ongedaan zou maken. Geef de voorkeur aan een duidelijke expressiestructuur boven opmaakrichtlijnen die tegen de formatter ingaan.
