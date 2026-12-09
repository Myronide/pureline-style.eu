# Pureline Code Style 1.8

[Code style guide](README.md) · [Original specification 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Changelog](../../CHANGELOG.md)

## Definición

**Pureline** es un estilo de codificación con opiniones centradas en el flujo de control lineal, intención explícita, formato compacto, unidades pequeñas, propiedad clara y ruido sintáctico o arquitectónico mínimo.

Pureline no pretende minimizar los caracteres. It aims to minimize **unnecessary code**.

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

No:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

The central Pureline principles are:

> **Linear Flow. Explicit Intent. Minimal Noise. Small Units. Clear Ownership. Cohesión sobre el tamaño.**

**Version 1.8:** Completes core rule IDs (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), adds dedicated core guides for error handling (`PL-ERR-*`), lifecycle and concurrency (`PL-LIFE-*`), testing (`PL-TEST-*`), and security boundaries (`PL-SEC-*`), defines severity classes and the cross-language `pureline-ignore <RULE-ID>: <reason>` suppression format, and establishes `docs/code-style/` as the single source of truth for the generated specification. All existing rule IDs and the Cohesion over Size principle are preserved. See [CHANGELOG.md](../../CHANGELOG.md) for prior releases.

---

## Pureline Summary

El código Pureline debe sentir:

- lineal
- explic
- compacto
- moderno
- ruido bajo
- modular
- Cohesivo independientemente del número de líneas
- predecible
- fácil de escanear
- fácil de refactorizar
- Difícil de malinterpretar

La norma básica sigue siendo:

> **Code sin ruido.**

Un segundo principio rige cada perfil lingüístico:

> **Pureline estandariza principios, no sintaxis.**

A language should remain idiomatic. Pureline removes unnecessary noise without stripping away the features that make each supported language effective in the first place.
