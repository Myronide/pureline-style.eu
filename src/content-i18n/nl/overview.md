# Pureline Code Style 1.8

[Code style guide](README.md) · [Original specification 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Changelog](../../CHANGELOG.md)

## Definitie

**Pureline** is een doordachte coderingsstijl gericht op lineaire controlestroom, expliciete intentie, compacte opmaak, kleine eenheden, duidelijke eigendom en minimale syntactische of architectonische ruis.

Pureline is niet bedoeld om tekens te minimaliseren. Het doel is om **unne need code** te minimaliseren.

De voorkeursrichting voor de lezing is:

```text
Input
↓
Validation
↓
Transformation
↓
Execution
↓
Result
```

Niet:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

De centrale Pureline-beginselen zijn:

> **Linear Flow. Expliciete intentie. Minimale ruis. Small Units. Clear Ownership. Cohesie over Size.**

**Version 1.8:** Completes core rule IDs (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), adds dedicated core guides for error handling (`PL-ERR-*`), lifecycle and concurrency (`PL-LIFE-*`), testing (`PL-TEST-*`), and security boundaries (`PL-SEC-*`), defines severity classes and the cross-language `pureline-ignore <RULE-ID>: <reason>` suppression format, and establishes `docs/code-style/` as the single source of truth for the generated specification. All existing rule IDs and the Cohesion over Size principle are preserved. See [CHANGELOG.md](../../CHANGELOG.md) for prior releases.

---

## Pureline Summary

Pureline-code moet voelen:

- lineair
- expliciet
- compact
- modern
- laag lawaai
- modulair
- samenhangend ongeacht het aantal lijnene
- voorspelbaar
- gemakkelijk te scannen
- gemakkelijk te refactoreren
- moeilijk te begrijpen

De kernregel blijft:

> **Code zonder lawaai.**

Een tweede principe geldt voor elk taalprofiel:

> **Pureline standaardiseert principes, geen syntaxis.**

Een taal moet idiomatisch blijven. Pureline removes unnecessary noise without stripping away the features that make each supported language effective in the first place.
