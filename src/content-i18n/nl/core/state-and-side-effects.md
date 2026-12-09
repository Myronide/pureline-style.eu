# Bijwerkingen en onveranderlijkheid

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Bijwerkingen

### PL-STATE-001 — Keep Important Side Effects Visible

Belangrijke bijwerkingen moeten zichtbaar blijven.

Voorkeur:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Mogelijk misleidend:

```java
sessions.createAndPersistAndNotify(user);
```

indien persistentie en publicatie van gebeurtenissen belangrijke extern waarneembare acties zijn.

Pureline vereist niet elke interne handeling bloot te stellen. Het vereist het vermijden van verrassend verborgen gedrag.

---

## Onveranderlijkheid

### PL-STATE-002 — Prefer Immutable Values by Default

Standaard voorkeur onveranderlijke waarden.

Mutation moet opzettelijk, lokaal en gemakkelijk te identificeren zijn.

Preferred examples include Java records, TypeScript `readonly` data, `const` in JavaScript, `let` (without `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python, and short-lived mutable local state.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Vermijd gedeelde veranderlijke toestand waar dat praktisch is.
