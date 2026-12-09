# Pureline Code Style 1.8

[Guide de style de code](README.md) · [Spécification originale 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Journal des modifications](../../CHANGELOG.md)

## Définition {#definition}

**Pureline** est un style de code opinionné centré sur un flux de contrôle linéaire, une intention explicite, une mise en forme compacte, de petites unités, une responsabilité claire et un minimum de bruit syntaxique ou architectural.

Pureline ne cherche pas à minimiser les caractères. Il cherche à minimiser le **code inutile**.

Le sens de lecture privilégié est :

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

Et non :

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

Les principes centraux de Pureline sont :

> **Flux linéaire. Intention explicite. Bruit minimal. Petites unités. Responsabilité claire. Cohésion avant la taille.**

**Version 1.8 :** complète les identifiants des règles fondamentales (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), ajoute des guides fondamentaux dédiés à la gestion des erreurs (`PL-ERR-*`), au cycle de vie et à la concurrence (`PL-LIFE-*`), aux tests (`PL-TEST-*`) et aux frontières de sécurité (`PL-SEC-*`), définit les classes de sévérité et le format transversal de suppression `pureline-ignore <RULE-ID>: <reason>`, et établit `docs/code-style/` comme source unique de vérité pour la spécification générée. Tous les identifiants de règle existants et le principe de cohésion avant la taille sont conservés. Voir [CHANGELOG.md](../../CHANGELOG.md) pour les versions précédentes.

---

## Résumé de Pureline {#pureline-summary}

Le code Pureline doit être :

- linéaire
- explicite
- compact
- moderne
- peu bruyant
- modulaire
- cohésif, quel que soit le nombre de lignes
- prévisible
- facile à parcourir
- facile à refactoriser
- difficile à mal comprendre

La règle fondamentale reste :

> **Du code sans bruit.**

Un second principe gouverne chaque profil de langage :

> **Pureline standardise des principes, pas la syntaxe.**

Un langage doit rester idiomatique. Pureline supprime le bruit inutile sans retirer les fonctionnalités qui font l'efficacité de chaque langage pris en charge.
