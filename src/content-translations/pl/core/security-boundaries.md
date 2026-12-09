# Granice bezpieczeństwa

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Granice bezpieczeństwa {#security-boundaries}

Pureline traktuje higienę bezpieczeństwa jako element jawnego zamiaru: niezaufane dane wejściowe są zawężane na brzegu systemu, a wrażliwe dane nigdy nie wyciekają przypadkowo do repozytorium, logów ani komunikatów błędów.

### PL-SEC-001 — Waliduj niezaufane dane wejściowe na granicach {#pl-sec-001--validate-untrusted-input-at-boundaries}

Traktuj ładunki HTTP, argumenty CLI, zmienne środowiskowe, pliki oraz zewnętrzne komunikaty jako niezaufane aż do momentu walidacji. Parsuj i waliduj je raz na granicy systemu do wąskich wartości o typach domenowych, aby wewnętrzna logika nie powtarzała defensywnych sprawdzeń ani nie operowała na surowych łańcuchach znaków.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Stosuj zapytania parametryzowane, bezpieczne escapowanie szablonów oraz strukturalne uruchamianie poleceń (tablice argumentów zamiast konkatenacji poleceń powłoki) zawsze, gdy zewnętrzne wartości trafiają do baz danych, znaczników lub poleceń systemu operacyjnego.

### PL-SEC-002 — Nie umieszczaj sekretów w kodzie, logach ani błędach {#pl-sec-002--keep-secrets-out-of-code-logs-and-errors}

- Nigdy nie wpisuj na sztywno kluczy API, haseł, kluczy prywatnych ani tokenów sesji w plikach źródłowych, testach ani szablonach konfiguracji.
- Wczytuj sekrety ze zmiennych środowiskowych lub dedykowanego menedżera sekretów podczas uruchamiania.
- Redaguj lub pomijaj poświadczenia, tokeny oraz wrażliwe dane osobowe w logach, metrykach i komunikatach błędów widocznych dla użytkownika.
