# Foutafhandeling

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Foutafhandeling {#error-handling}

Fouten maken deel uit van de normale besturingsstroom en zijn geen bijzaak. Pureline maakt foutpaden expliciet, behoudt diagnostische context en onderscheidt herstelbare domeinfouten van programmeerbugs.

### PL-ERR-001 — Faal vroeg en behoud context {#pl-err-001--fail-early-and-preserve-context}

Valideer voorwaarden aan het begin van een bewerking en keer terug of werp een fout zodra een ongeldige toestand wordt gedetecteerd. Voeg bij het doorgeven van een fout over een grens heen bewerkingscontext toe, terwijl de oorspronkelijke oorzaak behouden blijft in plaats van deze plat te slaan tot een gewone tekenreeks.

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

### PL-ERR-002 — Onderscheid verwachte fouten van bugs {#pl-err-002--distinguish-expected-failures-from-bugs}

Modelleer verwachte, herstelbare fouten met het expliciete foutmechanisme van de taal: `Result<T, E>` in Rust, `(T, error)` in Go, `std::expected` in C++, getypeerde uitzonderingen in Java/Python/C# of discriminated unions in TypeScript.

Reserveer panics, fatale aborts en ongecontroleerde uitzonderingen voor geschonden invarianten of onherstelbare opstartfouten — nooit voor routinematige ongeldige gebruikersinvoer of ontbrekende externe records.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Negeer fouten nooit stilzwijgend {#pl-err-003--never-discard-errors-silently}

Slik fouten niet in met lege `catch`-blokken, kale `except: pass` of genegeerde retourcodes en `Result`-waarden. Elk foutpad moet expliciet een van vier dingen doen:

- de fout doorgeven aan de aanroeper
- herstellen met een goed gedefinieerde fallback
- de fout loggen en zichtbaar maken aan een applicatiegrens
- de fout bewust negeren met een korte opmerking die uitlegt waarom negeren veilig is
