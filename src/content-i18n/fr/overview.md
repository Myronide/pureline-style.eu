# Pureline Code Style 1.8

[Code style guide](README.md) · [Original specification 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Changelog](../../CHANGELOG.md)

## Définition

**Pureline** est un style de codage opinionné axé sur le flux de contrôle linéaire, l'intention explicite, le formatage compact, les petites unités, la propriété claire et le bruit minimal syntaxique ou architectural.

Pureline ne vise pas à minimiser les caractères. Il vise à minimiser ** code non nécessaire**.

La direction de lecture préférée est:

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

Pas:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

Les principes centraux de Pureline sont les suivants:

> **Flux linéaire. Intention explicite. Un bruit minimal. Petites unités. Propriété claire. Cohésion sur Taille.**

**Version 1.8:** Completes core rule IDs (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), adds dedicated core guides for error handling (`PL-ERR-*`), lifecycle and concurrency (`PL-LIFE-*`), testing (`PL-TEST-*`), and security boundaries (`PL-SEC-*`), defines severity classes and the cross-language `pureline-ignore <RULE-ID>: <reason>` suppression format, and establishes `docs/code-style/` as the single source of truth for the generated specification. All existing rule IDs and the Cohesion over Size principle are preserved. See [CHANGELOG.md](../../CHANGELOG.md) for prior releases.

---

## Sommaire de Pureline

Le code Pureline doit sentir :

- linéaire
- explicite
- compact
- moderne
- faible taux de
- modulaire
- Cohésion sans égard au nombre de lignes
- prévisible
- facile à analyser
- facile à refactorer
- difficile à comprendre

La règle fondamentale demeure :

> **Code sans bruit.**

Un deuxième principe régit chaque profil linguistique :

> **Pureline standardise les principes, pas la syntaxe.**

Une langue doit rester idiomatique. Pureline removes unnecessary noise without stripping away the features that make each supported language effective in the first place.
