# Pureline-codestijl 1.8

[Codestijlgids](README.md) · [Oorspronkelijke specificatie 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Changelog](../../CHANGELOG.md)

## Definitie {#definition}

**Pureline** is een eigenzinnige codeerstijl die draait om lineaire besturingsstroom, expliciete intentie, compacte opmaak, kleine eenheden, helder eigenaarschap en minimale syntactische of architecturale ruis.

Pureline streeft er niet naar om het aantal tekens te minimaliseren, maar om **onnodige code** te minimaliseren.

De voorkeursleesrichting is:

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

De centrale principes van Pureline zijn:

> **Lineaire stroom. Expliciete intentie. Minimale ruis. Kleine eenheden. Helder eigenaarschap. Samenhang boven omvang.**

**Versie 1.8:** vervolledigt de kernregel-ID's (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), voegt afzonderlijke kerngidsen toe voor foutafhandeling (`PL-ERR-*`), levenscyclus en concurrency (`PL-LIFE-*`), testen (`PL-TEST-*`) en beveiligingsgrenzen (`PL-SEC-*`), definieert ernstklassen en het taaloverstijgende onderdrukkingsformaat `pureline-ignore <RULE-ID>: <reason>`, en stelt `docs/code-style/` in als enige bron van waarheid voor de gegenereerde specificatie. Alle bestaande regel-ID's en het principe Samenhang boven omvang blijven behouden. Zie [CHANGELOG.md](../../CHANGELOG.md) voor eerdere versies.

---

## Pureline in het kort {#pureline-summary}

Pureline-code moet aanvoelen als:

- lineair
- expliciet
- compact
- modern
- ruisarm
- modulair
- samenhangend, ongeacht het aantal regels
- voorspelbaar
- makkelijk te scannen
- makkelijk te refactoren
- moeilijk verkeerd te begrijpen

De kernregel blijft:

> **Code zonder ruis.**

Een tweede principe geldt voor elk taalprofiel:

> **Pureline standaardiseert principes, geen syntaxis.**

Een taal moet idiomatisch blijven. Pureline haalt onnodige ruis weg zonder de eigenschappen te ontnemen die elke ondersteunde taal in de eerste plaats effectief maken.
