# Pureline Code Style

Der Coding-Standard Pureline 1.8, gegliedert nach Thema und Sprache. Beginne mit der [Übersicht](overview.md), lies die gemeinsamen Kernregeln und wende dann die passenden Sprach- und Framework-Profile an.

**Linearer Fluss. Explizite Absicht. Minimaler Lärm. Kleine Einheiten. Klare Verantwortung. Kohäsion vor Größe.**

## So wendest du diesen Leitfaden an {#how-to-apply-this-guide}

- Die gemeinsamen Kernregeln gelten überall dort, wo die Sprache sie natürlich unterstützt.
- Sprachnative Syntax, kanonische Sprach-Formatter (`PL-FMT-002`) und ausdrückliche Profilausnahmen haben Vorrang. Crystal erlaubt zum Beispiel einfache nachgestellte Guards, Rust erlaubt `let ... else` und folgt `rustfmt`, und Emvus erlaubt optionale Semikolons.
- Aufeinander aufbauende Profile erben ihre Basisprofile explizit (zum Beispiel erweitert TypeScript JavaScript; React, Angular und Vue erweitern TypeScript und JavaScript; Flutter erweitert Dart).
- Größenangaben für Funktionen und Klassen sind Review-Heuristiken (Schweregrad `heuristic`). Zusammengehörige Logik bleibt zusammen; die Zeilenzahl allein ist kein Verstoß.
- Behalte stabile Regel-IDs in Reviews, Diagnosen und Unterdrückungen mit `pureline-ignore <RULE-ID>: <reason>` bei. Siehe [Tooling und Schweregrade](tooling.md).

## Gemeinsame Regeln {#shared-rules}

| Leitfaden | Regel-IDs | Inhalt |
|---|---|---|
| [Grundprinzipien](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Sprachübergreifende Prinzipien und Invarianten |
| [Kontrollfluss](core/control-flow.md) | `PL-CF-001`–`PL-CF-003` | Guard Clauses, unnötiges `else` vermeiden, explizite Blöcke |
| [Benennung](core/naming.md) | `PL-NAME-001` | Aussagekräftige Namen und lokale Konventionen |
| [Funktionen](core/functions.md) | `PL-FN-001` | Eine Verantwortung und Größenheuristiken |
| [Klassen und Module](core/structure.md) | `PL-STRUCT-001`–`PL-STRUCT-003` | Verantwortungsgrenzen, Ordnerdichte, Kohäsion vor Größe |
| [Formatierung](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` | Kompakte Aufrufe, semantische Gruppierung, Vorrang kanonischer Formatter |
| [Kommentare](core/comments.md) | `PL-DOC-001` | Erklären, warum ungewöhnliches Verhalten nötig ist |
| [Architektur](core/architecture.md) | `PL-ARCH-001`–`PL-ARCH-003` | Begründete Abstraktionen, Abhängigkeitsrichtung, explizite Abhängigkeiten |
| [Zustand und Seiteneffekte](core/state-and-side-effects.md) | `PL-STATE-001`–`PL-STATE-002` | Sichtbare Seiteneffekte und standardmäßige Unveränderlichkeit |
| [Fehlerbehandlung](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Früh scheitern mit Kontext, erwartete Fehler vs. Bugs, Fehler niemals verwerfen |
| [Lebenszyklus und Nebenläufigkeit](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Ressourcensymmetrie, strukturierte Nebenläufigkeit, nicht-blockierende Executoren |
| [Tests](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Verhaltensorientierte Tests, klare Testnamen und Fixtures |
| [Sicherheitsgrenzen](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Eingabevalidierung an Grenzen, Geheimnisse aus Code und Logs heraushalten |
| [Performance](core/performance.md) | `PL-PERF-001` | Gezielte, gemessene Optimierung von Hot Paths |

## Sprachspezifische Regeln {#language-specific-rules}

### Programmiersprachen {#programming-languages}

| Profil | Regel-IDs | Erweitert | Besonderheiten |
|---|---|---|---|
| [Java](languages/java.md) | `PL-JAVA-001`–`PL-JAVA-011` | Core | Records, Interfaces mit `I`-Präfix, Null-Behandlung, Nebenläufigkeit, symmetrischer Lebenszyklus, Tooling |
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` | Core | Klammern, Semikolons, `const`, async/await, Callbacks, Tooling |
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` | Core, JavaScript | Explizite oder inferierte Typen, `unknown`, Interfaces und Unions, Tooling |
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` | Core | Fehler-Guards, idiomatische Benennung, kleine Interfaces auf Konsumentenseite, `defer`, Goroutines, Dichte, Tooling |
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` | Core | Nachgestellte Guards, `snake_case`, Typinferenz, nil-Behandlung, Makros, Tooling |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Core | Ownership, Result/Option, Pattern Matching, `rustfmt`, RAII, async und FFI, Fehlertypen, zentrale Lints, Cancellation Safety, Platzierung von Tests |
| [Python](languages/python.md) | `PL-PY-001`–`PL-PY-012` | Core | PEP-8-Benennung, Guard Clauses, Typannotationen, spezifische Ausnahmen, Dataclasses, `ruff` und Typchecker |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Core | .NET-Benennung, Nullable Reference Types, Records, `using`, async mit Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Core | Explizite Heap-Ownership, Fehlercodes, Guard Clauses, `clang-format` und `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Core | RAII, eindeutige Ownership, standardmäßig `const`, `std::expected`, Header-Aufteilung |
| [Kotlin](languages/kotlin.md) | `PL-KT-001`–`PL-KT-011` | Core | `val` statt `var`, Data Classes, Sealed Types, Null Safety, `ktlint` und `detekt` |
| [Swift](languages/swift.md) | `PL-SW-001`–`PL-SW-011` | Core | `let` statt `var`, `guard let`, Werttypen, Zugriffskontrolle, `swift-format` und SwiftLint |
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` | Core | `final` und `const`, Sound Null Safety, benannte Parameter, Sealed Types |
| [Lua](languages/lua.md) | `PL-LUA-001`–`PL-LUA-012` | Core | Standardmäßig local, Modultabellen, explizite nil-Prüfungen, `luacheck` und StyLua |
| [GDScript](languages/gdscript.md) | `PL-GD-001`–`PL-GD-010` | Core | Statische Typisierung, `@export`, `@onready`, Signale, `gdformat` und `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Core | Standardmäßig unveränderlich, Result-Typen, `or {}`, Option-Typen, `v fmt` |

### Web- und UI-Markup {#web-and-ui-markup}

| Profil | Regel-IDs | Erweitert | Besonderheiten |
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Core | Semantische Elemente, eine Überschriftenstruktur, Labels, Alternativtexte, Dokumentkopf, Validierung |
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Core | Tokens, Cascade Layers, niedrige Spezifität, kein `!important`, logische Eigenschaften, reduzierte Bewegung |
| [QML](languages/qml.md) | `PL-QML-001`–`PL-QML-011` | Core | Qt-6-Komponenten, `required property`, Bindings, Theme-Tokens, Layouts, `qmllint` |

### Frameworks {#frameworks}

| Profil | Regel-IDs | Erweitert | Besonderheiten |
|---|---|---|---|
| [React](languages/react.md) | `PL-REACT-001`–`PL-REACT-015` | Core, JavaScript, TypeScript | React 19 mit striktem TypeScript: Guards, Hooks, Effekte, Props, Context, Keys, reines Rendering, Routing, Tooling |
| [Angular](languages/angular.md) | `PL-NG-001`–`PL-NG-009` | Core, JavaScript, TypeScript | Standalone-Komponenten, Signals, OnPush, typisierte Formulare, `ng lint` |
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` | Core, JavaScript, TypeScript | `<script setup lang="ts">`, typisierte Props, computed, Composables, Pinia |
| [Astro](languages/astro.md) | `PL-AS-001`–`PL-AS-009` | Core, HTML, CSS, TypeScript | Typisiertes Frontmatter, standardmäßig statisch, explizite Islands, scoped Styles, Content Collections |
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` | Core, Dart | Kleine Build-Methoden, `const`-Widgets, ein Ansatz für State, `mounted`-Prüfungen |

### Sprachen in Entwicklung {#incubating-languages}

| Profil | Regel-IDs | Status | Besonderheiten |
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | In Entwicklung | `.ems`, `namespace`/`use`, Semikolons, Datenklassen, AST-Makros, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Geplantes Design | `.ev`, `method<Type>`, `where`, Result, `scoped`, Task-Lebenszyklen |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | In Entwicklung | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, Pakete und Imports, `.nvh`-Komponenten, `.nvmd`-Markdown-Inhalte |

Siehe auch die [Übersicht der Sprachprofile](languages/README.md), [Tooling und Schweregrade](tooling.md) und [CHANGELOG.md](../../CHANGELOG.md).

## Spezifikation und Pflege {#specification-and-maintenance}

Diese Themendateien in `docs/code-style/` sind die **Single Source of Truth** für den Pureline-Coding-Standard. Die versionierte monolithische Referenz [Pureline-Spezifikation 1.8](../../PURELINE_SPECIFICATION_1.8.md) wird direkt aus diesen Dateien erzeugt, sodass beide Ansichten strikt synchron bleiben.

Wenn du die Vorgaben überarbeitest, bearbeite die Themen- oder Profildatei in `docs/code-style/` und führe anschließend aus:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Nummeriere bestehende Regel-IDs nicht neu und mache aus Review-Heuristiken keine harten Verstöße.
