# Error Handling

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Error Handling

Errors are part of normal control flow, not an afterthought. Pureline makes failure paths explicit, preserves diagnostic context, and distinguishes recoverable domain failures from programming bugs.

### PL-ERR-001 — Fail Early and Preserve Context

Validate preconditions at the start of an operation and return or raise as soon as an invalid state is detected. When propagating an error across a boundary, add operation context while preserving the original cause rather than flattening it to a plain string.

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

### PL-ERR-002 — Distinguish Expected Failures from Bugs

Modell erwartet, wiederherstellbare Fehler mit dem expliziten Fehlermechanismus der Sprache: `Result<T, E>` in Rust, `(T, error)` in Go, `std::expected` in C++, TypeScript-Ausnahmen in Java/Python oder diskriminierte Gewerkschaften.

Reserve Paniken, fatale Aborte und unkontrollierte Ausnahmen für gebrochene Invarianten oder unwiederholbare Startfehler – niemals für routinemäßige ungültige Benutzereingaben oder fehlende Remote-Datensätze.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Fehler nie verwerfen

Nicht schlucken bei leeren `catch`-Blöcken, bloßem `except: pass` oder ignorierten Rückgabecodes und `Result`-Werten. Jeder Fehlerpfad muss eines von vier Dingen explizit tun:

- das Versagen des Anrufers propagieren
- mit einem genau definierten Fallback erholen
- log and surface the failure at an application boundary
- ignore it deliberately with a short comment explaining why failure is safe to ignore
