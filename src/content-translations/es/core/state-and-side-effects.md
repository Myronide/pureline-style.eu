# Efectos secundarios e inmutabilidad

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Efectos secundarios {#side-effects}

### PL-STATE-001 — Mantén visibles los efectos secundarios importantes {#pl-state-001--keep-important-side-effects-visible}

Los efectos secundarios importantes deben seguir siendo visibles.

Preferible:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potencialmente engañoso:

```java
sessions.createAndPersistAndNotify(user);
```

si la persistencia y la publicación del evento son acciones importantes y observables desde fuera.

Pureline no exige exponer cada operación interna. Exige evitar los comportamientos ocultos que sorprenden.

---

## Inmutabilidad {#immutability}

### PL-STATE-002 — Prefiere valores inmutables por defecto {#pl-state-002--prefer-immutable-values-by-default}

Prefiere los valores inmutables por defecto.

La mutación debe ser intencionada, local y fácil de identificar.

Entre los ejemplos preferibles están los records de Java, los datos `readonly` de TypeScript, `const` en JavaScript, `let` (sin `mut`) en Rust, `val` en Kotlin, `@dataclass(frozen=True)` en Python y el estado local mutable de corta vida.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Evita el estado mutable compartido siempre que sea posible.
