# Pureline Code Style

The Pureline 1.8 coding standard, organized by topic and language. Start with the [overview](overview.md), read the shared core rules, then apply the relevant language and framework profiles.

**Linear Flow. Explicit Intent. Minimal Noise. Small Units. Clear Ownership. Cohesion over Size.**

## How to apply this guide

- Shared core rules apply wherever the language supports them naturally.
- Language-native syntax, canonical language formatters (`PL-FMT-002`), and explicit profile exceptions take precedence. For example, Crystal allows simple postfix guards, Rust allows `let ... else` and follows `rustfmt`, and Emvus allows optional semicolons.
- Layered profiles inherit their base profiles explicitly (for example, TypeScript extends JavaScript; React, Angular, and Vue extend TypeScript and JavaScript; Flutter extends Dart).
- Function and class size ranges are review heuristics (`heuristic` severity). Keep cohesive logic together; line count alone is not a violation.
- Preserve stable rule IDs in reviews, diagnostics, and `pureline-ignore <RULE-ID>: <reason>` suppressions. See [tooling and severity](tooling.md).

## Shared rules

| Guide |ID regola| Contents |
|---|---|---|
| [Core principles](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Cross-language principles and invariants |
|[Fonte di controllo](core/control-flow.md)| `PL-CF-001`–`PL-CF-003` | Guard clauses, avoiding unnecessary `else`, explicit blocks |
|[Naming](core/naming.md)| `PL-NAME-001` |Nomi significativi e convenzioni locali|
|[Functions](core/functions.md)| `PL-FN-001` | One responsibility and size heuristics |
|[Classi e moduli](core/structure.md)| `PL-STRUCT-001`–`PL-STRUCT-003` |Limiti di responsabilità, densità delle cartelle, Coesione su dimensione|
|[Formattare](core/formatting.md)| `PL-FMT-001`–`PL-FMT-002` | Compact calls, semantic grouping, canonical formatter precedence |
|[Commenti](core/comments.md)| `PL-DOC-001` | Explain why unusual behaviour is necessary |
|[Architecture](core/architecture.md)| `PL-ARCH-001`–`PL-ARCH-003` |Astrazione giustificata, direzione della dipendenza, dipendenze esplicite|
|[Effetti di stato e di origine](core/state-and-side-effects.md)| `PL-STATE-001`–`PL-STATE-002` | Visible side effects and immutability by default |
| [Error handling](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Fail early with context, expected failures vs. bugs, never discard errors |
| [Lifecycle and concurrency](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Resource symmetry, structured concurrency, non-blocking executors |
| [Testing](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Behaviour-focused tests, clear test names and fixtures |
| [Security boundaries](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Boundary input validation, keeping secrets out of code and logs |
|[Prestazione](core/performance.md)| `PL-PERF-001` | Deliberate, measured optimization of hot paths |

## Norme specifiche per le lingue

### Programming languages

|Profilo|ID regola| Extends |Orientamenti particolari|
|---|---|---|---|
|[Java](languages/java.md)| `PL-JAVA-001`–`PL-JAVA-011` | Core | Records, `I`-prefixed interfaces, null handling, concurrency, lifecycle symmetry, tooling |
|[JavaScript](languages/javascript.md)| `PL-JS-001`–`PL-JS-008` | Core | Braces, semicolons, `const`, async/await, callbacks, tooling |
|[TypeScript](languages/typescript.md)| `PL-TS-001`–`PL-TS-008` | Core, JavaScript | Explicit or inferred types, `unknown`, interfaces and unions, tooling |
|[Go](languages/go.md)| `PL-GO-001`–`PL-GO-011` | Core | Error guards, idiomatic naming, small consumer interfaces, `defer`, goroutines, density, tooling |
|[Crystal](languages/crystal.md)| `PL-CR-001`–`PL-CR-009` | Core | Postfix guards, `snake_case`, inference, nil handling, macros, tooling |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Core | Ownership, Result/Option, pattern matching, `rustfmt`, RAII, async and FFI, error types, central lints, cancellation safety, test placement |
|[Python](languages/python.md)| `PL-PY-001`–`PL-PY-012` | Core | PEP 8 naming, guard clauses, type hints, specific exceptions, dataclasses, `ruff` and type checkers |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Core | .NET naming, nullable reference types, records, `using`, async with Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Core | Explicit heap ownership, error codes, guard clauses, `clang-format` and `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Core | RAII, unique ownership, `const` by default, `std::expected`, header split |
|[Kotlin](languages/kotlin.md) (CZ)| `PL-KT-001`–`PL-KT-011` | Core | `val` over `var`, data classes, sealed types, null safety, `ktlint` and `detekt` |
|[Swift](languages/swift.md) (CZ)| `PL-SW-001`–`PL-SW-011` | Core | `let` over `var`, `guard let`, value types, access control, `swift-format` and SwiftLint |
|[Dart](languages/dart.md)| `PL-DART-001`–`PL-DART-012` | Core |`final` e `const`, sicurezza del suono nulla, parametri nominati, tipi sigillati|
|[Lua](languages/lua.md)| `PL-LUA-001`–`PL-LUA-012` | Core | Local by default, module tables, explicit nil checks, `luacheck` and StyLua |
|[GLScript](languages/gdscript.md)| `PL-GD-001`–`PL-GD-010` | Core | Static typing, `@export`, `@onready`, signals, `gdformat` and `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Core |Immutabile per impostazione predefinita, tipi di risultato, `or {}`, tipi di opzione, `v fmt`|

### Web and UI markup

|Profilo|ID regola| Extends |Orientamenti particolari|
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Core |Elementi semantici, struttura di una sola rubrica, etichette, testo alt, testa del documento, convalida|
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Core |Token, livelli a cascata, bassa specificità, senza `!important`, proprietà logiche, movimento ridotto|
|[QML](languages/qml.md)| `PL-QML-001`–`PL-QML-011` | Core | Qt 6 components, `required property`, bindings, Theme tokens, layouts, `qmllint` |

### Frameworks

|Profilo|ID regola| Extends |Orientamenti particolari|
|---|---|---|---|
|[React](languages/react.md)| `PL-REACT-001`–`PL-REACT-015` | Core, JavaScript, TypeScript |Reagisci 19 con TypeScript severo: guards, hooks, effects, props, context, keys, pure render, routing, tooling |
|[Angolare](languages/angular.md) (A) (A) (A)| `PL-NG-001`–`PL-NG-009` | Core, JavaScript, TypeScript |Componenti standalone, segnali, OnPush, forme digitate, `ng lint`|
|[Vue](languages/vue.md) (CZ) (CZ) (CZ)| `PL-VUE-001`–`PL-VUE-010` | Core, JavaScript, TypeScript |`<script setup lang="ts">`, puntelli digitati, calcolati, composables, Pinia|
|[Astro](languages/astro.md)| `PL-AS-001`–`PL-AS-009` | Core, HTML, CSS, TypeScript |Frontmatter digitato, statico per impostazione predefinita, isole esplicite, stili a scopo, collezioni di contenuti|
|[Flutter](languages/flutter.md)| `PL-FLUT-001`–`PL-FLUT-010` | Core, Dart | Small build methods, `const` widgets, one state approach, `mounted` checks |

### Incubating languages

|Profilo|ID regola| Status |Orientamenti particolari|
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | Incubating | `.ems`, `namespace`/`use`, semicolons, data classes, AST macros, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Intended design | `.ev`, `method<Type>`, `where`, Result, `scoped`, task lifecycles |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | Incubating | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, packages and imports, `.nvh` components, `.nvmd` Markdown content |

See also the [language profile overview](languages/README.md), [tooling and severity](tooling.md), and [CHANGELOG.md](../../CHANGELOG.md).

## Specifiche e manutenzione

These topic files in `docs/code-style/` are the **single source of truth** for the Pureline coding standard. The versioned monolithic reference [Pureline Specification 1.8](../../PURELINE_SPECIFICATION_1.8.md) is generated directly from these files so both views stay strictly in sync.

When revising guidance, edit the topic or profile file in `docs/code-style/`, then run:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Do not renumber existing rule IDs or turn review heuristics into hard violations.
