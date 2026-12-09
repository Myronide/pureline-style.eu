# Prestazioni

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Prestazioni {#performance}

### PL-PERF-001 — Ottimizza i percorsi critici in modo deliberato {#pl-perf-001--optimize-hot-paths-deliberately}

Pureline privilegia la leggibilità per impostazione predefinita, ma i percorsi sensibili alle prestazioni vanno scritti in modo deliberato.

Misura o profila prima di scambiare la chiarezza con complessità di basso livello. Nei percorsi critici (hot path):

- evita le allocazioni superflue
- evita la reflection ripetuta
- metti in cache le risoluzioni costose
- usa le collezioni adatte
- evita i blocchi nascosti
- riduci le copie superflue
- mantieni chiara la proprietà (ownership)

Le ottimizzazioni delle prestazioni devono restare comprensibili.
