# Tooling, Severity, and Stable Rule IDs

[Code style guide](README.md) · [Original specification 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Modèle d'outillage

L'outillage Pureline devrait partager la même spécification de règle dans l'ensemble :

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Les diagnostics doivent renvoyer des ID de règles stables.

Exemple :

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

Cela permet au site Web, CLI, format, linter et les intégrations IDE de rester cohérents.

## Rule Severity and Enforcement

Pureline rules fall into three severity classes so tooling enforces real defects strictly while keeping design guidance pragmatic:

| Class | Meaning | Tooling behaviour | Examples |
|---|---|---|---|
| `required` | Clear correctness, safety, or baseline style rule | Fails CI / build checks | `PL-JS-003` (no `var`), `PL-PY-004` (no bare `except`), `PL-ERR-003` (no silent error discard), `PL-SEC-002` (no hardcoded secrets) |
| `recommended` | Default Pureline convention | Warns or fails unless suppressed with a documented reason | `PL-CF-002` (avoid `else`), `PL-STRUCT-002` (folder density defaults), `PL-TS-001` (avoid `any`) |
| `heuristic` | Design and cohesion review signal | Informational notice only; **never** a hard violation or automatic refactor | `PL-STRUCT-003` (Cohesion over Size), `PL-FN-001` (function line-count ranges) |

Each rule is enforced through the lightest reliable mechanism for the language:

- `formatter`: canonical language formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker`: compiler or static type checker (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: ecosystem linter (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check`: Pureline language-aware AST inspection
- `review`: human or AI-assisted code review

## Cross-Language Suppression Standard

When an exception to a `recommended` or `required` rule is genuinely justified, suppress only that specific rule ID at the narrowest scope and always include a short reason:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Examples across comment syntaxes:

```ts
// pureline-ignore PL-CF-002: symmetric state transition branch
```

```python
# pureline-ignore PL-PY-007: dynamic third-party webhook payload normalized below
```

```lua
-- pureline-ignore PL-LUA-003: external C host provides this global handle
```

```css
/* pureline-ignore PL-CSS-004: utility class intentionally overrides component spacing */
```

Suppressions without a rule ID or without a reason are invalid. Blanket file-wide suppressions should be rejected in review. For backward compatibility, Novus continues to support `// pureline:allow-else <reason>` alongside `pureline-ignore`.

## Language-Specific Tooling Notes

**Novus tooling:** the Novus language server reports `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002`, and `PL-NAME-001` under source `pureline` when `novus.pureline.enabled` is set. Les pages `.nvmd` sont vérifiées par le biais de la `.nvh` qu'elles génèrent, et le générateur signale des erreurs à la ligne `.nvmd`. Ses seuils (30/50 lignes par méthode, 200 lignes par fichier, 10 fichiers par dossier) sont des valeurs par défaut que les projets peuvent régler; l'exemption `// pureline:allow-else <reason>` doit porter une raison.

**Emerald et Emvus :** utilisent des grammaires séparées pour `.ems` et `.ev`. Le vérificateur doit distinguer la syntaxe réelle et les constructions AST résolues des looks textuels; les déclarations macro-générées, les formulaires de tuple/liste inférés, les parenthèses facultatives de déclaration de méthode et les semi-colons optionnels Emvus nécessitent une manipulation language-aware. Les ID de profil existants et nouvellement ajoutés doivent produire des diagnostics cohérents entre les outils.

**Versioning:** Existing rule IDs are never renumbered. See [CHANGELOG.md](../../CHANGELOG.md) for the complete version history from 1.4 through 1.8.
