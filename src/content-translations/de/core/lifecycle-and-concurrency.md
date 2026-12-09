# Lebenszyklus und Nebenläufigkeit

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Lebenszyklus und Nebenläufigkeit {#lifecycle-and-concurrency}

Ressourcen und Hintergrundarbeit brauchen sichtbare Eigentümer. Pureline bevorzugt bereichsgebundene Lebenszyklen und strukturierte Nebenläufigkeit, damit Aufräumen und Shutdown vorhersehbar bleiben.

### PL-LIFE-001 — Symmetrie von Ressourcen-Lebenszyklen {#pl-life-001--resource-lifecycle-symmetry}

Jede Ressource, die geöffnet, angefordert, allokiert, registriert oder abonniert wird, braucht einen ebenso sichtbaren Gegenpfad zum Schließen, Freigeben, Entfernen, Abmelden oder Kündigen.

Bevorzuge sprachnative lexikalische Scopes gegenüber manuellem Aufräumen, wann immer verfügbar: RAII/`Drop` in Rust und C++, `with` in Python, `using` in C#, `try-with-resources` in Java, `defer` in Go und `scoped` in Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Strukturierte Nebenläufigkeit und Task-Ownership {#pl-life-002--structured-concurrency-and-task-ownership}

Jeder Hintergrund-Task, Thread, jede Goroutine und jede Fiber, die Arbeit ausführt, von der die Anwendung abhängt, braucht einen klaren Eigentümer, der verantwortlich ist für:

- Abbruch oder Timeout
- Fehlerweitergabe
- geordneten Shutdown

Vermeide versteckte Fire-and-forget-Tasks. Bevorzuge strukturierte Scopes (wie `asyncio.TaskGroup`, `errgroup`, `JoinSet` oder `StructuredTaskScope`), damit Kind-Tasks ihren Parent nicht stillschweigend überleben können.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Event-Loops oder Executoren nicht blockieren {#pl-life-003--do-not-block-event-loops-or-executors}

Führe niemals blockierendes Netzwerk-I/O, Dateisystem-I/O oder lang laufende synchrone CPU-Arbeit auf einem UI-Thread, Game-Tick-Thread oder Async-Executor-Thread aus. Verlagere blockierende Arbeit in einen dedizierten Worker-Pool, einen blockierenden Executor oder einen Virtual Thread, damit der Scheduler reaktionsfähig bleibt.
