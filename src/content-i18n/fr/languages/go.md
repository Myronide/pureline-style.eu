# Go Code Style

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

Appliquer les [règles de base partagées](../README.md#shared-rules) avec ce profil. Les règles linguistiques et les exceptions explicites de profil ont priorité sur les préférences syntaxiques entre langues. [Cohésion sur taille](../core/structure.md) s'applique tout au long.

## Aller au profil

Pureline Go doit rester idiomatique Go. Pureline n'essaie pas de faire ressembler Go à Java.

### PL-GO-001 — Garde-erreurs

Préféré:

```go
user, err := loadUser(id)

if err != nil {
    return nil, err
}

session := createSession(user)
return session, nil
```

Cela correspond naturellement à la philosophie de Pureline en première garde.

Lorsque l'appelant n'aurait pas le contexte de l'opération, enveloppez la
erreur avec `%w` pour préserver la cause sous-jacente.

```text
− Without operation context       │ ✓ Pureline
                                  │
data, err := os.ReadFile(path)    │ data, err := os.ReadFile(path)
if err != nil {                   │ if err != nil {
    return nil, err               │     return nil, fmt.Errorf("load config: %w", err)
}                                 │ }
```

### PL-GO-002 — Évitez les branches `else` après la nomination

Évitez:

```go
if err != nil {
    return nil, err
} else {
    return createSession(user), nil
}
```

Préférez :

```go
if err != nil {
    return nil, err
}

return createSession(user), nil
```

### PL-GO-003 — La désignation doit rester idiomatique

Good:

```text
user
session
conn
server
packet
request
ctx
err
wg
tx
```

Évitez les noms d'une lettre sans signification, sauf s'ils sont des conventions locales solidement établies.

### PL-GO-004 — Noms courts des récepteurs autorisés

Préféré:

```go
func (s *Server) Start() error {
}
```

Les noms de récepteurs sont locaux, conventionnels et sans ambiguïté.

Pureline ne doit pas forcer:

```go
func (server *Server) Start() error {
}
```

quand il n'y a pas de clarté.

### PL-GO-005 — Petites interfaces

Préféré:

```go
type Storage interface {
    Load(id ID) (*User, error)
    Save(user *User) error
}
```

Évitez les interfaces surdimensionnées qui comportent des responsabilités non liées.

### PL-GO-006 — Définir des interfaces près des consommateurs

Les interfaces doivent généralement être définies là où elles sont consommées plutôt que globalement pré-conçues comme de grandes abstractions de style héritage.

### PL-GO-007 — Utiliser `defer` pour des cycles de vie clairs des ressources

Préféré:

```go
file, err := os.Open(path)

if err != nil {
    return err
}

defer file.Close()
```

### PL-GO-008 — Goroutines ont besoin de propriété

Évitez les goroutines sans cycle de vie explicite.

Une goroutine à longue durée de vie devrait avoir une gestion claire pour l'annulation, la propagation d'erreurs, l'arrêt et la propriété.

### PL-GO-009 — Éviter l'abstraction de l'interface prématurée

Ne créez pas une interface simplement parce qu'un type concret pourrait théoriquement avoir une autre mise en œuvre plus tard. Créer des abstractions quand il y a un besoin réel du consommateur.

### PL-GO-010 — Package and Folder Density

A Go package directory holds at most **12 non-test, non-generated `.go` files** by default (`PL-STRUCT-002`). `_test.go` files, generated code, and bindings do not count. When a package grows beyond that threshold, split along real responsibility boundaries rather than creating tiny, artificial packages.

### PL-GO-011 — Outillage

- Use `gofmt` (or `goimports`) as the formatting authority; Pureline does not require manual formatting that `gofmt` would undo.
- Run `go vet`, `golangci-lint`, and `go test -race ./...` in CI.
- Document every `//nolint:<linter>` directive with a concrete reason and avoid blanket suppressions.
