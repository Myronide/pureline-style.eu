# Profili dei linguaggi

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

Scegli il profilo del tuo linguaggio dall'[indice della guida](../README.md#language-specific-rules). TypeScript eredita JavaScript oltre al nucleo condiviso; React, Angular e Vue si basano su TypeScript e JavaScript; Flutter si basa su Dart. Mantieni separati i profili di Emerald ed Emvus.

## Profili dei linguaggi {#language-profiles}

```text
Pureline Core
│
├── Pureline Java
│   ├── Records and modern Java
│   ├── I-prefixed interfaces
│   ├── Explicit null handling
│   ├── Virtual Threads and lifecycle symmetry
│   └── Formatter and static analysis in CI
│
├── Pureline JavaScript
│   ├── const-first
│   ├── semicolons and braces
│   ├── async/await
│   └── Prettier / Biome and ESLint in CI
│
├── Pureline TypeScript (on JavaScript)
│   ├── strong typing at boundaries
│   ├── deliberate inference
│   ├── unknown > any
│   ├── unions and interfaces
│   └── strict tsc and linting in CI
│
├── Pureline React (on JavaScript + TypeScript)
│   ├── components as named functions
│   ├── guards before markup
│   ├── hooks, derived state, effects
│   ├── pure render, typed props
│   └── React Hooks lint and strict type checks
│
├── Pureline Angular (on JavaScript + TypeScript)
│   ├── standalone components and OnPush
│   ├── signals for local and derived state
│   ├── typed reactive forms
│   └── ng lint and strict templates
│
├── Pureline Vue (on JavaScript + TypeScript)
│   ├── <script setup lang="ts">
│   ├── typed props and emits
│   ├── computed over watch, focused composables
│   └── Pinia for shared state, vue-tsc in CI
│
├── Pureline Astro
│   ├── typed linear frontmatter
│   ├── static by default, explicit islands
│   ├── scoped styles and content collections
│   └── astro check in CI
│
├── Pureline HTML
│   ├── semantic elements and heading order
│   ├── form labels and media alt text
│   ├── complete document head, behaviour out of markup
│   └── HTML validation in CI
│
├── Pureline CSS
│   ├── design tokens and cascade layers
│   ├── low specificity, no !important outside utilities
│   ├── logical properties and reduced motion
│   └── stylelint in CI
│
├── Pureline Go
│   ├── idiomatic error guards and %w wrapping
│   ├── small consumer-side interfaces
│   ├── defer and explicit goroutine ownership
│   └── gofmt, go vet, and golangci-lint
│
├── Pureline Crystal
│   ├── idiomatic postfix guards
│   ├── explicit blocks for complex flow
│   ├── nil guards and type inference
│   └── crystal tool format and Ameba
│
├── Pureline Rust
│   ├── Result / Option / ? and let-else guards
│   ├── ownership, borrowing, RAII
│   ├── exhaustive match and enums
│   ├── error types by crate role
│   ├── central lints, rustfmt / clippy
│   ├── cancellation-safe async lifecycles
│   └── test placement
│
├── Pureline Python
│   ├── PEP 8 naming and guard clauses
│   ├── type hints at boundaries, specific exceptions
│   ├── dataclasses and context managers
│   ├── structured async TaskGroup
│   └── ruff and strict type checking
│
├── Pureline C#
│   ├── .NET naming and nullable reference types
│   ├── records and using declarations
│   ├── async all the way with CancellationToken
│   └── dotnet format and Roslyn analyzers
│
├── Pureline C
│   ├── guard clauses and checked error codes
│   ├── explicit heap ownership and single cleanup exit
│   ├── const correctness and static linkage
│   └── clang-format, clang-tidy, -Wall -Wextra -Werror
│
├── Pureline C++
│   ├── RAII and unique ownership
│   ├── const by default and range-based for
│   ├── std::expected and clean header split
│   └── clang-format, clang-tidy, -Wall -Wextra -Werror
│
├── Pureline Kotlin
│   ├── val over var, data classes, sealed types
│   ├── null safety without !!
│   ├── named arguments and narrow extensions
│   └── ktlint and detekt
│
├── Pureline Swift
│   ├── let over var and explicit access control
│   ├── guard let and safe optional unwrapping
│   ├── value types by default, exhaustive switch
│   └── swift-format and SwiftLint
│
├── Pureline Dart
│   ├── final and const by default
│   ├── sound null safety without !
│   ├── named required parameters and sealed types
│   └── dart format and dart analyze
│
├── Pureline Flutter (on Dart)
│   ├── small pure build methods
│   ├── const widget classes over helper methods
│   ├── one state management approach, mounted checks
│   └── flutter analyze and widget tests
│
├── Pureline QML
│   ├── Qt 6 components, one root object per file
│   ├── required properties and declarative bindings
│   ├── Theme tokens and layouts
│   └── qmllint
│
├── Pureline Lua
│   ├── local by default and module tables
│   ├── explicit nil checks and guard clauses
│   ├── shallow tables and clear error returns
│   └── StyLua and luacheck
│
├── Pureline GDScript
│   ├── static typing everywhere
│   ├── @export, @onready, and typed signals
│   ├── shallow scene paths and small node scripts
│   └── gdformat and gdlint
│
├── Pureline V
│   ├── immutable by default
│   ├── Result / Option types with or {} guards
│   ├── explicit struct initialization
│   └── v fmt and v vet
│
├── Pureline Novus (.nv / .nvh / .nvmd)
│   ├── final / var / explicit types
│   ├── construct() and object literals
│   ├── packages and narrow imports
│   └── .nvh components with ref state
│
├── Pureline Emerald (.ems)
│   ├── namespace / use with ::
│   ├── typed declarations and semicolons
│   ├── data classes and AST macros
│   └── Flow-aware lifecycle clarity
│
└── Pureline Emvus (.ev)
    ├── method<Type> and where generics
    ├── Result, fail/success, scoped
    ├── data classes, dictionaries, tuples
    ├── AST macros
    └── fiber / virtual / thread
```
