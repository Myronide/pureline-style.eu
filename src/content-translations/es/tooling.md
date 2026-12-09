# Herramientas, severidad e ID de regla estables

[Guía de estilo de código](README.md) · [Especificación original 1.8](../../PURELINE_SPECIFICATION_1.8.md)

## Modelo de herramientas {#tooling-model}

Las herramientas de Pureline deben compartir la misma especificación de reglas en:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Los diagnósticos deben hacer referencia a ID de regla estables.

Ejemplo:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

Así, el sitio web, la CLI, el formateador, el linter y las integraciones con IDE se mantienen coherentes entre sí.

## Severidad y aplicación de reglas {#rule-severity-and-enforcement}

Las reglas de Pureline se agrupan en tres clases de severidad para que las herramientas hagan cumplir con rigor los defectos reales mientras mantienen pragmáticas las pautas de diseño:

| Clase | Significado | Comportamiento de las herramientas | Ejemplos |
|---|---|---|---|
| `required` | Regla clara de corrección, seguridad o estilo base | Hace fallar las comprobaciones de CI / compilación | `PL-JS-003` (sin `var`), `PL-PY-004` (sin `except` desnudo), `PL-ERR-003` (sin descarte silencioso de errores), `PL-SEC-002` (sin secretos en el código) |
| `recommended` | Convención por defecto de Pureline | Advierte o falla salvo que se suprima con un motivo documentado | `PL-CF-002` (evitar `else`), `PL-STRUCT-002` (límites por defecto de densidad de carpetas), `PL-TS-001` (evitar `any`) |
| `heuristic` | Señal de revisión de diseño y cohesión | Solo aviso informativo; **nunca** una infracción estricta ni una refactorización automática | `PL-STRUCT-003` (cohesión antes que tamaño), `PL-FN-001` (rangos de líneas de función) |

Cada regla se aplica mediante el mecanismo fiable más ligero para el lenguaje:

- `formatter`: formateador canónico del lenguaje (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `dotnet format`)
- `typechecker`: compilador o verificador de tipos estático (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: linter del ecosistema (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`, `detekt`, `SwiftLint`)
- `ast-check`: inspección AST de Pureline adaptada al lenguaje
- `review`: revisión de código humana o asistida por IA

## Estándar de supresión transversal {#cross-language-suppression-standard}

Cuando una excepción a una regla `recommended` o `required` esté realmente justificada, suprime únicamente ese ID de regla concreto en el ámbito más estrecho posible e incluye siempre un motivo breve:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Ejemplos en distintas sintaxis de comentarios:

```ts
// pureline-ignore PL-CF-002: symmetric state transition branch
```

```python
# pureline-ignore PL-PY-007: dynamic third-party webhook payload normalized below
```

```lua
-- pureline-ignore PL-LUA-003: external C host provides this global handle
```

```css
/* pureline-ignore PL-CSS-004: utility class intentionally overrides component spacing */
```

Las supresiones sin un ID de regla o sin un motivo no son válidas. Las supresiones generales para todo un archivo deben rechazarse en la revisión. Por compatibilidad hacia atrás, Novus sigue admitiendo `// pureline:allow-else <reason>` junto con `pureline-ignore`.

## Notas de herramientas específicas por lenguaje {#language-specific-tooling-notes}

**Herramientas de Novus:** el servidor de lenguaje de Novus notifica `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002` y `PL-NAME-001` con la fuente `pureline` cuando `novus.pureline.enabled` está activado. Las páginas `.nvmd` se comprueban a través del `.nvh` que generan, y el generador notifica los errores en la línea del `.nvmd`. Sus umbrales (30/50 líneas por método, 200 líneas por archivo, 10 archivos por carpeta) son valores por defecto que los proyectos pueden ajustar; la exención `// pureline:allow-else <reason>` debe incluir un motivo.

**Requisito de herramientas para Emerald y Emvus:** usa gramáticas separadas para `.ems` y `.ev`. El verificador debe distinguir la sintaxis real y las construcciones AST resueltas de las coincidencias meramente textuales; las declaraciones generadas por macros, las formas de tupla/lista inferidas, los paréntesis opcionales en las declaraciones de método y los puntos y coma opcionales de Emvus requieren un tratamiento que conozca el lenguaje. Los ID de perfil existentes y los recién añadidos deben producir diagnósticos coherentes en todas las herramientas.

**Versionado:** los ID de regla existentes nunca se renumeran. Consulta [CHANGELOG.md](../../CHANGELOG.md) para ver el historial completo de versiones desde la 1.4 hasta la 1.8.
