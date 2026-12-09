# Tooling, Schweregrade und stabile Regel-IDs

[Code-Style-Leitfaden](README.md) · [Originalspezifikation 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Tooling-Modell {#tooling-model}

Das Pureline-Tooling soll dieselbe Regelspezifikation gemeinsam nutzen, und zwar in:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Diagnosen sollen auf stabile Regel-IDs verweisen.

Beispiel:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

So bleiben Website, CLI, Formatter, Linter und IDE-Integrationen konsistent.

## Regelschweregrad und Durchsetzung {#rule-severity-and-enforcement}

Pureline-Regeln fallen in drei Schweregradklassen, damit das Tooling echte Fehler strikt durchsetzt und Designhinweise pragmatisch bleiben:

| Klasse | Bedeutung | Verhalten im Tooling | Beispiele |
|---|---|---|---|
| `required` | Klare Regel zu Korrektheit, Sicherheit oder Basisstil | Lässt CI- / Build-Prüfungen fehlschlagen | `PL-JS-003` (kein `var`), `PL-PY-004` (kein nacktes `except`), `PL-ERR-003` (kein stilles Verwerfen von Fehlern), `PL-SEC-002` (keine fest codierten Geheimnisse) |
| `recommended` | Standardkonvention von Pureline | Warnt oder schlägt fehl, sofern nicht mit dokumentierter Begründung unterdrückt | `PL-CF-002` (`else` vermeiden), `PL-STRUCT-002` (Standardlimits für Ordnerdichte), `PL-TS-001` (`any` vermeiden) |
| `heuristic` | Review-Signal für Design und Kohäsion | Nur informativer Hinweis; **niemals** ein harter Verstoß oder automatisches Refactoring | `PL-STRUCT-003` (Kohäsion vor Größe), `PL-FN-001` (Zeilenbereiche für Funktionen) |

Jede Regel wird über den leichtgewichtigsten verlässlichen Mechanismus der jeweiligen Sprache durchgesetzt:

- `formatter`: kanonischer Sprach-Formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker`: Compiler oder statischer Typchecker (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: Linter aus dem Ökosystem (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check`: sprachbewusste AST-Prüfung durch Pureline
- `review`: menschliches oder KI-gestütztes Code-Review

## Sprachübergreifender Unterdrückungsstandard {#cross-language-suppression-standard}

Wenn eine Ausnahme von einer `recommended`- oder `required`-Regel wirklich gerechtfertigt ist, unterdrücke nur diese konkrete Regel-ID im engstmöglichen Bereich und gib immer eine kurze Begründung an:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Beispiele für verschiedene Kommentarsyntaxen:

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

Unterdrückungen ohne Regel-ID oder ohne Begründung sind ungültig. Pauschale dateiweite Unterdrückungen sollten im Review abgelehnt werden. Aus Gründen der Abwärtskompatibilität unterstützt Novus weiterhin `// pureline:allow-else <reason>` neben `pureline-ignore`.

## Sprachspezifische Tooling-Hinweise {#language-specific-tooling-notes}

**Novus-Tooling:** Der Novus-Language-Server meldet `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002` und `PL-NAME-001` unter der Quelle `pureline`, sobald `novus.pureline.enabled` gesetzt ist. `.nvmd`-Seiten werden über die `.nvh` geprüft, die aus ihnen erzeugt wird, und der Generator meldet Fehler in der jeweiligen `.nvmd`-Zeile. Die Schwellenwerte (30/50 Zeilen pro Methode, 200 Zeilen pro Datei, 10 Dateien pro Ordner) sind Standardwerte, die Projekte anpassen dürfen; die Ausnahme `// pureline:allow-else <reason>` muss eine Begründung enthalten.

**Tooling-Anforderung für Emerald und Emvus:** Verwende getrennte Grammatiken für `.ems` und `.ev`. Der Checker muss echte Syntax und aufgelöste AST-Konstrukte von textuellen Doppelgängern unterscheiden; makrogenerierte Deklarationen, inferierte Tupel-/Listenformen, optionale Klammern bei Methodendeklarationen und optionale Emvus-Semikolons erfordern sprachbewusste Verarbeitung. Bestehende und neu hinzugefügte Profil-IDs müssen in allen Werkzeugen konsistente Diagnosen erzeugen.

**Versionierung:** Bestehende Regel-IDs werden niemals neu nummeriert. Siehe [CHANGELOG.md](../../CHANGELOG.md) für die vollständige Versionshistorie von 1.4 bis 1.8.
