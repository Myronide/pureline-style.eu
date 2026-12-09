# Pureline Code Style

Lo standard di codifica Pureline 1.8, organizzato per argomento e per linguaggio. Parti dalla [panoramica](overview.md), leggi le regole fondamentali condivise, poi applica i profili di linguaggio e framework pertinenti.

**Flusso lineare. Intento esplicito. Rumore minimo. Unità piccole. Responsabilità chiara. Coesione prima della dimensione.**

## Come applicare questa guida {#how-to-apply-this-guide}

- Le regole fondamentali condivise valgono ovunque il linguaggio le supporti in modo naturale.
- La sintassi nativa del linguaggio, i formatter canonici del linguaggio (`PL-FMT-002`) e le eccezioni esplicite del profilo hanno la precedenza. Ad esempio, Crystal ammette semplici guardie postfisse, Rust ammette `let ... else` e segue `rustfmt`, ed Emvus ammette i punti e virgola facoltativi.
- I profili a strati ereditano esplicitamente i propri profili base (ad esempio, TypeScript estende JavaScript; React, Angular e Vue estendono TypeScript e JavaScript; Flutter estende Dart).
- Gli intervalli di dimensione per funzioni e classi sono euristiche di revisione (gravità `heuristic`). Tieni insieme la logica coesa: il numero di righe da solo non è una violazione.
- Conserva gli ID stabili delle regole nelle revisioni, nelle diagnostiche e nelle soppressioni `pureline-ignore <RULE-ID>: <reason>`. Vedi [strumenti e gravità](tooling.md).

## Regole condivise {#shared-rules}

| Guida | ID delle regole | Contenuto |
|---|---|---|
| [Principi fondamentali](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Principi trasversali ai linguaggi e invarianti |
| [Controllo di flusso](core/control-flow.md) | `PL-CF-001`–`PL-CF-003` | Guard clause, evitare `else` superfluo, blocchi espliciti |
| [Nomi](core/naming.md) | `PL-NAME-001` | Nomi significativi e convenzioni locali |
| [Funzioni](core/functions.md) | `PL-FN-001` | Una sola responsabilità ed euristiche sulle dimensioni |
| [Classi e moduli](core/structure.md) | `PL-STRUCT-001`–`PL-STRUCT-003` | Confini di responsabilità, densità delle cartelle, Coesione prima della dimensione |
| [Formattazione](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` | Chiamate compatte, raggruppamento semantico, precedenza del formatter canonico |
| [Commenti](core/comments.md) | `PL-DOC-001` | Spiegare perché un comportamento insolito è necessario |
| [Architettura](core/architecture.md) | `PL-ARCH-001`–`PL-ARCH-003` | Astrazioni giustificate, direzione delle dipendenze, dipendenze esplicite |
| [Stato ed effetti collaterali](core/state-and-side-effects.md) | `PL-STATE-001`–`PL-STATE-002` | Effetti collaterali visibili e immutabilità per impostazione predefinita |
| [Gestione degli errori](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Fallire subito con contesto, errori attesi contro bug, non scartare mai gli errori |
| [Ciclo di vita e concorrenza](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Simmetria delle risorse, concorrenza strutturata, esecutori non bloccanti |
| [Test](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Test incentrati sul comportamento, nomi chiari per test e fixture |
| [Confini di sicurezza](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Validazione degli input ai confini, tenere i segreti fuori da codice e log |
| [Prestazioni](core/performance.md) | `PL-PERF-001` | Ottimizzazione deliberata e misurata dei percorsi critici |

## Regole specifiche per linguaggio {#language-specific-rules}

### Linguaggi di programmazione {#programming-languages}

| Profilo | ID delle regole | Estende | Indicazioni particolari |
|---|---|---|---|
| [Java](languages/java.md) | `PL-JAVA-001`–`PL-JAVA-011` | Core | Record, interfacce con prefisso `I`, gestione del null, concorrenza, simmetria del ciclo di vita, strumenti |
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` | Core | Parentesi graffe, punti e virgola, `const`, async/await, callback, strumenti |
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` | Core, JavaScript | Tipi espliciti o inferiti, `unknown`, interfacce e unioni, strumenti |
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` | Core | Guardie sugli errori, nomi idiomatici, piccole interfacce lato consumatore, `defer`, goroutine, densità, strumenti |
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` | Core | Guardie postfisse, `snake_case`, inferenza, gestione di nil, macro, strumenti |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Core | Ownership, Result/Option, pattern matching, `rustfmt`, RAII, async e FFI, tipi di errore, lint centralizzati, sicurezza della cancellazione, posizione dei test |
| [Python](languages/python.md) | `PL-PY-001`–`PL-PY-012` | Core | Nomi secondo PEP 8, guard clause, type hint, eccezioni specifiche, dataclass, `ruff` e type checker |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Core | Nomi .NET, tipi riferimento nullable, record, `using`, async con Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Core | Ownership esplicito dell'heap, codici di errore, guard clause, `clang-format` e `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Core | RAII, ownership unico, `const` per impostazione predefinita, `std::expected`, separazione degli header |
| [Kotlin](languages/kotlin.md) | `PL-KT-001`–`PL-KT-011` | Core | `val` al posto di `var`, data class, tipi sealed, null safety, `ktlint` e `detekt` |
| [Swift](languages/swift.md) | `PL-SW-001`–`PL-SW-011` | Core | `let` al posto di `var`, `guard let`, tipi valore, controllo degli accessi, `swift-format` e SwiftLint |
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` | Core | `final` e `const`, null safety solida, parametri con nome, tipi sealed |
| [Lua](languages/lua.md) | `PL-LUA-001`–`PL-LUA-012` | Core | Locale per impostazione predefinita, tabelle di modulo, controlli espliciti di nil, `luacheck` e StyLua |
| [GDScript](languages/gdscript.md) | `PL-GD-001`–`PL-GD-010` | Core | Tipizzazione statica, `@export`, `@onready`, segnali, `gdformat` e `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Core | Immutabile per impostazione predefinita, tipi result, `or {}`, tipi option, `v fmt` |

### Markup web e UI {#web-and-ui-markup}

| Profilo | ID delle regole | Estende | Indicazioni particolari |
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Core | Elementi semantici, un'unica struttura dei titoli, etichette, testo alternativo, head del documento, validazione |
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Core | Token, cascade layer, bassa specificità, niente `!important`, proprietà logiche, movimento ridotto |
| [QML](languages/qml.md) | `PL-QML-001`–`PL-QML-011` | Core | Componenti Qt 6, `required property`, binding, token del Theme, layout, `qmllint` |

### Framework {#frameworks}

| Profilo | ID delle regole | Estende | Indicazioni particolari |
|---|---|---|---|
| [React](languages/react.md) | `PL-REACT-001`–`PL-REACT-015` | Core, JavaScript, TypeScript | React 19 con TypeScript strict: guardie, hook, effetti, props, contesto, chiavi, render puro, routing, strumenti |
| [Angular](languages/angular.md) | `PL-NG-001`–`PL-NG-009` | Core, JavaScript, TypeScript | Componenti standalone, signal, OnPush, form tipizzati, `ng lint` |
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` | Core, JavaScript, TypeScript | `<script setup lang="ts">`, props tipizzate, computed, composable, Pinia |
| [Astro](languages/astro.md) | `PL-AS-001`–`PL-AS-009` | Core, HTML, CSS, TypeScript | Frontmatter tipizzato, statico per impostazione predefinita, isole esplicite, stili con ambito, content collection |
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` | Core, Dart | Metodi build piccoli, widget `const`, un solo approccio allo stato, controlli su `mounted` |

### Linguaggi in incubazione {#incubating-languages}

| Profilo | ID delle regole | Stato | Indicazioni particolari |
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | In incubazione | `.ems`, `namespace`/`use`, punti e virgola, classi di dati, macro AST, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Progetto previsto | `.ev`, `method<Type>`, `where`, Result, `scoped`, cicli di vita dei task |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | In incubazione | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, pacchetti e import, componenti `.nvh`, contenuto Markdown `.nvmd` |

Vedi anche la [panoramica dei profili dei linguaggi](languages/README.md), [strumenti e gravità](tooling.md) e [CHANGELOG.md](../../CHANGELOG.md).

## Specifica e manutenzione {#specification-and-maintenance}

Questi file tematici in `docs/code-style/` sono l'**unica fonte di verità** per lo standard di codifica Pureline. Il riferimento monolitico versionato [Specifica Pureline 1.8](../../PURELINE_SPECIFICATION_1.8.md) viene generato direttamente da questi file, così entrambe le viste restano rigorosamente sincronizzate.

Quando rivedi le indicazioni, modifica il file tematico o del profilo in `docs/code-style/`, quindi esegui:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Non rinumerare gli ID delle regole esistenti e non trasformare le euristiche di revisione in violazioni rigide.
