# Effets de bord et immutabilité

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Effets de bord {#side-effects}

### PL-STATE-001 — Garder visibles les effets de bord importants {#pl-state-001--keep-important-side-effects-visible}

Les effets de bord importants doivent rester visibles.

Recommandé :

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potentiellement trompeur :

```java
sessions.createAndPersistAndNotify(user);
```

si la persistance et la publication d'événements sont des actions importantes, observables de l'extérieur.

Pureline n'exige pas d'exposer chaque opération interne. Il exige d'éviter les comportements cachés qui surprennent.

---

## Immutabilité {#immutability}

### PL-STATE-002 — Préférer les valeurs immuables par défaut {#pl-state-002--prefer-immutable-values-by-default}

Préférez les valeurs immuables par défaut.

La mutation doit être intentionnelle, locale et facile à repérer.

Parmi les exemples recommandés : les records Java, les données `readonly` de TypeScript, `const` en JavaScript, `let` (sans `mut`) en Rust, `val` en Kotlin, `@dataclass(frozen=True)` en Python et un état local mutable de courte durée.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Évitez l'état mutable partagé dans la mesure du possible.
