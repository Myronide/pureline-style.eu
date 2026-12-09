# Tooling, ernst en vaste regel-ID's

[Codestijlgids](README.md) · [Oorspronkelijke specificatie 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Toolingmodel {#tooling-model}

Pureline-tooling moet dezelfde regelspecificatie delen voor:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Diagnostiek moet verwijzen naar vaste regel-ID's.

Voorbeeld:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

Zo blijven de website, de CLI, de formatter, de linter en de IDE-integraties consistent.

## Regelernst en handhaving {#rule-severity-and-enforcement}

Pureline-regels vallen in drie ernstklassen, zodat tooling echte fouten strikt afdwingt terwijl ontwerprichtlijnen pragmatisch blijven:

| Klasse | Betekenis | Toolinggedrag | Voorbeelden |
|---|---|---|---|
| `required` | Duidelijke correctheids-, veiligheids- of basisstijlregel | Laat CI- / buildcontroles falen | `PL-JS-003` (geen `var`), `PL-PY-004` (geen kale `except`), `PL-ERR-003` (geen stilzwijgend negeren van fouten), `PL-SEC-002` (geen hardgecodeerde geheimen) |
| `recommended` | Standaard Pureline-conventie | Waarschuwt of faalt tenzij onderdrukt met een gedocumenteerde reden | `PL-CF-002` (vermijd `else`), `PL-STRUCT-002` (standaardwaarden voor mapdichtheid), `PL-TS-001` (vermijd `any`) |
| `heuristic` | Reviewsignaal voor ontwerp en samenhang | Alleen informatief; **nooit** een harde overtreding of automatische refactor | `PL-STRUCT-003` (Samenhang boven omvang), `PL-FN-001` (regelbereiken voor functies) |

Elke regel wordt afgedwongen via het lichtste betrouwbare mechanisme voor de taal:

- `formatter`: canonieke taalformatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker`: compiler of statische typechecker (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: ecosysteem-linter (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check`: taalbewuste Pureline-AST-inspectie
- `review`: menselijke of AI-ondersteunde codereview

## Taaloverstijgende onderdrukkingsstandaard {#cross-language-suppression-standard}

Wanneer een uitzondering op een `recommended`- of `required`-regel echt gerechtvaardigd is, onderdruk dan alleen dat specifieke regel-ID op het kleinst mogelijke bereik en vermeld altijd een korte reden:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Voorbeelden in verschillende opmerkingssyntaxen:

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

Onderdrukkingen zonder regel-ID of zonder reden zijn ongeldig. Brede bestandsbrede onderdrukkingen moeten tijdens review worden afgewezen. Voor achterwaartse compatibiliteit blijft Novus `// pureline:allow-else <reason>` ondersteunen naast `pureline-ignore`.

## Taalspecifieke toolingnotities {#language-specific-tooling-notes}

**Novus-tooling:** de Novus-taalserver meldt `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002` en `PL-NAME-001` onder de bron `pureline` wanneer `novus.pureline.enabled` is ingesteld. `.nvmd`-pagina's worden gecontroleerd via de `.nvh` die ze genereren, en de generator meldt fouten op de regel in het `.nvmd`-bestand. De drempelwaarden (30/50 regels per methode, 200 regels per bestand, 10 bestanden per map) zijn standaardwaarden die projecten kunnen aanpassen; de vrijstelling `// pureline:allow-else <reason>` moet een reden bevatten.

**Toolingvereiste voor Emerald en Emvus:** gebruik aparte grammatica's voor `.ems` en `.ev`. De checker moet echte syntaxis en geresolveerde AST-constructies kunnen onderscheiden van tekstuele lookalikes; door macro's gegenereerde declaraties, afgeleide tuple- en lijstvormen, optionele haakjes bij methodedeclaraties en optionele puntkomma's in Emvus vereisen taalbewuste verwerking. Bestaande en nieuw toegevoegde profiel-ID's moeten in alle tools tot consistente diagnostiek leiden.

**Versiebeheer:** bestaande regel-ID's worden nooit hernummerd. Zie [CHANGELOG.md](../../CHANGELOG.md) voor de volledige versiegeschiedenis van 1.4 tot en met 1.8.
