# Go Code Style

[Code style guide](../README.md) · [Original specification 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

Apply the [shared core rules](../README.md#shared-rules) together with this profile. Language-native rules and explicit profile exceptions take precedence over cross-language syntax preferences. [Cohesion over Size](../core/structure.md) applies throughout.

## Go Profile

Pureline Go must remain idiomatic Go. Pureline does not try to make Go look like Java.

### PL-GO-001. Guardie degli errori l' '

Preferred:

```go
user, err := loadUser(id)

if err != nil {
    return nil, err
}

session := createSession(user)
return session, nil
```

This naturally matches Pureline's guard-first philosophy.

When the caller would otherwise lack the operation's context, wrap the
errore con `%w` per preservare la causa sottostante.

```text
− Without operation context       │ ✓ Pureline
                                  │
data, err := os.ReadFile(path)    │ data, err := os.ReadFile(path)
if err != nil {                   │ if err != nil {
    return nil, err               │     return nil, fmt.Errorf("load config: %w", err)
}                                 │ }
```

### PL-GO-002 — Avoid `else` After Terminating Branches

Avoid:

```go
if err != nil {
    return nil, err
} else {
    return createSession(user), nil
}
```

Prefer:

```go
if err != nil {
    return nil, err
}

return createSession(user), nil
```

### PL-GO-003 — Naming Must Remain Idiomatic

Bene:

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

Avoid meaningless one-letter names unless they are strongly established local conventions.

### PL-GO-004. I nomi brevi del destinatario sono ammessi'(H)'(H))

Preferred:

```go
func (s *Server) Start() error {
}
```

Receiver names are local, conventional, and unambiguous.

Pureline non forza:

```go
func (server *Server) Start() error {
}
```

when it adds no clarity.

### PL-GO-005. Piccole interfacce

Preferred:

```go
type Storage interface {
    Load(id ID) (*User, error)
    Save(user *User) error
}
```

Evitare interfacce sovradimensionate contenenti responsabilità non correlate..

### PL-GO-006. Interfacce precise nei confronti dei consumatori

Le interfacce dovrebbero essere generalmente definite dove vengono consumate piuttosto che pre-progettato globalmente come grandi astrazioni in stile ereditario.

### PL-GO-007. Usa `defer` per cicli di vita delle risorse chiari

Preferred:

```go
file, err := os.Open(path)

if err != nil {
    return err
}

defer file.Close()
```

### PL-GO-008. Goroutines bisogno di proprietà

Avoid fire-and-forget goroutines without an explicit lifecycle.

A long-lived goroutine should have clear handling for cancellation, error propagation, shutdown, and ownership.

### PL-GO-009 — Avoid Premature Interface Abstraction

Do not create an interface merely because a concrete type might theoretically have another implementation later. Create abstractions when there is a real consumer need.

### PL-GO-010 — Package and Folder Density

A Go package directory holds at most **12 non-test, non-generated `.go` files** by default (`PL-STRUCT-002`). `_test.go` files, generated code, and bindings do not count. When a package grows beyond that threshold, split along real responsibility boundaries rather than creating tiny, artificial packages.

### PL-GO-011. Troppo,, p.., p...

- Use `gofmt` (or `goimports`) as the formatting authority; Pureline does not require manual formatting that `gofmt` would undo.
- Run `go vet`, `golangci-lint`, and `go test -race ./...` in CI.
- Document every `//nolint:<linter>` directive with a concrete reason and avoid blanket suppressions.
