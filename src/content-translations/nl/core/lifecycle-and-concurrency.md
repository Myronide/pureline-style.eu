# Levenscyclus en concurrency

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Levenscyclus en concurrency {#lifecycle-and-concurrency}

Resources en achtergrondwerk moeten zichtbare eigenaren hebben. Pureline geeft de voorkeur aan levenscycli met duidelijke scope en gestructureerde concurrency, zodat opruimen en afsluiten voorspelbaar blijven.

### PL-LIFE-001 — Symmetrie in de levenscyclus van resources {#pl-life-001--resource-lifecycle-symmetry}

Elke resource die wordt geopend, verkregen, gealloceerd, geregistreerd of waarop wordt geabonneerd, moet een even zichtbaar pad hebben voor sluiten, vrijgeven, dealloceren, afmelden of uitschrijven.

Geef waar mogelijk de voorkeur aan taaleigen lexicale scoping boven handmatig opruimen: RAII/`Drop` in Rust en C++, `with` in Python, `using` in C#, `try-with-resources` in Java, `defer` in Go en `scoped` in Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Gestructureerde concurrency en taakeigenaarschap {#pl-life-002--structured-concurrency-and-task-ownership}

Elke achtergrondtaak, thread, goroutine of fiber die werk uitvoert waarvan de applicatie afhankelijk is, moet een duidelijke eigenaar hebben die verantwoordelijk is voor:

- annulering of time-out
- foutpropagatie
- ordelijke afsluiting

Vermijd verborgen fire-and-forget-taken. Geef de voorkeur aan gestructureerde scopes (zoals `asyncio.TaskGroup`, `errgroup`, `JoinSet` of `StructuredTaskScope`) zodat kindtaken hun ouder niet stilzwijgend kunnen overleven.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Blokkeer geen event loops of executors {#pl-life-003--do-not-block-event-loops-or-executors}

Voer nooit blokkerende netwerk-I/O, bestandssysteem-I/O of langdurig synchroon CPU-werk uit op een UI-thread, game-tick-thread of async-executor-thread. Verplaats blokkerend werk naar een speciale worker pool, blokkerende executor of virtuele thread, zodat de scheduler responsief blijft.
