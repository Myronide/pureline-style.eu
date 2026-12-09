# Efekty uboczne i niezmienność

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Efekty uboczne {#side-effects}

### PL-STATE-001 — Utrzymuj ważne efekty uboczne na widoku {#pl-state-001--keep-important-side-effects-visible}

Ważne efekty uboczne powinny pozostać widoczne.

Zalecane:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potencjalnie mylące:

```java
sessions.createAndPersistAndNotify(user);
```

jeśli zapis i publikacja zdarzenia są ważnymi, obserwowalnymi z zewnątrz działaniami.

Pureline nie wymaga ujawniania każdej operacji wewnętrznej. Wymaga unikania zaskakującego, ukrytego zachowania.

---

## Niezmienność {#immutability}

### PL-STATE-002 — Domyślnie preferuj wartości niezmienne {#pl-state-002--prefer-immutable-values-by-default}

Domyślnie preferuj wartości niezmienne.

Mutacja powinna być zamierzona, lokalna i łatwa do zauważenia.

Zalecane przykłady to rekordy w Javie, dane `readonly` w TypeScript, `const` w JavaScript, `let` (bez `mut`) w Rust, `val` w Kotlinie, `@dataclass(frozen=True)` w Pythonie oraz krótkotrwały, modyfikowalny stan lokalny.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Tam, gdzie to praktyczne, unikaj współdzielonego stanu modyfikowalnego.
