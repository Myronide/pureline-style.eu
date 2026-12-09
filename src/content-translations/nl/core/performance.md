# Prestaties

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Prestaties {#performance}

### PL-PERF-001 — Optimaliseer hot paths bewust {#pl-perf-001--optimize-hot-paths-deliberately}

Pureline geeft standaard voorrang aan leesbaarheid, maar prestatiegevoelige paden moeten bewust worden geschreven.

Meet of profileer voordat je duidelijkheid inruilt voor complexiteit op laag niveau. In hot paths:

- vermijd onnodige allocaties
- vermijd herhaalde reflectie
- cache dure resolutie
- gebruik geschikte collecties
- vermijd verborgen blokkering
- beperk onnodig kopiëren
- houd eigenaarschap duidelijk

Prestatieoptimalisaties moeten begrijpelijk blijven.
