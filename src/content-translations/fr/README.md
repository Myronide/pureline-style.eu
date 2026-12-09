# Pureline Code Style

La norme de code Pureline 1.8, organisée par thème et par langage. Commencez par la [vue d'ensemble](overview.md), lisez les règles communes fondamentales, puis appliquez les profils de langage et de framework concernés.

**Flux linéaire. Intention explicite. Bruit minimal. Petites unités. Responsabilité claire. Cohésion avant la taille.**

## Comment appliquer ce guide {#how-to-apply-this-guide}

- Les règles communes fondamentales s'appliquent partout où le langage les supporte naturellement.
- La syntaxe native du langage, les formateurs canoniques du langage (`PL-FMT-002`) et les exceptions explicites d'un profil ont priorité. Par exemple, Crystal autorise les guards postfixes simples, Rust autorise `let ... else` et suit `rustfmt`, et Emvus autorise les points-virgules facultatifs.
- Les profils en couches héritent explicitement de leurs profils de base (par exemple, TypeScript étend JavaScript ; React, Angular et Vue étendent TypeScript et JavaScript ; Flutter étend Dart).
- Les fourchettes de taille des fonctions et des classes sont des heuristiques de revue (sévérité `heuristic`). Gardez ensemble la logique cohérente ; le nombre de lignes seul n'est pas une violation.
- Conservez les identifiants de règle stables dans les revues, les diagnostics et les suppressions `pureline-ignore <RULE-ID>: <reason>`. Voir [outillage et sévérité](tooling.md).

## Règles communes {#shared-rules}

| Guide | Identifiants de règle | Contenu |
|---|---|---|
| [Principes fondamentaux](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Principes et invariants transversaux à tous les langages |
| [Flux de contrôle](core/control-flow.md) | `PL-CF-001`–`PL-CF-003` | Guard clauses, éviter les `else` inutiles, blocs explicites |
| [Nommage](core/naming.md) | `PL-NAME-001` | Noms significatifs et conventions locales |
| [Fonctions](core/functions.md) | `PL-FN-001` | Une seule responsabilité et heuristiques de taille |
| [Classes et modules](core/structure.md) | `PL-STRUCT-001`–`PL-STRUCT-003` | Frontières de responsabilité, densité des dossiers, cohésion avant la taille |
| [Mise en forme](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` | Appels compacts, regroupement sémantique, priorité au formateur canonique |
| [Commentaires](core/comments.md) | `PL-DOC-001` | Expliquer pourquoi un comportement inhabituel est nécessaire |
| [Architecture](core/architecture.md) | `PL-ARCH-001`–`PL-ARCH-003` | Abstractions justifiées, sens des dépendances, dépendances explicites |
| [État et effets de bord](core/state-and-side-effects.md) | `PL-STATE-001`–`PL-STATE-002` | Effets de bord visibles et immuabilité par défaut |
| [Gestion des erreurs](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Échouer tôt avec du contexte, erreurs attendues vs bugs, ne jamais ignorer une erreur |
| [Cycle de vie et concurrence](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Symétrie des ressources, concurrence structurée, exécuteurs non bloquants |
| [Tests](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Tests centrés sur le comportement, noms de tests et fixtures clairs |
| [Frontières de sécurité](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Validation des entrées aux frontières, garder les secrets hors du code et des logs |
| [Performance](core/performance.md) | `PL-PERF-001` | Optimisation délibérée et mesurée des chemins critiques |

## Règles propres à chaque langage {#language-specific-rules}

### Langages de programmation {#programming-languages}

| Profil | Identifiants de règle | Étend | Points particuliers |
|---|---|---|---|
| [Java](languages/java.md) | `PL-JAVA-001`–`PL-JAVA-011` | Core | Records, interfaces préfixées par `I`, gestion de null, concurrence, symétrie du cycle de vie, outillage |
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` | Core | Accolades, points-virgules, `const`, async/await, callbacks, outillage |
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` | Core, JavaScript | Types explicites ou inférés, `unknown`, interfaces et unions, outillage |
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` | Core | Guards d'erreur, nommage idiomatique, petites interfaces côté consommateur, `defer`, goroutines, densité, outillage |
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` | Core | Guards postfixes, `snake_case`, inférence, gestion de nil, macros, outillage |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Core | Ownership, Result/Option, pattern matching, `rustfmt`, RAII, async et FFI, types d'erreur, lints centralisés, sûreté à l'annulation, emplacement des tests |
| [Python](languages/python.md) | `PL-PY-001`–`PL-PY-012` | Core | Nommage PEP 8, guard clauses, annotations de types, exceptions précises, dataclasses, `ruff` et vérificateurs de types |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Core | Nommage .NET, types référence nullables, records, `using`, async avec Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Core | Propriété explicite du tas, codes d'erreur, guard clauses, `clang-format` et `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Core | RAII, propriété unique, `const` par défaut, `std::expected`, séparation des en-têtes |
| [Kotlin](languages/kotlin.md) | `PL-KT-001`–`PL-KT-011` | Core | `val` plutôt que `var`, data classes, types scellés, null safety, `ktlint` et `detekt` |
| [Swift](languages/swift.md) | `PL-SW-001`–`PL-SW-011` | Core | `let` plutôt que `var`, `guard let`, types valeur, contrôle d'accès, `swift-format` et SwiftLint |
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` | Core | `final` et `const`, null safety saine, paramètres nommés, types scellés |
| [Lua](languages/lua.md) | `PL-LUA-001`–`PL-LUA-012` | Core | Local par défaut, tables de module, vérifications nil explicites, `luacheck` et StyLua |
| [GDScript](languages/gdscript.md) | `PL-GD-001`–`PL-GD-010` | Core | Typage statique, `@export`, `@onready`, signaux, `gdformat` et `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Core | Immuable par défaut, types résultat, `or {}`, types option, `v fmt` |

### Balisage web et interface utilisateur {#web-and-ui-markup}

| Profil | Identifiants de règle | Étend | Points particuliers |
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Core | Éléments sémantiques, une seule structure de titres, étiquettes, texte alternatif, en-tête du document, validation |
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Core | Tokens, couches de cascade, faible spécificité, pas de `!important`, propriétés logiques, mouvement réduit |
| [QML](languages/qml.md) | `PL-QML-001`–`PL-QML-011` | Core | Composants Qt 6, `required property`, bindings, tokens Theme, layouts, `qmllint` |

### Frameworks {#frameworks}

| Profil | Identifiants de règle | Étend | Points particuliers |
|---|---|---|---|
| [React](languages/react.md) | `PL-REACT-001`–`PL-REACT-015` | Core, JavaScript, TypeScript | React 19 avec TypeScript strict : guards, hooks, effets, props, contexte, clés, rendu pur, routage, outillage |
| [Angular](languages/angular.md) | `PL-NG-001`–`PL-NG-009` | Core, JavaScript, TypeScript | Composants standalone, signals, OnPush, formulaires typés, `ng lint` |
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` | Core, JavaScript, TypeScript | `<script setup lang="ts">`, props typées, computed, composables, Pinia |
| [Astro](languages/astro.md) | `PL-AS-001`–`PL-AS-009` | Core, HTML, CSS, TypeScript | Frontmatter typé, statique par défaut, îlots explicites, styles à portée limitée, collections de contenu |
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` | Core, Dart | Petites méthodes build, widgets `const`, une seule approche d'état, vérifications `mounted` |

### Langages en incubation {#incubating-languages}

| Profil | Identifiants de règle | Statut | Points particuliers |
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | En incubation | `.ems`, `namespace`/`use`, points-virgules, classes de données, macros AST, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Conception envisagée | `.ev`, `method<Type>`, `where`, Result, `scoped`, cycles de vie des tâches |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | En incubation | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, packages et imports, composants `.nvh`, contenu Markdown `.nvmd` |

Voir aussi la [vue d'ensemble des profils de langage](languages/README.md), [outillage et sévérité](tooling.md) et [CHANGELOG.md](../../CHANGELOG.md).

## Spécification et maintenance {#specification-and-maintenance}

Ces fichiers thématiques dans `docs/code-style/` constituent la **source unique de vérité** pour la norme de code Pureline. La référence monolithique versionnée [Spécification Pureline 1.8](../../PURELINE_SPECIFICATION_1.8.md) est générée directement à partir de ces fichiers afin que les deux vues restent strictement synchronisées.

Lorsque vous révisez une recommandation, modifiez le fichier thématique ou de profil dans `docs/code-style/`, puis exécutez :

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Ne renumérotez pas les identifiants de règle existants et ne transformez pas des heuristiques de revue en violations strictes.
