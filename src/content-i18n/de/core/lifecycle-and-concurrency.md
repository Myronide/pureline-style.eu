# Lifecycle and Concurrency

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Lifecycle and Concurrency

Resources and background work must have visible owners. Pureline bevorzugt scoped Lebenszyklus und strukturierte Übereinstimmung, so dass Bereinigung und Abschaltung vorhersagbar bleiben.

### PL-LIFE-001 — Ressourcenlebenszyklussymmetrie

Jede Ressource, die geöffnet, erworben, zugewiesen, registriert oder abonniert wird, muss einen ebenso sichtbaren Pfad haben, der sich schließen, freigeben, nicht registrieren oder abmelden lässt.

Bevorzugen Sie sprach-natives lexikalisches Scoping über manuelles Aufräumen, wenn verfügbar: RAII/`Drop` in Rust und C++, `with` in Python, `try-with-resources` in Java, `defer` in Go und `scoped` in Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Strukturierte Übereinstimmung und Aufgabenstellung

Jede Hintergrundaufgabe, jedes Thread, jede Goroutine oder jede Faser, die die Anwendung bearbeitet, muss einen klaren Besitzer haben, der verantwortlich ist für:

- Kündigung oder Zeitablauf
- Fehlerausbreitung
- geordnete Abschaltung

Vermeiden Sie versteckte Feuer-und-Vergessen-Aufgaben. Bevorzugen Sie strukturierte Reichweiten (z.B. `asyncio.TaskGroup`, `errgroup`, `JoinSet` oder `StructuredTaskScope`), so dass Kinderaufgaben nicht stillschweigend ihren Elternteil überstehen können.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Eventschleifen oder -vollstrecker nicht blockieren

Führen Sie niemals blockierende Netzwerk-I/O, Dateisystem-I/O oder langlaufende synchrone CPU-Arbeiten auf einem UI-Thread, einem Game-Tick-Thread oder einem Async-Executor-Thread aus. Verschieben Sie Blockierungsarbeit zu einem dedizierten Worker Pool, Blockierung Vollstrecker, oder virtuelle Thread, so dass der Scheduler reagiert bleibt.
