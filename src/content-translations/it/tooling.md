# Strumenti, gravità e ID stabili delle regole

[Guida allo stile del codice](README.md) · [Specifica originale 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Modello degli strumenti {#tooling-model}

Gli strumenti Pureline dovrebbero condividere la stessa specifica delle regole in:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Le diagnostiche dovrebbero fare riferimento a ID di regola stabili.

Esempio:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

Così il sito web, la CLI, il formatter, il linter e le integrazioni con gli IDE restano coerenti tra loro.

## Gravità delle regole e applicazione {#rule-severity-and-enforcement}

Le regole Pureline rientrano in tre classi di gravità, così gli strumenti applicano rigorosamente i difetti reali mantenendo pragmatiche le linee guida di progettazione:

| Classe | Significato | Comportamento degli strumenti | Esempi |
|---|---|---|---|
| `required` | Regola chiara di correttezza, sicurezza o stile di base | Fa fallire CI / controlli di build | `PL-JS-003` (niente `var`), `PL-PY-004` (niente `except` nudo), `PL-ERR-003` (nessuno scarto silenzioso degli errori), `PL-SEC-002` (nessun segreto hardcoded) |
| `recommended` | Convenzione predefinita di Pureline | Avvisa o fallisce se non soppressa con un motivo documentato | `PL-CF-002` (evitare `else`), `PL-STRUCT-002` (limiti predefiniti di densità delle cartelle), `PL-TS-001` (evitare `any`) |
| `heuristic` | Segnale di revisione su progettazione e coesione | Solo avviso informativo; **mai** una violazione rigida o un refactoring automatico | `PL-STRUCT-003` (Coesione prima della dimensione), `PL-FN-001` (intervalli di righe per funzione) |

Ogni regola viene applicata tramite il meccanismo affidabile più leggero disponibile per il linguaggio:

- `formatter`: formatter canonico del linguaggio (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker`: compilatore o type checker statico (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: linter dell'ecosistema (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check`: ispezione AST di Pureline consapevole del linguaggio
- `review`: revisione del codice umana o assistita da AI

## Standard trasversale di soppressione {#cross-language-suppression-standard}

Quando un'eccezione a una regola `recommended` o `required` è realmente giustificata, sopprimi solo quello specifico ID di regola nell'ambito più ristretto possibile e includi sempre un breve motivo:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Esempi nelle diverse sintassi di commento:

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

Le soppressioni senza un ID di regola o senza un motivo non sono valide. Le soppressioni generiche a livello di intero file dovrebbero essere respinte in fase di revisione. Per retrocompatibilità, Novus continua a supportare `// pureline:allow-else <reason>` insieme a `pureline-ignore`.

## Note sugli strumenti specifici per linguaggio {#language-specific-tooling-notes}

**Strumenti per Novus:** il language server di Novus segnala `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002` e `PL-NAME-001` con la sorgente `pureline` quando `novus.pureline.enabled` è attivo. Le pagine `.nvmd` vengono controllate tramite il `.nvh` che generano, e il generatore segnala gli errori alla riga del `.nvmd`. Le sue soglie (30/50 righe per metodo, 200 righe per file, 10 file per cartella) sono valori predefiniti che i progetti possono regolare; l'esenzione `// pureline:allow-else <reason>` deve indicare un motivo.

**Requisito degli strumenti per Emerald ed Emvus:** usare grammatiche separate per `.ems` ed `.ev`. Il checker deve distinguere la sintassi reale e i costrutti AST risolti dalle somiglianze solo testuali; le dichiarazioni generate dalle macro, le forme inferite di tuple e liste, le parentesi facoltative nelle dichiarazioni di metodo e i punti e virgola facoltativi di Emvus richiedono una gestione consapevole del linguaggio. Gli ID dei profili esistenti e di quelli appena aggiunti devono produrre diagnostiche coerenti tra gli strumenti.

**Versionamento:** gli ID delle regole esistenti non vengono mai rinumerati. Vedi [CHANGELOG.md](../../CHANGELOG.md) per la cronologia completa delle versioni dalla 1.4 alla 1.8.
