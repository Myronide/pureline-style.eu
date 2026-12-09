# Pruebas

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Pruebas {#testing}

Los tests son especificaciones ejecutables. Los tests de Pureline se mantienen legibles, deterministas y centrados en el comportamiento observable para que refactorizar la estructura interna no rompa aserciones no relacionadas.

### PL-TEST-001 — Probar el comportamiento, no la implementación {#pl-test-001--test-behaviour-not-implementation}

Verifica el contrato observable de una unidad o un límite en lugar de secuencias privadas de llamadas o disposiciones internas de datos.

Cubre:

- la ruta normal de éxito
- las entradas inválidas y las condiciones de borde
- las rutas de error, cancelación y fallo de ciclo de vida

Evita los mocks frágiles que simplemente reflejan la implementación línea por línea; prefiere colaboradores reales o fakes acotados en los verdaderos límites del sistema (red, sistema de archivos, reloj).

### PL-TEST-002 — Mantener claros los nombres y fixtures de los tests {#pl-test-002--keep-test-names-and-fixtures-clear}

Nombra cada test según el comportamiento que verifica para que los fallos se expliquen por sí solos sin leer el cuerpo del test.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Construye las entradas repetidas de los tests mediante pequeñas funciones auxiliares explícitas (`createSession(...)`) en lugar de copiar bloques grandes de configuración entre tests u ocultar estado en fixtures compartidos con mucha profundidad.
