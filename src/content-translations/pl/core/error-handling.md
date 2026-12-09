# Obsługa błędów

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Obsługa błędów {#error-handling}

Błędy są częścią normalnego przepływu sterowania, a nie kwestią drugorzędną. Pureline czyni ścieżki błędów jawnymi, zachowuje kontekst diagnostyczny oraz odróżnia możliwe do obsłużenia błędy domenowe od usterek programistycznych.

### PL-ERR-001 — Zgłaszaj błędy wcześnie i zachowuj kontekst {#pl-err-001--fail-early-and-preserve-context}

Waliduj warunki wstępne na początku operacji i zwracaj wynik lub zgłaszaj błąd natychmiast po wykryciu nieprawidłowego stanu. Propagując błąd przez granicę, dodawaj kontekst operacji i zachowuj pierwotną przyczynę zamiast spłaszczać ją do zwykłego łańcucha znaków.

```go
data, err := os.ReadFile(path)
if err != nil {
    return Config{}, fmt.Errorf("read config %s: %w", path, err)
}
```

```python
try:
    payload = json.loads(raw)
except json.JSONDecodeError as error:
    raise ConfigError(f"invalid JSON in {path}") from error
```

### PL-ERR-002 — Odróżniaj oczekiwane błędy od usterek {#pl-err-002--distinguish-expected-failures-from-bugs}

Modeluj oczekiwane, możliwe do obsłużenia błędy za pomocą jawnego mechanizmu błędów danego języka: `Result<T, E>` w Rust, `(T, error)` w Go, `std::expected` w C++, typowanych wyjątków w Java/Python/C# lub unii dyskryminowanych w TypeScript.

Zarezerwuj paniki, krytyczne przerwania i niekontrolowane wyjątki dla naruszonych niezmienników lub nienaprawialnych błędów uruchomieniowych — nigdy dla rutynowych błędnych danych wejściowych użytkownika ani brakujących zdalnych rekordów.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Nigdy nie ignoruj błędów po cichu {#pl-err-003--never-discard-errors-silently}

Nie połykaj błędów pustymi blokami `catch`, gołym `except: pass` ani ignorowanymi kodami powrotu i wartościami `Result`. Każda ścieżka błędu musi jawnie wykonać jedną z czterech czynności:

- przekazać błąd dalej do wywołującego
- odzyskać działanie dzięki jasno zdefiniowanej wartości awaryjnej
- zalogować i ujawnić błąd na granicy aplikacji
- świadomie go zignorować z krótkim komentarzem wyjaśniającym, dlaczego zignorowanie błędu jest bezpieczne
