# Pureline Code Style 1.8

[Przewodnik po stylu kodu](README.md) · [Oryginalna specyfikacja 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Lista zmian](../../CHANGELOG.md)

## Definicja {#definition}

**Pureline** to zdecydowany styl kodowania skoncentrowany na liniowym przepływie sterowania, jawnym zamiarze, zwartym formatowaniu, małych jednostkach, jasnej własności oraz minimalnym szumie składniowym i architektonicznym.

Pureline nie dąży do minimalizacji liczby znaków. Dąży do minimalizacji **zbędnego kodu**.

Preferowany kierunek czytania to:

```text
Input
↓
Validation
↓
Transformation
↓
Execution
↓
Result
```

A nie:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

Główne zasady Pureline to:

> **Liniowy przepływ. Jawny zamiar. Minimalny szum. Małe jednostki. Jasna własność. Spójność ponad rozmiar.**

**Wersja 1.8:** Uzupełnia identyfikatory reguł podstawowych (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), dodaje dedykowane przewodniki podstawowe dla obsługi błędów (`PL-ERR-*`), cyklu życia i współbieżności (`PL-LIFE-*`), testowania (`PL-TEST-*`) oraz granic bezpieczeństwa (`PL-SEC-*`), definiuje klasy istotności i międzyjęzykowy format wyciszeń `pureline-ignore <RULE-ID>: <reason>`, a także ustanawia katalog `docs/code-style/` jedynym źródłem prawdy dla generowanej specyfikacji. Wszystkie istniejące identyfikatory reguł oraz zasada Spójność ponad rozmiar zostały zachowane. Wcześniejsze wydania opisano w [CHANGELOG.md](../../CHANGELOG.md).

---

## Podsumowanie Pureline {#pureline-summary}

Kod w stylu Pureline powinien być:

- liniowy
- jawny
- zwarty
- nowoczesny
- ubogi w szum
- modularny
- spójny niezależnie od liczby linii
- przewidywalny
- łatwy do przejrzenia wzrokiem
- łatwy do refaktoryzacji
- trudny do zrozumienia opacznie

Podstawowa zasada pozostaje niezmienna:

> **Kod bez szumu.**

Drugą zasadą, która obowiązuje w każdym profilu języka, jest:

> **Pureline standaryzuje zasady, nie składnię.**

Język powinien pozostać idiomatyczny. Pureline usuwa zbędny szum, nie odbierając przy tym cech, które w ogóle sprawiają, że każdy ze wspieranych języków jest skuteczny.
