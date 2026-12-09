# Cykl życia i współbieżność

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Cykl życia i współbieżność {#lifecycle-and-concurrency}

Zasoby i zadania w tle muszą mieć widocznych właścicieli. Pureline preferuje cykle życia powiązane z zakresem oraz współbieżność strukturalną, dzięki czemu zwalnianie zasobów i zamykanie pozostają przewidywalne.

### PL-LIFE-001 — Symetria cyklu życia zasobów {#pl-life-001--resource-lifecycle-symmetry}

Każdy zasób, który zostaje otwarty, pozyskany, zaalokowany, zarejestrowany lub zasubskrybowany, musi mieć równie widoczną ścieżkę zamknięcia, zwolnienia, dealokacji, wyrejestrowania lub anulowania subskrypcji.

Preferuj natywne dla języka konstrukcje leksykalnego zasięgu zamiast ręcznego sprzątania zawsze, gdy są dostępne: RAII/`Drop` w Rust i C++, `with` w Pythonie, `using` w C#, `try-with-resources` w Javie, `defer` w Go oraz `scoped` w Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Współbieżność strukturalna i własność zadań {#pl-life-002--structured-concurrency-and-task-ownership}

Każde zadanie w tle, wątek, gorutyna lub włókno wykonujące pracę, od której zależy aplikacja, musi mieć jasnego właściciela odpowiedzialnego za:

- anulowanie lub limit czasu
- propagację błędów
- uporządkowane zamykanie

Unikaj ukrytych zadań typu fire-and-forget. Preferuj zakresy strukturalne (takie jak `asyncio.TaskGroup`, `errgroup`, `JoinSet` lub `StructuredTaskScope`), aby zadania potomne nie mogły po cichu przeżyć swojego rodzica.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Nie blokuj pętli zdarzeń ani wątków wykonawczych {#pl-life-003--do-not-block-event-loops-or-executors}

Nigdy nie wykonuj blokującego sieciowego I/O, operacji I/O na systemie plików ani długotrwałej synchronicznej pracy CPU w wątku UI, wątku tyknięć gry ani wątku egzekutora asynchronicznego. Przenoś blokującą pracę do dedykowanej puli wątków roboczych, egzekutora blokującego lub wątku wirtualnego, aby planista pozostał responsywny.
