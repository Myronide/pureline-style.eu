# Tooling, Severity, and Stable Rule IDs

[Code-Stil-Anleitung](README.md) · [Original-Spezifikation 2.0](../../PURELINE_SPECIFICATION_2.0.md)

## Tooling Model

Pureline tooling should share the same rule specification across:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Diagnostics should reference stable rule IDs.

Beispiel:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

This allows the website, CLI, formatter, linter, and IDE integrations to stay consistent.

## Rule Severity and Enforcement

Pureline-Regeln fallen in drei Schwereklassen, so dass Werkzeugen echte Mängel streng durchsetzt, während Design-Leitungen pragmatisch bleiben:

|Klasse|Bedeutung|Werkzeugverhalten|Beispiele|
|---|---|---|---|
| `required` |Klare Korrektheit, Sicherheit oder Grundeinstellung|Fehler bei CI / build checks|`PL-JS-003` (kein `var`), `PL-PY-004` (kein bloßes `except`), `PL-ERR-003` (kein stiller Fehlerrückwurf), `PL-SEC-002` (kein festkodierte Geheimnisse)|
| `recommended` |Standard Pureline Konvention|Warnt oder versagt, es sei denn, mit einem dokumentierten Grund unterdrückt|`PL-CF-002` (vermeiden `else`), `PL-STRUCT-002` (Standards für die Faltdichte), `PL-TS-001` (vermeiden `any`)|
| `heuristic` |Signal für die Überprüfung von Design und Kohäsion|Nur Informationshinweis; **never** ein harter Verstoß oder automatischer Refaktor|`PL-STRUCT-003` (Kohäsion über Größe), `PL-FN-001` (Funktionslinien-Zählungsbereiche)|

Jede Regel wird durch den leichtesten zuverlässigen Mechanismus für die Sprache durchgesetzt:

- `formatter`: kanonischen Sprachformer (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`)
- `typechecker`: Compiler oder statischer Typprüfer (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: Ökosysteminter (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`)
- `ast-check`: Pureline Sprach-Bewusst-Prüfung AST
- `review`: Überprüfung des menschlichen oder KI-unterstützten Codes

## Standard der bereichsübergreifenden Unterdrückung

Wenn eine Ausnahme von einer `recommended`- oder `required`-Regel wirklich gerechtfertigt ist, unterdrücken Sie nur diese spezifische Regel-ID am engsten Umfang und enthalten immer einen kurzen Grund:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Beispiele für die Kommentarsyntaxen:

```ts
// pureline-ignore PL-CF-002: symmetric state transition branch
```

```python
# pureline-ignore PL-PY-007: dynamic third-party webhook payload normalized below
```

```css
/* pureline-ignore PL-CSS-004: utility class intentionally overrides component spacing */
```

Unterdrückungen ohne Regel-ID oder ohne Grund sind ungültig. Blanket file-wide suppressions should be rejected in review. For backward compatibility, Novus continues to support `// pureline:allow-else <reason>` alongside `pureline-ignore`.

## Language-Specific Tooling Notes

**Novus tooling:** the Novus language server reports `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002`, and `PL-NAME-001` under source `pureline` when `novus.pureline.enabled` is set. `.nvmd` pages are checked through the `.nvh` they generate, and the generator reports errors at the `.nvmd` line. Its thresholds (30/50 lines per method, 200 lines per file, 10 files per folder) are defaults that projects may tune; the `// pureline:allow-else <reason>` exemption must carry a reason.

**Emerald and Emvus tooling requirement:** use separate grammars for `.ems` and `.ev`. The checker must distinguish real syntax and resolved AST constructs from textual lookalikes; macro-generated declarations, inferred tuple/list forms, optional method-declaration parentheses, and optional Emvus semicolons require language-aware handling. Existing and newly added profile IDs must produce consistent diagnostics across tools.

**Versioning:** Existing rule IDs are never renumbered. See [CHANGELOG.md](../../CHANGELOG.md) for the complete version history from 1.4 through 2.0.
