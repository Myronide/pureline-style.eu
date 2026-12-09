# Testowanie

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Testowanie {#testing}

Testy są wykonywalną specyfikacją. Testy w stylu Pureline pozostają czytelne, deterministyczne i skupione na obserwowalnym zachowaniu, dzięki czemu refaktoryzacja wewnętrznej struktury nie łamie niepowiązanych asercji.

### PL-TEST-001 — Testuj zachowanie, nie implementację {#pl-test-001--test-behaviour-not-implementation}

Weryfikuj obserwowalny kontrakt jednostki lub granicy zamiast prywatnych sekwencji wywołań czy wewnętrznych układów danych.

Uwzględnij:

- normalną ścieżkę sukcesu
- nieprawidłowe dane wejściowe i warunki brzegowe
- ścieżki błędów, anulowania i awarii cyklu życia

Unikaj kruchych mocków, które jedynie odzwierciedlają implementację linia po linii; preferuj rzeczywistych współpracowników lub wąskie atrapy na prawdziwych granicach systemu (sieć, system plików, zegar).

### PL-TEST-002 — Utrzymuj czytelne nazwy testów i fikstury {#pl-test-002--keep-test-names-and-fixtures-clear}

Nazywaj każdy test od zachowania, które weryfikuje, tak aby błędy wyjaśniały się same bez czytania ciała testu.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Buduj powtarzające się dane testowe za pomocą małych, jawnych funkcji pomocniczych (`createSession(...)`) zamiast kopiować duże bloki przygotowawcze między testami czy ukrywać stan w głęboko zagnieżdżonych współdzielonych fiksturach.
