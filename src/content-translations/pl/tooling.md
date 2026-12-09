# Narzędzia, poziomy istotności i stabilne identyfikatory reguł

[Przewodnik po stylu kodu](README.md) · [Oryginalna specyfikacja 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Model narzędzi {#tooling-model}

Narzędzia Pureline powinny współdzielić tę samą specyfikację reguł w:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Diagnostyka powinna odwoływać się do stabilnych identyfikatorów reguł.

Przykład:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

Dzięki temu strona internetowa, CLI, formatter, linter i integracje z IDE pozostają spójne.

## Istotność reguł i egzekwowanie {#rule-severity-and-enforcement}

Reguły Pureline dzielą się na trzy klasy istotności, dzięki czemu narzędzia rygorystycznie egzekwują rzeczywiste defekty, zachowując pragmatyczne podejście do wskazówek projektowych:

| Klasa | Znaczenie | Zachowanie narzędzi | Przykłady |
|---|---|---|---|
| `required` | Jasna reguła poprawności, bezpieczeństwa lub podstawowego stylu | Powoduje błąd CI / budowania | `PL-JS-003` (brak `var`), `PL-PY-004` (brak gołego `except`), `PL-ERR-003` (brak cichego ignorowania błędów), `PL-SEC-002` (brak zakodowanych sekretów) |
| `recommended` | Domyślna konwencja Pureline | Ostrzega lub zgłasza błąd, chyba że wyciszono z udokumentowanym powodem | `PL-CF-002` (unikaj `else`), `PL-STRUCT-002` (domyślna gęstość folderów), `PL-TS-001` (unikaj `any`) |
| `heuristic` | Sygnał do przeglądu projektu i spójności | Wyłącznie informacyjne powiadomienie; **nigdy** twarde naruszenie ani automatyczna refaktoryzacja | `PL-STRUCT-003` (Spójność ponad rozmiar), `PL-FN-001` (zakresy liczby linii funkcji) |

Każda reguła jest egzekwowana przez najlżejszy niezawodny mechanizm dla danego języka:

- `formatter`: kanoniczny formatter języka (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker`: kompilator lub statyczny kontroler typów (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: linter z ekosystemu języka (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check`: inspekcja AST Pureline świadoma danego języka
- `review`: przegląd kodu przez człowieka lub wspomagany przez AI

## Międzyjęzykowy standard wyciszeń {#cross-language-suppression-standard}

Gdy wyjątek od reguły `recommended` lub `required` jest rzeczywiście uzasadniony, wycisz wyłącznie ten konkretny identyfikator reguły w najwęższym zakresie i zawsze dodaj krótkie uzasadnienie:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Przykłady w różnych składniach komentarzy:

```ts
// pureline-ignore PL-CF-002: symmetric state transition branch
```

```python
# pureline-ignore PL-PY-007: dynamic third-party webhook payload normalized below
```

```lua
-- pureline-ignore PL-LUA-003: external C host provides this global handle
```

```css
/* pureline-ignore PL-CSS-004: utility class intentionally overrides component spacing */
```

Wyciszenia bez identyfikatora reguły lub bez uzasadnienia są nieprawidłowe. Ogólne wyciszenia dla całego pliku należy odrzucać podczas przeglądu. Dla zachowania zgodności wstecznej Novus nadal wspiera `// pureline:allow-else <reason>` obok `pureline-ignore`.

## Uwagi narzędziowe specyficzne dla języków {#language-specific-tooling-notes}

**Narzędzia Novus:** serwer języka Novus raportuje `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002` i `PL-NAME-001` ze źródłem `pureline`, gdy ustawiono `novus.pureline.enabled`. Strony `.nvmd` są sprawdzane przez wygenerowany z nich plik `.nvh`, a generator zgłasza błędy w linii pliku `.nvmd`. Jego progi (30/50 linii na metodę, 200 linii na plik, 10 plików w folderze) to wartości domyślne, które projekty mogą dostosować; wyjątek `// pureline:allow-else <reason>` musi zawierać uzasadnienie.

**Wymaganie dla narzędzi Emerald i Emvus:** używaj osobnych gramatyk dla `.ems` i `.ev`. Checker musi odróżniać prawdziwą składnię i rozwiązane konstrukcje AST od tekstowych sobowtórów; deklaracje generowane przez makra, wnioskowane formy krotek i list, opcjonalne nawiasy w deklaracjach metod oraz opcjonalne średniki w Emvus wymagają obsługi świadomej języka. Istniejące i nowo dodane identyfikatory profili muszą dawać spójną diagnostykę we wszystkich narzędziach.

**Wersjonowanie:** Istniejące identyfikatory reguł nigdy nie są renumerowane. Zobacz [CHANGELOG.md](../../CHANGELOG.md), aby przejrzeć pełną historię wersji od 1.4 do 1.8.
