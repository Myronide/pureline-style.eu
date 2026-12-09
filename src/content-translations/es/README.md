# Estilo de código Pureline

El estándar de código Pureline 1.8, organizado por tema y lenguaje. Empieza por la [visión general](overview.md), lee las reglas básicas compartidas y aplica después los perfiles de lenguaje y framework que correspondan.

**Flujo lineal. Intención explícita. Ruido mínimo. Unidades pequeñas. Responsabilidad clara. Cohesión antes que tamaño.**

## Cómo aplicar esta guía {#how-to-apply-this-guide}

- Las reglas básicas compartidas se aplican siempre que el lenguaje lo permita de forma natural.
- La sintaxis propia del lenguaje, los formateadores canónicos del lenguaje (`PL-FMT-002`) y las excepciones explícitas de cada perfil tienen prioridad. Por ejemplo, Crystal admite guardas postfijas simples, Rust admite `let ... else` y sigue `rustfmt`, y Emvus admite puntos y coma opcionales.
- Los perfiles en capas heredan sus perfiles base de forma explícita (por ejemplo, TypeScript extiende JavaScript; React, Angular y Vue extienden TypeScript y JavaScript; Flutter extiende Dart).
- Los rangos de tamaño de funciones y clases son heurísticas de revisión (severidad `heuristic`). Mantén junta la lógica cohesiva; el número de líneas por sí solo no es una infracción.
- Conserva los ID de regla estables en las revisiones, los diagnósticos y las supresiones `pureline-ignore <RULE-ID>: <reason>`. Consulta [herramientas y severidad](tooling.md).

## Reglas compartidas {#shared-rules}

| Guía | ID de reglas | Contenido |
|---|---|---|
| [Principios básicos](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Principios e invariantes transversales a todos los lenguajes |
| [Flujo de control](core/control-flow.md) | `PL-CF-001`–`PL-CF-003` | Guard clauses, evitar `else` innecesarios, bloques explícitos |
| [Nombres](core/naming.md) | `PL-NAME-001` | Nombres significativos y convenciones locales |
| [Funciones](core/functions.md) | `PL-FN-001` | Una sola responsabilidad y heurísticas de tamaño |
| [Clases y módulos](core/structure.md) | `PL-STRUCT-001`–`PL-STRUCT-003` | Límites de responsabilidad, densidad de carpetas, cohesión antes que tamaño |
| [Formato](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` | Llamadas compactas, agrupación semántica, prioridad del formateador canónico |
| [Comentarios](core/comments.md) | `PL-DOC-001` | Explicar por qué es necesario un comportamiento inusual |
| [Arquitectura](core/architecture.md) | `PL-ARCH-001`–`PL-ARCH-003` | Abstracciones justificadas, dirección de las dependencias, dependencias explícitas |
| [Estado y efectos secundarios](core/state-and-side-effects.md) | `PL-STATE-001`–`PL-STATE-002` | Efectos secundarios visibles e inmutabilidad por defecto |
| [Manejo de errores](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Fallar pronto con contexto, fallos esperados frente a bugs, nunca descartar errores |
| [Ciclo de vida y concurrencia](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Simetría de recursos, concurrencia estructurada, ejecutores sin bloqueo |
| [Pruebas](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Tests centrados en el comportamiento, nombres y fixtures claros |
| [Límites de seguridad](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Validación de entradas en los límites, mantener los secretos fuera del código y los logs |
| [Rendimiento](core/performance.md) | `PL-PERF-001` | Optimización deliberada y medida de las rutas críticas |

## Reglas específicas por lenguaje {#language-specific-rules}

### Lenguajes de programación {#programming-languages}

| Perfil | ID de reglas | Extiende | Pautas particulares |
|---|---|---|---|
| [Java](languages/java.md) | `PL-JAVA-001`–`PL-JAVA-011` | Básico | Records, interfaces con prefijo `I`, manejo de null, concurrencia, simetría del ciclo de vida, herramientas |
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` | Básico | Llaves, puntos y coma, `const`, async/await, callbacks, herramientas |
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` | Básico, JavaScript | Tipos explícitos o inferidos, `unknown`, interfaces y uniones, herramientas |
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` | Básico | Guardas de error, nombres idiomáticos, interfaces pequeñas del lado del consumidor, `defer`, goroutines, densidad, herramientas |
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` | Básico | Guardas postfijas, `snake_case`, inferencia, manejo de nil, macros, herramientas |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Básico | Ownership, Result/Option, pattern matching, `rustfmt`, RAII, async y FFI, tipos de error, lints centralizados, seguridad ante cancelación, ubicación de los tests |
| [Python](languages/python.md) | `PL-PY-001`–`PL-PY-012` | Básico | Nombres según PEP 8, guard clauses, type hints, excepciones específicas, dataclasses, `ruff` y verificadores de tipos |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Básico | Nombres de .NET, tipos de referencia anulables, records, `using`, async con Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Básico | Propiedad explícita del heap, códigos de error, guard clauses, `clang-format` y `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Básico | RAII, propiedad única, `const` por defecto, `std::expected`, separación de cabeceras |
| [Kotlin](languages/kotlin.md) | `PL-KT-001`–`PL-KT-011` | Básico | `val` antes que `var`, data classes, tipos sellados, null safety, `ktlint` y `detekt` |
| [Swift](languages/swift.md) | `PL-SW-001`–`PL-SW-011` | Básico | `let` antes que `var`, `guard let`, tipos de valor, control de acceso, `swift-format` y SwiftLint |
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` | Básico | `final` y `const`, null safety sólida, parámetros con nombre, tipos sellados |
| [Lua](languages/lua.md) | `PL-LUA-001`–`PL-LUA-012` | Básico | Local por defecto, tablas de módulo, comprobaciones explícitas de nil, `luacheck` y StyLua |
| [GDScript](languages/gdscript.md) | `PL-GD-001`–`PL-GD-010` | Básico | Tipado estático, `@export`, `@onready`, señales, `gdformat` y `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Básico | Inmutable por defecto, tipos de resultado, `or {}`, tipos option, `v fmt` |

### Marcado web y de interfaz {#web-and-ui-markup}

| Perfil | ID de reglas | Extiende | Pautas particulares |
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Básico | Elementos semánticos, una única estructura de encabezados, etiquetas, texto alternativo, cabecera del documento, validación |
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Básico | Tokens, capas de cascada, baja especificidad, sin `!important`, propiedades lógicas, movimiento reducido |
| [QML](languages/qml.md) | `PL-QML-001`–`PL-QML-011` | Básico | Componentes de Qt 6, `required property`, bindings, tokens de Theme, layouts, `qmllint` |

### Frameworks {#frameworks}

| Perfil | ID de reglas | Extiende | Pautas particulares |
|---|---|---|---|
| [React](languages/react.md) | `PL-REACT-001`–`PL-REACT-015` | Básico, JavaScript, TypeScript | React 19 con TypeScript estricto: guardas, hooks, efectos, props, contexto, keys, renderizado puro, enrutamiento, herramientas |
| [Angular](languages/angular.md) | `PL-NG-001`–`PL-NG-009` | Básico, JavaScript, TypeScript | Componentes standalone, signals, OnPush, formularios tipados, `ng lint` |
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` | Básico, JavaScript, TypeScript | `<script setup lang="ts">`, props tipadas, computed, composables, Pinia |
| [Astro](languages/astro.md) | `PL-AS-001`–`PL-AS-009` | Básico, HTML, CSS, TypeScript | Frontmatter tipado, estático por defecto, islas explícitas, estilos con ámbito, colecciones de contenido |
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` | Básico, Dart | Métodos build pequeños, widgets `const`, un único enfoque de estado, comprobaciones de `mounted` |

### Lenguajes en incubación {#incubating-languages}

| Perfil | ID de reglas | Estado | Pautas particulares |
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | En incubación | `.ems`, `namespace`/`use`, puntos y coma, clases de datos, macros AST, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Diseño previsto | `.ev`, `method<Type>`, `where`, Result, `scoped`, ciclos de vida de tareas |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | En incubación | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, paquetes e imports, componentes `.nvh`, contenido Markdown `.nvmd` |

Consulta también la [visión general de los perfiles de lenguaje](languages/README.md), [herramientas y severidad](tooling.md) y [CHANGELOG.md](../../CHANGELOG.md).

## Especificación y mantenimiento {#specification-and-maintenance}

Estos archivos temáticos en `docs/code-style/` son la **única fuente de verdad** para el estándar de código Pureline. La referencia monolítica versionada [Especificación Pureline 1.8](../../PURELINE_SPECIFICATION_1.8.md) se genera directamente a partir de estos archivos para que ambas vistas se mantengan estrictamente sincronizadas.

Al revisar las pautas, edita el archivo temático o de perfil en `docs/code-style/` y ejecuta después:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

No renumeres los ID de regla existentes ni conviertas heurísticas de revisión en infracciones estrictas.
