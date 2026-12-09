# Ciclo de vida y concurrencia

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Ciclo de vida y concurrencia {#lifecycle-and-concurrency}

Los recursos y el trabajo en segundo plano deben tener responsables visibles. Pureline prefiere ciclos de vida con ámbito y concurrencia estructurada para que la limpieza y el cierre sigan siendo predecibles.

### PL-LIFE-001 — Simetría del ciclo de vida de los recursos {#pl-life-001--resource-lifecycle-symmetry}

Todo recurso que se abre, adquiere, asigna, registra o suscribe debe tener una ruta igualmente visible para cerrarse, liberarse, desasignarse, desregistrarse o cancelar su suscripción.

Prefiere el ámbito léxico nativo del lenguaje frente a la limpieza manual siempre que esté disponible: RAII/`Drop` en Rust y C++, `with` en Python, `using` en C#, `try-with-resources` en Java, `defer` en Go y `scoped` en Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Concurrencia estructurada y propiedad de tareas {#pl-life-002--structured-concurrency-and-task-ownership}

Toda tarea en segundo plano, hilo, goroutine o fibra que realice trabajo del que depende la aplicación debe tener un propietario claro responsable de:

- cancelación o tiempo de espera
- propagación de errores
- cierre ordenado

Evita las tareas ocultas de tipo fire-and-forget. Prefiere ámbitos estructurados (como `asyncio.TaskGroup`, `errgroup`, `JoinSet` o `StructuredTaskScope`) para que las tareas hijas no puedan sobrevivir en silencio a su padre.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — No bloquear bucles de eventos ni ejecutores {#pl-life-003--do-not-block-event-loops-or-executors}

Nunca ejecutes E/S de red bloqueante, E/S de sistema de archivos ni trabajo de CPU síncrono prolongado en un hilo de interfaz de usuario, un hilo de tick de juego o un hilo de ejecutor asíncrono. Mueve el trabajo bloqueante a un pool de workers dedicado, un ejecutor bloqueante o un hilo virtual para que el planificador siga respondiendo.
