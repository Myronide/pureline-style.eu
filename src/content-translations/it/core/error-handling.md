# Gestione degli errori

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Gestione degli errori {#error-handling}

Gli errori fanno parte del normale flusso di controllo, non sono un ripensamento. Pureline rende espliciti i percorsi di errore, preserva il contesto diagnostico e distingue i fallimenti di dominio recuperabili dai bug di programmazione.

### PL-ERR-001 — Fallisci subito e preserva il contesto {#pl-err-001--fail-early-and-preserve-context}

Valida le precondizioni all'inizio di un'operazione e ritorna o solleva un'eccezione non appena viene rilevato uno stato non valido. Quando propaghi un errore oltre un confine, aggiungi il contesto dell'operazione preservando la causa originale invece di appiattirlo in una semplice stringa.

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

### PL-ERR-002 — Distingui i fallimenti attesi dai bug {#pl-err-002--distinguish-expected-failures-from-bugs}

Modella i fallimenti attesi e recuperabili con il meccanismo esplicito di gestione degli errori del linguaggio: `Result<T, E>` in Rust, `(T, error)` in Go, `std::expected` in C++, eccezioni tipizzate in Java/Python/C# o unioni discriminate in TypeScript.

Riserva i panic, gli abort fatali e le eccezioni non controllate agli invarianti violati o agli errori irrecuperabili di avvio — mai per input utente non validi di routine o record remoti mancanti.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Non scartare mai gli errori in silenzio {#pl-err-003--never-discard-errors-silently}

Non inghiottire i fallimenti con blocchi `catch` vuoti, `except: pass` nudi o codici di ritorno e valori `Result` ignorati. Ogni percorso di errore deve fare esplicitamente una di queste quattro cose:

- propagare il fallimento al chiamante
- recuperare con un fallback ben definito
- registrare nei log ed esporre il fallimento a un confine applicativo
- ignorarlo deliberatamente con un breve commento che spieghi perché il fallimento può essere ignorato in sicurezza
