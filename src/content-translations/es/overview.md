# Estilo de código Pureline 1.8

[Guía de estilo de código](README.md) · [Especificación original 1.8](../../PURELINE_SPECIFICATION_1.8.md) · [Historial de cambios](../../CHANGELOG.md)

## Definición {#definition}

**Pureline** es un estilo de código con criterio propio, centrado en el flujo de control lineal, la intención explícita, el formato compacto, las unidades pequeñas, la responsabilidad clara y el mínimo ruido sintáctico o arquitectónico.

Pureline no busca minimizar los caracteres. Busca minimizar el **código innecesario**.

La dirección de lectura preferida es:

```text
Input
↓
Validation
↓
Transformation
↓
Execution
↓
Result
```

Y no:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

Los principios centrales de Pureline son:

> **Flujo lineal. Intención explícita. Ruido mínimo. Unidades pequeñas. Responsabilidad clara. Cohesión antes que tamaño.**

**Versión 1.8:** completa los ID de las reglas básicas (`PL-FMT-002`, `PL-ARCH-002`–`PL-ARCH-003`, `PL-STATE-001`–`PL-STATE-002`, `PL-PERF-001`, `PL-CORE-023`–`PL-CORE-025`), añade guías básicas dedicadas al manejo de errores (`PL-ERR-*`), el ciclo de vida y la concurrencia (`PL-LIFE-*`), las pruebas (`PL-TEST-*`) y los límites de seguridad (`PL-SEC-*`), define clases de severidad y el formato de supresión transversal `pureline-ignore <RULE-ID>: <reason>`, y establece `docs/code-style/` como la única fuente de verdad para la especificación generada. Se conservan todos los ID de regla existentes y el principio de cohesión antes que tamaño. Consulta [CHANGELOG.md](../../CHANGELOG.md) para ver versiones anteriores.

---

## Resumen de Pureline {#pureline-summary}

El código Pureline debe sentirse:

- lineal
- explícito
- compacto
- moderno
- de bajo ruido
- modular
- cohesivo, sea cual sea su número de líneas
- predecible
- fácil de recorrer con la vista
- fácil de refactorizar
- difícil de malinterpretar

La regla central sigue siendo:

> **Código sin ruido.**

Un segundo principio rige todos los perfiles de lenguaje:

> **Pureline estandariza principios, no sintaxis.**

Un lenguaje debe seguir siendo idiomático. Pureline elimina el ruido innecesario sin despojar a cada lenguaje soportado de las características que lo hacen eficaz desde el principio.
