# Effetti collaterali e immutabilità

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Effetti collaterali {#side-effects}

### PL-STATE-001 — Mantieni visibili gli effetti collaterali importanti {#pl-state-001--keep-important-side-effects-visible}

Gli effetti collaterali importanti dovrebbero restare visibili.

Preferito:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potenzialmente fuorviante:

```java
sessions.createAndPersistAndNotify(user);
```

se la persistenza e la pubblicazione dell'evento sono azioni importanti, osservabili dall'esterno.

Pureline non richiede di esporre ogni operazione interna. Richiede di evitare comportamenti nascosti che sorprendono.

---

## Immutabilità {#immutability}

### PL-STATE-002 — Preferisci valori immutabili per impostazione predefinita {#pl-state-002--prefer-immutable-values-by-default}

Preferisci i valori immutabili per impostazione predefinita.

La mutazione dovrebbe essere intenzionale, locale e facile da individuare.

Esempi preferiti sono i record di Java, i dati `readonly` di TypeScript, `const` in JavaScript, `let` (senza `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python e lo stato locale mutabile di breve durata.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Evita lo stato mutabile condiviso, quando è praticabile.
