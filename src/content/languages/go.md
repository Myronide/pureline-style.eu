# Go Code Style

[Code style guide](../README.md) · [Original specification 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

Apply the [shared core rules](../README.md#shared-rules) together with this profile. Language-native rules and explicit profile exceptions take precedence over cross-language syntax preferences. [Cohesion over Size](../core/structure.md) applies throughout.

## Go Profile

Pureline Go must remain idiomatic Go. Pureline does not try to make Go look like Java.

### PL-GO-001 — Error Guards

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
error with `%w` to preserve the underlying cause.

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

Avoid meaningless one-letter names unless they are strongly established local conventions.

### PL-GO-004 — Short Receiver Names Are Allowed

Preferred:

```go
func (s *Server) Start() error {
}
```

Receiver names are local, conventional, and unambiguous.

Pureline does not force:

```go
func (server *Server) Start() error {
}
```

when it adds no clarity.

### PL-GO-005 — Small Interfaces

Preferred:

```go
type Storage interface {
    Load(id ID) (*User, error)
    Save(user *User) error
}
```

Avoid oversized interfaces containing unrelated responsibilities.

### PL-GO-006 — Define Interfaces Near Consumers

Interfaces should generally be defined where they are consumed rather than globally pre-designed as large inheritance-style abstractions.

### PL-GO-007 — Use `defer` for Clear Resource Lifecycles

Preferred:

```go
file, err := os.Open(path)

if err != nil {
    return err
}

defer file.Close()
```

### PL-GO-008 — Goroutines Need Ownership

Avoid fire-and-forget goroutines without an explicit lifecycle.

A long-lived goroutine should have clear handling for cancellation, error propagation, shutdown, and ownership.

### PL-GO-009 — Avoid Premature Interface Abstraction

Do not create an interface merely because a concrete type might theoretically have another implementation later. Create abstractions when there is a real consumer need.

### PL-GO-010 — Package and Folder Density

A Go package directory holds at most **12 non-test, non-generated `.go` files** by default (`PL-STRUCT-002`). `_test.go` files, generated code, and bindings do not count. When a package grows beyond that threshold, split along real responsibility boundaries rather than creating tiny, artificial packages.

### PL-GO-011 — Tooling

- Use `gofmt` (or `goimports`) as the formatting authority; Pureline does not require manual formatting that `gofmt` would undo.
- Run `go vet`, `golangci-lint`, and `go test -race ./...` in CI.
- Document every `//nolint:<linter>` directive with a concrete reason and avoid blanket suppressions.
