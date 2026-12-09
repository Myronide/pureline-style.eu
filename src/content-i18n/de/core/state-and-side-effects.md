# Nebenwirkungen und Unwandelbarkeit

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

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

### PL-STATE-002 — Prefer Immutable Values by Default

Bevorzugen Sie standardmäßig unveränderliche Werte.

Die Navigation sollte absichtlich, lokal und leicht zu identifizieren sein.

Preferred examples include Java records, TypeScript `readonly` data, `const` in JavaScript, `let` (without `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python, and short-lived mutable local state.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Vermeiden Sie einen gemeinsamen, wandelbaren Zustand, wo praktisch.
