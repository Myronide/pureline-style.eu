# Manejo de errores

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Manejo de errores {#error-handling}

Los errores forman parte del flujo de control normal, no son un añadido posterior. Pureline hace explícitas las rutas de fallo, conserva el contexto de diagnóstico y distingue los fallos de dominio recuperables de los errores de programación.

### PL-ERR-001 — Fallar pronto y conservar el contexto {#pl-err-001--fail-early-and-preserve-context}

Valida las precondiciones al principio de una operación y devuelve o lanza el error en cuanto se detecte un estado inválido. Al propagar un error a través de un límite, añade contexto de la operación conservando la causa original en lugar de aplanarla en una cadena simple.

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

### PL-ERR-002 — Distinguir los fallos esperados de los bugs {#pl-err-002--distinguish-expected-failures-from-bugs}

Modela los fallos esperados y recuperables con el mecanismo explícito de errores del lenguaje: `Result<T, E>` en Rust, `(T, error)` en Go, `std::expected` en C++, excepciones tipadas en Java/Python/C# o uniones discriminadas en TypeScript.

Reserva los panics, los abortos fatales y las excepciones no comprobadas para invariantes rotas o errores de arranque irrecuperables; nunca para entradas de usuario inválidas habituales ni para registros remotos ausentes.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Nunca descartar errores en silencio {#pl-err-003--never-discard-errors-silently}

No silencies los fallos con bloques `catch` vacíos, `except: pass` sin filtrar ni códigos de retorno o valores `Result` ignorados. Cada ruta de error debe hacer explícitamente una de estas cuatro cosas:

- propagar el fallo al llamador
- recuperarse con un respaldo bien definido
- registrar y exponer el fallo en un límite de la aplicación
- ignorarlo deliberadamente con un comentario breve que explique por qué es seguro ignorar el fallo
