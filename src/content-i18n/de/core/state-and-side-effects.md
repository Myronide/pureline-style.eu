# Nebenwirkungen und Unwandelbarkeit

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Nebenwirkungen

### PL-STATE-001 — Keep Important Side Effects Visible

Wichtige Nebenwirkungen sollten sichtbar bleiben.

Preferred:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Kann irreführend sein:

```java
sessions.createAndPersistAndNotify(user);
```

wenn Persistenz und Ereignisveröffentlichungen wichtige extern beobachtbare Aktionen sind.

Pureline erfordert nicht die Entlarvung jedes internen Betriebs. Es erfordert, dass man überraschendes, verborgenes Verhalten vermeidet.

---

## Unumkehrbarkeit

### PL-STATE-002 — Vorzugsweise unveränderliche Werte nach Standard

Bevorzugen Sie standardmäßig unveränderliche Werte.

Die Navigation sollte absichtlich, lokal und leicht zu identifizieren sein.

Bevorzugte Beispiele sind Java-Datensätze, TypeScript `readonly` Daten, `const` in JavaScript, `let` (ohne `mut`) in Rust, `@dataclass(frozen=True)` in Python und kurzlebiger mutierbarer Lokalzustand.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Vermeiden Sie einen gemeinsamen, wandelbaren Zustand, wo praktisch.
