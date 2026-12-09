# Gestion des erreurs

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Gestion des erreurs {#error-handling}

Les erreurs font partie du flux de contrôle normal, pas d'un ajout après coup. Pureline rend les chemins d'échec explicites, préserve le contexte de diagnostic et distingue les défaillances métier récupérables des bugs de programmation.

### PL-ERR-001 — Échouer tôt et préserver le contexte {#pl-err-001--fail-early-and-preserve-context}

Validez les préconditions au début d'une opération et retournez ou levez une erreur dès qu'un état invalide est détecté. Lorsque vous propagez une erreur à travers une frontière, ajoutez le contexte de l'opération tout en préservant la cause d'origine plutôt que de l'aplatir en une simple chaîne de caractères.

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

### PL-ERR-002 — Distinguer les défaillances attendues des bugs {#pl-err-002--distinguish-expected-failures-from-bugs}

Modélisez les défaillances attendues et récupérables à l'aide du mécanisme d'erreur explicite du langage : `Result<T, E>` en Rust, `(T, error)` en Go, `std::expected` en C++, exceptions typées en Java/Python/C#, ou unions discriminées en TypeScript.

Réservez les panics, arrêts fatals et exceptions non vérifiées aux invariants rompus ou aux erreurs de démarrage irrécupérables — jamais aux entrées utilisateur invalides courantes ni aux enregistrements distants absents.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Ne jamais ignorer les erreurs silencieusement {#pl-err-003--never-discard-errors-silently}

N'étouffez pas les défaillances avec des blocs `catch` vides, des `except: pass` nus, ou des codes de retour et valeurs `Result` ignorés. Chaque chemin d'erreur doit faire explicitement l'une des quatre choses suivantes :

- propager la défaillance à l'appelant
- récupérer avec un repli clairement défini
- journaliser et remonter la défaillance à une frontière de l'application
- l'ignorer délibérément avec un court commentaire expliquant pourquoi l'échec peut être ignoré sans risque
