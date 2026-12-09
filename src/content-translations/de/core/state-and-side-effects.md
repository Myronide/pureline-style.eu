# Seiteneffekte und Unveränderlichkeit

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Seiteneffekte {#side-effects}

### PL-STATE-001 — Wichtige Seiteneffekte sichtbar halten {#pl-state-001--keep-important-side-effects-visible}

Wichtige Seiteneffekte sollen sichtbar bleiben.

Bevorzugt:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potenziell irreführend:

```java
sessions.createAndPersistAndNotify(user);
```

wenn Persistierung und Event-Veröffentlichung wichtige, von außen beobachtbare Aktionen sind.

Pureline verlangt nicht, jede interne Operation offenzulegen. Es verlangt, überraschendes verstecktes Verhalten zu vermeiden.

---

## Unveränderlichkeit {#immutability}

### PL-STATE-002 — Unveränderliche Werte standardmäßig bevorzugen {#pl-state-002--prefer-immutable-values-by-default}

Unveränderliche Werte sind der Standard.

Mutation soll bewusst, lokal und leicht erkennbar sein.

Bevorzugte Beispiele sind Java-Records, `readonly`-Daten in TypeScript, `const` in JavaScript, `let` (ohne `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python und kurzlebiger veränderlicher lokaler Zustand.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Vermeide gemeinsam genutzten veränderlichen Zustand, wo es praktikabel ist.
