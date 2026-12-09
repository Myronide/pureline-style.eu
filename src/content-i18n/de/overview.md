# Pureline Code Style 1.8

[Code style guide](README.md) · [Original specification 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Changelog](../../CHANGELOG.md)

## Begriffsbestimmung

**Pureline** is an opinionated coding style focused on linear control flow, explicit intent, compact formatting, small units, clear ownership, and minimal syntactic or architectural noise.

Pureline does not aim to minimize characters. It aims to minimize **unnecessary code**.

The preferred reading direction is:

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

Nicht:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

The central Pureline principles are:

> **Linear Flow. Explicit Intent. Minimal Noise. Small Units. Clear Ownership. Kohäsion über Größe.**

**Version 1.8:** Completes core rule IDs (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), adds dedicated core guides for error handling (`PL-ERR-*`), lifecycle and concurrency (`PL-LIFE-*`), testing (`PL-TEST-*`), and security boundaries (`PL-SEC-*`), defines severity classes and the cross-language `pureline-ignore <RULE-ID>: <reason>` suppression format, and establishes `docs/code-style/` as the single source of truth for the generated specification. All existing rule IDs and the Cohesion over Size principle are preserved. See [CHANGELOG.md](../../CHANGELOG.md) for prior releases.

---

## Pureline Summary

Pureline code should feel:

- linear
- explizit
- kompakt
- modern
- Geräuscharm
- modular
- zusammenhalten unabhängig von der Zeilenzahl
- vorhersehbar
- leicht zu scannen
- leicht zu refaktor
- schwer zu missverstehen

Die Kernregel lautet:

> **Code without noise.**

Ein zweites Prinzip regelt jedes Sprachprofil:

> **Pureline standardizes principles, not syntax.**

A language should remain idiomatic. Pureline removes unnecessary noise without stripping away the features that make each supported language effective in the first place.
