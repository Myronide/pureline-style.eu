# Efectos secundarios e inmutabilidad

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Efectos secundarios

### PL-STATE-001 — Keep Important Side Effects Visible

Los efectos secundarios importantes deben permanecer visibles.

Preferido:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Posible error:

```java
sessions.createAndPersistAndNotify(user);
```

si la persistencia y la publicación de eventos son acciones importantes desde el exterior.

Pureline no requiere exponer todas las operaciones internas. Requiere evitar comportamientos ocultos sorprendentes.

---

## Inmutabilidad

### PL-STATE-002 — Prefer Immutable Values by Default

Prefiere valores inmutables por defecto.

La mutación debe ser intencional, local y fácil de identificar.

Preferred examples include Java records, TypeScript `readonly` data, `const` in JavaScript, `let` (without `mut`) in Rust, `val` in Kotlin, `@dataclass(frozen=True)` in Python, and short-lived mutable local state.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Evite el estado mutable compartido cuando sea práctico.
