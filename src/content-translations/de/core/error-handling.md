# Fehlerbehandlung

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Fehlerbehandlung {#error-handling}

Fehler gehören zum normalen Kontrollfluss, nicht zu den Nachgedanken. Pureline macht Fehlerpfade explizit, bewahrt Diagnosekontext und unterscheidet behebbare Domänenfehler von Programmierfehlern.

### PL-ERR-001 — Früh scheitern und Kontext bewahren {#pl-err-001--fail-early-and-preserve-context}

Prüfe Vorbedingungen zu Beginn einer Operation und kehre zurück oder löse einen Fehler aus, sobald ein ungültiger Zustand erkannt wird. Wenn du einen Fehler über eine Grenze weiterreichst, ergänze den Operationskontext und bewahre dabei die ursprüngliche Ursache, statt sie auf einen einfachen String zu reduzieren.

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

### PL-ERR-002 — Erwartete Fehler von Bugs unterscheiden {#pl-err-002--distinguish-expected-failures-from-bugs}

Modelliere erwartete, behebbare Fehler mit dem expliziten Fehlermechanismus der Sprache: `Result<T, E>` in Rust, `(T, error)` in Go, `std::expected` in C++, typisierte Ausnahmen in Java/Python/C# oder Discriminated Unions in TypeScript.

Behalte Panics, fatale Abbrüche und ungeprüfte Ausnahmen verletzten Invarianten oder unbehebbaren Startfehlern vor — niemals gewöhnlichen ungültigen Benutzereingaben oder fehlenden entfernten Datensätzen.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Fehler niemals stillschweigend verwerfen {#pl-err-003--never-discard-errors-silently}

Verschlucke Fehler nicht durch leere `catch`-Blöcke, nacktes `except: pass` oder ignorierte Rückgabecodes und `Result`-Werte. Jeder Fehlerpfad muss explizit eines von vier Dingen tun:

- den Fehler an den Aufrufer weiterreichen
- sich mit einem klar definierten Fallback erholen
- den Fehler an einer Anwendungsgrenze protokollieren und nach außen sichtbar machen
- ihn bewusst ignorieren, mit einem kurzen Kommentar, der erklärt, warum das Ignorieren sicher ist
