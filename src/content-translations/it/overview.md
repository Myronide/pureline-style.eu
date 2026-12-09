# Pureline Code Style 1.8

[Guida allo stile del codice](README.md) · [Specifica originale 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Changelog](../../CHANGELOG.md)

## Definizione {#definition}

**Pureline** è uno stile di codifica con una propria linea, incentrato su flusso di controllo lineare, intento esplicito, formattazione compatta, unità piccole, responsabilità chiara e rumore sintattico o architetturale ridotto al minimo.

Pureline non punta a ridurre al minimo i caratteri. Punta a ridurre al minimo il **codice superfluo**.

La direzione di lettura preferita è:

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

Non questa:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

I principi centrali di Pureline sono:

> **Flusso lineare. Intento esplicito. Rumore minimo. Unità piccole. Responsabilità chiara. Coesione prima della dimensione.**

**Versione 1.8:** completa gli ID delle regole fondamentali (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), aggiunge guide fondamentali dedicate a gestione degli errori (`PL-ERR-*`), ciclo di vita e concorrenza (`PL-LIFE-*`), test (`PL-TEST-*`) e confini di sicurezza (`PL-SEC-*`), definisce le classi di gravità e il formato di soppressione trasversale `pureline-ignore <RULE-ID>: <reason>`, e stabilisce `docs/code-style/` come unica fonte di verità per la specifica generata. Tutti gli ID delle regole esistenti e il principio Coesione prima della dimensione sono conservati. Vedi [CHANGELOG.md](../../CHANGELOG.md) per le versioni precedenti.

---

## Riepilogo di Pureline {#pureline-summary}

Il codice Pureline dovrebbe risultare:

- lineare
- esplicito
- compatto
- moderno
- a basso rumore
- modulare
- coeso a prescindere dal numero di righe
- prevedibile
- facile da scorrere
- facile da rifattorizzare
- difficile da fraintendere

La regola fondamentale resta:

> **Codice senza rumore.**

Un secondo principio governa ogni profilo di linguaggio:

> **Pureline standardizza i principi, non la sintassi.**

Un linguaggio deve restare idiomatico. Pureline elimina il rumore superfluo senza privare ciascun linguaggio supportato delle caratteristiche che lo rendono efficace fin dall'inizio.
