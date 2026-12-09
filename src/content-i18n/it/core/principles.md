# Principi fondamentali

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Centrale Pureline

Queste regole si applicano a tutte le lingue supportate dove la lingua le permette naturalmente.

| ID |Regola|
|---|---|
| PL-CORE-001 |Il flusso di controllo dovrebbe essere il più lineare possibile|
| PL-CORE-002 |Evitare `else`|
| PL-CORE-003 |Preferire clausole di protezione|
| PL-CORE-004 |Utilizzare il modulo di controllo-flusso più chiaro per la lingua; le lingue basate su parentesi usano blocchi espliciti|
| PL-CORE-005 |La stenografia idiomatica è consentita quando rimane immediatamente leggibile|
| PL-CORE-006 |Le funzioni dovrebbero essere piccole e focalizzate|
| PL-CORE-007 |I nomi devono avere un significato|
| PL-CORE-008 |Evitare astrazioni inutili|
| PL-CORE-009 |Evitare le classi di Dio e i moduli di Dio|
| PL-CORE-010 |Preferisci stato immutabile|
| PL-CORE-011 |Preferire caratteristiche linguistiche moderne dove migliorano la chiarezza|
| PL-CORE-012 |Evitare la formattazione verticale inutile|
| PL-CORE-013 |Le osservazioni non devono compensare il codice non chiaro|
| PL-CORE-014 |Gestisci in modo non valido e gli stati di errore in anticipo|
| PL-CORE-015 |Tenere visibili importanti effetti indesiderati|
| PL-CORE-016 |Le risorse devono avere un ciclo di vita chiaro|
| PL-CORE-017 |Preferisco API native del quadro|
| PL-CORE-018 |Evitare i valori magici|
| PL-CORE-019 |Rendi esplicite le dipendenze|
| PL-CORE-020 |Ottimizzare i percorsi caldi deliberatamente, non accidentalmente|
| PL-CORE-021 |Mantieni i pacchetti e le cartelle sorgente abbastanza piccole da poterli analizzare in un colpo d'occhio|
| PL-CORE-022 |Coesione su dimensioni: preferire una responsabilità coerente rispetto ai limiti arbitrari della linea di classe|
| PL-CORE-023 | Canonical language formatters take precedence over manual line wrapping |
| PL-CORE-024 | Test observable behaviour across normal, invalid, and failure paths |
| PL-CORE-025 | Validate untrusted input at system boundaries and keep secrets out of code and logs |
