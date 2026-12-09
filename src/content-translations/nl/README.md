# Pureline-codestijl

De Pureline 1.8-codeerstandaard, geordend per onderwerp en per taal. Begin met het [overzicht](overview.md), lees de gedeelde kernregels en pas daarna de relevante taal- en frameworkprofielen toe.

**Lineaire stroom. Expliciete intentie. Minimale ruis. Kleine eenheden. Helder eigenaarschap. Samenhang boven omvang.**

## Deze gids toepassen {#how-to-apply-this-guide}

- Gedeelde kernregels gelden overal waar de taal ze op een natuurlijke manier ondersteunt.
- Taaleigen syntaxis, canonieke taalformatters (`PL-FMT-002`) en expliciete profielvrijstellingen gaan voor. Crystal staat bijvoorbeeld eenvoudige postfix-guards toe, Rust staat `let ... else` toe en volgt `rustfmt`, en Emvus staat optionele puntkomma's toe.
- Gelaagde profielen erven hun basisprofielen expliciet (TypeScript breidt bijvoorbeeld JavaScript uit; React, Angular en Vue breiden TypeScript en JavaScript uit; Flutter breidt Dart uit).
- De groottebereiken voor functies en klassen zijn richtlijnen voor review (ernstklasse `heuristic`). Houd samenhangende logica bij elkaar; het aantal regels alleen is geen overtreding.
- Behoud vaste regel-ID's in reviews, diagnostiek en `pureline-ignore <RULE-ID>: <reason>`-onderdrukkingen. Zie [tooling en ernst](tooling.md).

## Gedeelde regels {#shared-rules}

| Gids | Regel-ID's | Inhoud |
|---|---|---|
| [Kernprincipes](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Taaloverstijgende principes en invarianten |
| [Besturingsstroom](core/control-flow.md) | `PL-CF-001`–`PL-CF-003` | Guard clauses, onnodige `else` vermijden, expliciete blokken |
| [Naamgeving](core/naming.md) | `PL-NAME-001` | Betekenisvolle namen en lokale conventies |
| [Functies](core/functions.md) | `PL-FN-001` | Eén verantwoordelijkheid en grootteheuristieken |
| [Klassen en modules](core/structure.md) | `PL-STRUCT-001`–`PL-STRUCT-003` | Verantwoordelijkheidsgrenzen, mapdichtheid, Samenhang boven omvang |
| [Opmaak](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` | Compacte aanroepen, semantische groepering, voorrang voor canonieke formatters |
| [Opmerkingen](core/comments.md) | `PL-DOC-001` | Leg uit waarom afwijkend gedrag nodig is |
| [Architectuur](core/architecture.md) | `PL-ARCH-001`–`PL-ARCH-003` | Gerechtvaardigde abstracties, afhankelijkheidsrichting, expliciete afhankelijkheden |
| [Toestand en neveneffecten](core/state-and-side-effects.md) | `PL-STATE-001`–`PL-STATE-002` | Zichtbare neveneffecten en standaard onveranderlijkheid |
| [Foutafhandeling](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Vroeg falen met context, verwachte fouten vs. bugs, fouten nooit negeren |
| [Levenscyclus en concurrency](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Symmetrie bij resources, gestructureerde concurrency, niet-blokkerende executors |
| [Testen](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Gedragsgerichte tests, duidelijke testnamen en fixtures |
| [Beveiligingsgrenzen](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Invoervalidatie aan grenzen, geheimen buiten code en logs houden |
| [Prestaties](core/performance.md) | `PL-PERF-001` | Bewuste, gemeten optimalisatie van hot paths |

## Taalspecifieke regels {#language-specific-rules}

### Programmeertalen {#programming-languages}

| Profiel | Regel-ID's | Breidt uit | Bijzondere richtlijnen |
|---|---|---|---|
| [Java](languages/java.md) | `PL-JAVA-001`–`PL-JAVA-011` | Kern | Records, interfaces met `I`-prefix, null-afhandeling, concurrency, symmetrie in de levenscyclus, tooling |
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` | Kern | Accolades, puntkomma's, `const`, async/await, callbacks, tooling |
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` | Kern, JavaScript | Expliciete of afgeleide typen, `unknown`, interfaces en unions, tooling |
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` | Kern | Foutguards, idiomatische naamgeving, kleine consumer-interfaces, `defer`, goroutines, dichtheid, tooling |
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` | Kern | Postfix-guards, `snake_case`, inferentie, nil-afhandeling, macro's, tooling |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Kern | Ownership, Result/Option, patroonherkenning, `rustfmt`, RAII, async en FFI, foutentypen, centrale lints, annuleringsveiligheid, plaatsing van tests |
| [Python](languages/python.md) | `PL-PY-001`–`PL-PY-012` | Kern | PEP 8-naamgeving, guard clauses, typehints, specifieke uitzonderingen, dataclasses, `ruff` en typecheckers |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Kern | .NET-naamgeving, nullable reference types, records, `using`, async met Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Kern | Expliciet heap-eigenaarschap, foutcodes, guard clauses, `clang-format` en `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Kern | RAII, uniek eigenaarschap, standaard `const`, `std::expected`, scheiding van headers |
| [Kotlin](languages/kotlin.md) | `PL-KT-001`–`PL-KT-011` | Kern | `val` boven `var`, dataklassen, sealed types, null safety, `ktlint` en `detekt` |
| [Swift](languages/swift.md) | `PL-SW-001`–`PL-SW-011` | Kern | `let` boven `var`, `guard let`, waardetypen, toegangscontrole, `swift-format` en SwiftLint |
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` | Kern | `final` en `const`, sound null safety, benoemde parameters, sealed types |
| [Lua](languages/lua.md) | `PL-LUA-001`–`PL-LUA-012` | Kern | Standaard local, moduletabellen, expliciete nil-controles, `luacheck` en StyLua |
| [GDScript](languages/gdscript.md) | `PL-GD-001`–`PL-GD-010` | Kern | Statische typering, `@export`, `@onready`, signals, `gdformat` en `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Kern | Standaard onveranderlijk, resultaattypen, `or {}`, optietypen, `v fmt` |

### Web- en UI-opmaak {#web-and-ui-markup}

| Profiel | Regel-ID's | Breidt uit | Bijzondere richtlijnen |
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Kern | Semantische elementen, één kopstructuur, labels, alt-tekst, documentkop, validatie |
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Kern | Tokens, cascade layers, lage specificiteit, geen `!important`, logische eigenschappen, beperkte beweging |
| [QML](languages/qml.md) | `PL-QML-001`–`PL-QML-011` | Kern | Qt 6-componenten, `required property`, bindings, Theme-tokens, layouts, `qmllint` |

### Frameworks {#frameworks}

| Profiel | Regel-ID's | Breidt uit | Bijzondere richtlijnen |
|---|---|---|---|
| [React](languages/react.md) | `PL-REACT-001`–`PL-REACT-015` | Kern, JavaScript, TypeScript | React 19 met strikt TypeScript: guards, hooks, effecten, props, context, keys, pure render, routing, tooling |
| [Angular](languages/angular.md) | `PL-NG-001`–`PL-NG-009` | Kern, JavaScript, TypeScript | Standalone componenten, signals, OnPush, getypeerde formulieren, `ng lint` |
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` | Kern, JavaScript, TypeScript | `<script setup lang="ts">`, getypeerde props, computed, composables, Pinia |
| [Astro](languages/astro.md) | `PL-AS-001`–`PL-AS-009` | Kern, HTML, CSS, TypeScript | Getypeerde frontmatter, standaard statisch, expliciete islands, scoped stijlen, content collections |
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` | Kern, Dart | Kleine build-methoden, `const`-widgets, één aanpak voor toestand, `mounted`-controles |

### Talen in ontwikkeling {#incubating-languages}

| Profiel | Regel-ID's | Status | Bijzondere richtlijnen |
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | In ontwikkeling | `.ems`, `namespace`/`use`, puntkomma's, dataklassen, AST-macro's, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Beoogd ontwerp | `.ev`, `method<Type>`, `where`, Result, `scoped`, levenscycli van taken |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | In ontwikkeling | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, packages en imports, `.nvh`-componenten, `.nvmd`-Markdown-inhoud |

Zie ook het [overzicht van taalprofielen](languages/README.md), [tooling en ernst](tooling.md) en [CHANGELOG.md](../../CHANGELOG.md).

## Specificatie en onderhoud {#specification-and-maintenance}

Deze onderwerpbestanden in `docs/code-style/` vormen de **enige bron van waarheid** voor de Pureline-codeerstandaard. De versiebeheerde monolithische referentie [Pureline Specification 1.8](../../PURELINE_SPECIFICATION_1.8.md) wordt rechtstreeks uit deze bestanden gegenereerd, zodat beide weergaven strikt synchroon blijven.

Bewerk bij het herzien van richtlijnen het onderwerp- of profielbestand in `docs/code-style/` en voer daarna uit:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Hernummer bestaande regel-ID's niet en maak van richtlijnen voor review geen harde overtredingen.
