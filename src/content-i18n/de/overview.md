# Pureline Code Style 2.0

[Code style guide](README.md) · [Original specification 2.0](../../PURELINE_SPECIFICATION_2.0.md) · [Changelog](../../CHANGELOG.md)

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

**Version 2.0:** Focuses the standard on 19 actively maintained language and framework profiles by removing the Angular (`PL-NG-*`), C# (`PL-CS-*`), GDScript (`PL-GD-*`), Kotlin (`PL-KT-*`), Lua (`PL-LUA-*`), QML (`PL-QML-*`), Swift (`PL-SW-*`), and V (`PL-V-*`) profiles and their references across core and tooling guides. All remaining rule IDs and the Cohesion over Size principle are preserved. See [CHANGELOG.md](../../CHANGELOG.md) for prior releases.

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
