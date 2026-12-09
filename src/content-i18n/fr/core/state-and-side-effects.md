# Effets secondaires et immuabilité

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Effets secondaires

### PL-STATE-001 — Keep Important Side Effects Visible

Les effets indésirables importants doivent rester visibles.

Préféré:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potentiellement trompeuse:

```java
sessions.createAndPersistAndNotify(user);
```

si la persistance et la publication d'événements sont des actions importantes à l'extérieur et observables.

Pureline n'exige pas d'exposer chaque opération interne. Il faut éviter un comportement surprenant et caché.

---

## Immuabilité

### PL-STATE-002 — Prefer Immutable Values by Default

Préférez les valeurs immutables par défaut.

La mutation doit être intentionnelle, locale et facile à identifier.

Preferred examples include Java records, TypeScript `readonly` data, `const` in JavaScript, `let` (without `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python, and short-lived mutable local state.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Évitez l'état mutable partagé là où c'est pratique.
