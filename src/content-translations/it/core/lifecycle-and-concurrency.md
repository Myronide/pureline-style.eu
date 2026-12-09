# Ciclo di vita e concorrenza

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Ciclo di vita e concorrenza {#lifecycle-and-concurrency}

Le risorse e il lavoro in background devono avere proprietari visibili. Pureline preferisce cicli di vita delimitati e concorrenza strutturata, così la pulizia e lo spegnimento restano prevedibili.

### PL-LIFE-001 — Simmetria del ciclo di vita delle risorse {#pl-life-001--resource-lifecycle-symmetry}

Ogni risorsa che viene aperta, acquisita, allocata, registrata o sottoscritta deve avere un percorso altrettanto visibile di chiusura, rilascio, liberazione, deregistrazione o annullamento della sottoscrizione.

Preferisci lo scoping lessicale nativo del linguaggio rispetto alla pulizia manuale ogniqualvolta sia disponibile: RAII/`Drop` in Rust e C++, `with` in Python, `using` in C#, `try-with-resources` in Java, `defer` in Go e `scoped` in Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Concorrenza strutturata e proprietà dei task {#pl-life-002--structured-concurrency-and-task-ownership}

Ogni task in background, thread, goroutine o fiber che svolge lavoro da cui l'applicazione dipende deve avere un proprietario chiaro responsabile di:

- cancellazione o timeout
- propagazione degli errori
- spegnimento ordinato

Evita i task fire-and-forget nascosti. Preferisci ambiti strutturati (come `asyncio.TaskGroup`, `errgroup`, `JoinSet` o `StructuredTaskScope`) in modo che i task figli non possano sopravvivere silenziosamente al proprio genitore.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Non bloccare event loop o esecutori {#pl-life-003--do-not-block-event-loops-or-executors}

Non eseguire mai I/O di rete bloccante, I/O su filesystem o lavoro CPU sincrono prolungato su un thread UI, su un thread di tick di gioco o su un thread di un esecutore asincrono. Sposta il lavoro bloccante su un worker pool dedicato, un esecutore bloccante o un virtual thread affinché lo scheduler resti reattivo.
