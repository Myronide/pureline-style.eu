# Mise en forme

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Mise en forme {#formatting}

### PL-FMT-001 — Préférer les appels compacts à l'horizontale {#pl-fmt-001--prefer-compact-horizontal-calls}

Recommandé :

```java
var box = Block.box(min, min, max, max, max, 16);
```

Évitez l'éclatement vertical inutile :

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

La mise en forme verticale est permise lorsqu'elle révèle une structure sémantique significative.

Exemple :

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distingue l'éclatement vertical inutile du regroupement sémantique pertinent.

### PL-FMT-002 — Les formateurs canoniques ont priorité {#pl-fmt-002--canonical-formatters-take-precedence}

Lorsqu'un langage dispose d'un formateur officiel ou standard pour le projet (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`, `swift-format`, `ktlint`, `crystal tool format`, `v fmt`), ce formateur fait autorité pour la mise en forme.

Pureline n'exige jamais un regroupement de lignes manuel ni un alignement que le formateur du projet déferait. Privilégiez une structure d'expression claire plutôt que des directives de mise en forme qui luttent contre le formateur.
