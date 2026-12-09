# Cycle de vie et concurrence

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Cycle de vie et concurrence {#lifecycle-and-concurrency}

Les ressources et les tâches d'arrière-plan doivent avoir des propriétaires visibles. Pureline privilégie les cycles de vie à portée lexicale et la concurrence structurée afin que le nettoyage et l'arrêt restent prévisibles.

### PL-LIFE-001 — Symétrie du cycle de vie des ressources {#pl-life-001--resource-lifecycle-symmetry}

Chaque ressource ouverte, acquise, allouée, enregistrée ou souscrite doit disposer d'un chemin de fermeture, libération, désallocation, désenregistrement ou désabonnement tout aussi visible.

Privilégiez la portée lexicale native du langage plutôt que le nettoyage manuel dès que possible : RAII/`Drop` en Rust et C++, `with` en Python, `using` en C#, `try-with-resources` en Java, `defer` en Go et `scoped` en Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Concurrence structurée et propriété des tâches {#pl-life-002--structured-concurrency-and-task-ownership}

Chaque tâche d'arrière-plan, thread, goroutine ou fibre effectuant un travail dont dépend l'application doit avoir un propriétaire clair responsable de :

- l'annulation ou le délai d'expiration
- la propagation des erreurs
- l'arrêt ordonné

Évitez les tâches « fire-and-forget » cachées. Privilégiez les portées structurées (telles que `asyncio.TaskGroup`, `errgroup`, `JoinSet` ou `StructuredTaskScope`) afin que les tâches enfants ne puissent pas survivre silencieusement à leur parent.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Ne pas bloquer les boucles d'événements ni les exécuteurs {#pl-life-003--do-not-block-event-loops-or-executors}

N'exécutez jamais d'E/S réseau bloquantes, d'E/S système de fichiers ou de calculs CPU synchrones longs sur un thread d'interface utilisateur, un thread de boucle de jeu ou un thread d'exécuteur asynchrone. Déplacez le travail bloquant vers un pool de workers dédié, un exécuteur bloquant ou un thread virtuel afin que l'ordonnanceur reste réactif.
