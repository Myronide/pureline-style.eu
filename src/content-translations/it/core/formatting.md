# Formattazione

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Formattazione {#formatting}

### PL-FMT-001 — Preferire chiamate compatte in orizzontale {#pl-fmt-001--prefer-compact-horizontal-calls}

Preferito:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Evita l'espansione verticale superflua:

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

La formattazione verticale è ammessa quando rivela una struttura semantica significativa.

Esempio:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distingue tra espansione verticale superflua e raggruppamento semantico significativo.

### PL-FMT-002 — I formatter canonici hanno la precedenza {#pl-fmt-002--canonical-formatters-take-precedence}

Quando un linguaggio dispone di un formatter ufficiale o standard di progetto (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), quel formatter è l'autorità per la formattazione.

Pureline non richiede mai impacchettamenti manuali di righe o allineamenti che il formatter del progetto annullerebbe. Preferisci una struttura chiara delle espressioni alle direttive di formattazione che combattono contro il formatter.
