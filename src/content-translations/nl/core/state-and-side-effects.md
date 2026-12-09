# Neveneffecten en onveranderlijkheid

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Neveneffecten {#side-effects}

### PL-STATE-001 — Houd belangrijke neveneffecten zichtbaar {#pl-state-001--keep-important-side-effects-visible}

Belangrijke neveneffecten moeten zichtbaar blijven.

Aanbevolen:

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

als persistentie en het publiceren van events belangrijke, extern waarneembare acties zijn.

Pureline vereist niet dat elke interne bewerking zichtbaar wordt gemaakt. Het vereist wel dat verrassend verborgen gedrag wordt vermeden.

---

## Onveranderlijkheid {#immutability}

### PL-STATE-002 — Geef standaard de voorkeur aan onveranderlijke waarden {#pl-state-002--prefer-immutable-values-by-default}

Geef standaard de voorkeur aan onveranderlijke waarden.

Mutatie moet bewust, lokaal en makkelijk herkenbaar zijn.

Voorbeelden van aanbevolen keuzes zijn Java-records, `readonly`-data in TypeScript, `const` in JavaScript, `let` (zonder `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python en kortlevende, veranderlijke lokale toestand.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Vermijd gedeelde veranderlijke toestand waar dat praktisch mogelijk is.
