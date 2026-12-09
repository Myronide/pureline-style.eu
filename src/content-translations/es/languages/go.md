# Estilo de código Go

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

Aplica las [reglas básicas compartidas](../README.md#shared-rules) junto con este perfil. Las reglas propias del lenguaje y las excepciones explícitas del perfil tienen prioridad sobre las preferencias de sintaxis comunes a todos los lenguajes. La [cohesión antes que tamaño](../core/structure.md) rige en todo momento.

## Perfil de Go {#go-profile}

Pureline Go debe seguir siendo Go idiomático. Pureline no intenta que Go se parezca a Java.

### PL-GO-001 — Guardas de error {#pl-go-001--error-guards}

Preferible:

```go
user, err := loadUser(id)

if err != nil {
    return nil, err
}

session := createSession(user)
return session, nil
```

Esto encaja de forma natural con la filosofía de Pureline de empezar por las guardas.

Cuando el llamador carecería de otro modo del contexto de la operación, envuelve
el error con `%w` para conservar la causa subyacente.

```text
− Without operation context       │ ✓ Pureline
                                  │
data, err := os.ReadFile(path)    │ data, err := os.ReadFile(path)
if err != nil {                   │ if err != nil {
    return nil, err               │     return nil, fmt.Errorf("load config: %w", err)
}                                 │ }
```

### PL-GO-002 — Evita `else` después de ramas que terminan {#pl-go-002--avoid-else-after-terminating-branches}

Evita:

```go
if err != nil {
    return nil, err
} else {
    return createSession(user), nil
}
```

Prefiere:

```go
if err != nil {
    return nil, err
}

return createSession(user), nil
```

### PL-GO-003 — Los nombres deben seguir siendo idiomáticos {#pl-go-003--naming-must-remain-idiomatic}

Bien:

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

Evita los nombres de una letra sin significado, salvo que sean convenciones locales muy consolidadas.

### PL-GO-004 — Se permiten los nombres cortos de receptor {#pl-go-004--short-receiver-names-are-allowed}

Preferible:

```go
func (s *Server) Start() error {
}
```

Los nombres de receptor son locales, convencionales y no ambiguos.

Pureline no impone:

```go
func (server *Server) Start() error {
}
```

cuando no aporta claridad.

### PL-GO-005 — Interfaces pequeñas {#pl-go-005--small-interfaces}

Preferible:

```go
type Storage interface {
    Load(id ID) (*User, error)
    Save(user *User) error
}
```

Evita las interfaces sobredimensionadas que reúnen responsabilidades sin relación entre sí.

### PL-GO-006 — Define las interfaces cerca de sus consumidores {#pl-go-006--define-interfaces-near-consumers}

Las interfaces deben definirse, por lo general, donde se consumen, y no diseñarse de antemano de forma global como grandes abstracciones al estilo de la herencia.

### PL-GO-007 — Usa `defer` para ciclos de vida de recursos claros {#pl-go-007--use-defer-for-clear-resource-lifecycles}

Preferible:

```go
file, err := os.Open(path)

if err != nil {
    return err
}

defer file.Close()
```

### PL-GO-008 — Las goroutines necesitan un dueño {#pl-go-008--goroutines-need-ownership}

Evita las goroutines de «lanzar y olvidar» sin un ciclo de vida explícito.

Una goroutine de larga duración debe tener un tratamiento claro de la cancelación, la propagación de errores, el apagado y la propiedad.

### PL-GO-009 — Evita la abstracción prematura con interfaces {#pl-go-009--avoid-premature-interface-abstraction}

No crees una interfaz solo porque un tipo concreto pudiera, en teoría, tener otra implementación más adelante. Crea abstracciones cuando exista una necesidad real de un consumidor.

### PL-GO-010 — Densidad de paquetes y carpetas {#pl-go-010--package-and-folder-density}

Un directorio de paquete de Go contiene como máximo **12 archivos `.go` que no sean de test ni generados** por defecto (`PL-STRUCT-002`). Los archivos `_test.go`, el código generado y los bindings no cuentan. Cuando un paquete supera ese umbral, divídelo siguiendo límites reales de responsabilidad en lugar de crear paquetes minúsculos y artificiales.

### PL-GO-011 — Herramientas {#pl-go-011--tooling}

- Usa `gofmt` (o `goimports`) como autoridad de formato; Pureline no exige formato manual que `gofmt` desharía.
- Ejecuta `go vet`, `golangci-lint` y `go test -race ./...` en la CI.
- Documenta cada directiva `//nolint:<linter>` con un motivo concreto y evita las supresiones generales.
