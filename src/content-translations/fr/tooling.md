# Outillage, sévérité et identifiants de règle stables

[Guide de style de code](README.md) · [Spécification originale 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Modèle d'outillage {#tooling-model}

L'outillage Pureline doit partager la même spécification de règles entre :

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Les diagnostics doivent référencer des identifiants de règle stables.

Exemple :

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

Cela permet au site web, à la CLI, au formateur, au linter et aux intégrations IDE de rester cohérents.

## Sévérité des règles et mise en application {#rule-severity-and-enforcement}

Les règles Pureline se répartissent en trois classes de sévérité afin que l'outillage applique strictement les vrais défauts tout en gardant les recommandations de conception pragmatiques :

| Classe | Signification | Comportement de l'outillage | Exemples |
|---|---|---|---|
| `required` | Règle claire de correction, de sûreté ou de style de base | Fait échouer la CI / les vérifications de build | `PL-JS-003` (pas de `var`), `PL-PY-004` (pas de `except` nu), `PL-ERR-003` (pas d'erreur ignorée silencieusement), `PL-SEC-002` (pas de secrets en dur) |
| `recommended` | Convention Pureline par défaut | Avertit ou échoue sauf suppression accompagnée d'une raison documentée | `PL-CF-002` (éviter `else`), `PL-STRUCT-002` (valeurs par défaut de densité des dossiers), `PL-TS-001` (éviter `any`) |
| `heuristic` | Signal de revue sur la conception et la cohésion | Avis informatif uniquement ; **jamais** une violation stricte ni un refactoring automatique | `PL-STRUCT-003` (Cohésion avant la taille), `PL-FN-001` (fourchettes de lignes par fonction) |

Chaque règle est appliquée via le mécanisme le plus léger et fiable pour le langage :

- `formatter` : formateur canonique du langage (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker` : compilateur ou vérificateur de types statique (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter` : linter de l'écosystème (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check` : inspection AST Pureline consciente du langage
- `review` : revue de code humaine ou assistée par IA

## Standard de suppression transversal aux langages {#cross-language-suppression-standard}

Lorsqu'une exception à une règle `recommended` ou `required` est réellement justifiée, supprimez uniquement cet identifiant de règle précis à la portée la plus étroite et incluez toujours une courte raison :

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Exemples selon différentes syntaxes de commentaires :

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

Les suppressions sans identifiant de règle ou sans raison sont invalides. Les suppressions globales à l'échelle d'un fichier doivent être rejetées en revue. Pour assurer la rétrocompatibilité, Novus continue de prendre en charge `// pureline:allow-else <reason>` aux côtés de `pureline-ignore`.

## Notes d'outillage propres aux langages {#language-specific-tooling-notes}

**Outillage Novus :** le serveur de langage Novus signale `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002` et `PL-NAME-001` sous la source `pureline` lorsque `novus.pureline.enabled` est activé. Les pages `.nvmd` sont vérifiées à travers le `.nvh` qu'elles génèrent, et le générateur signale les erreurs à la ligne du `.nvmd`. Ses seuils (30/50 lignes par méthode, 200 lignes par fichier, 10 fichiers par dossier) sont des valeurs par défaut que les projets peuvent ajuster ; l'exemption `// pureline:allow-else <reason>` doit comporter une raison.

**Exigence d'outillage pour Emerald et Emvus :** utilisez des grammaires distinctes pour `.ems` et `.ev`. Le vérificateur doit distinguer la vraie syntaxe et les constructions AST résolues des faux-semblants textuels ; les déclarations générées par macro, les formes de tuple/liste inférées, les parenthèses facultatives dans les déclarations de méthode et les points-virgules facultatifs d'Emvus exigent un traitement conscient du langage. Les identifiants de profil existants et nouvellement ajoutés doivent produire des diagnostics cohérents d'un outil à l'autre.

**Versionnement :** les identifiants de règle existants ne sont jamais renumérotés. Voir [CHANGELOG.md](../../CHANGELOG.md) pour l'historique complet des versions de 1.4 à 1.8.
