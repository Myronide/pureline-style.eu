# Tests

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Tests {#testing}

Les tests sont des spécifications exécutables. Les tests Pureline restent lisibles, déterministes et centrés sur le comportement observable afin qu'un refactoring de la structure interne ne casse pas des assertions sans rapport.

### PL-TEST-001 — Tester le comportement, pas l'implémentation {#pl-test-001--test-behaviour-not-implementation}

Vérifiez le contrat observable d'une unité ou d'une frontière plutôt que des séquences d'appels privées ou des structures de données internes.

Couvrez :

- le chemin nominal de succès
- les entrées invalides et les conditions aux limites
- les chemins d'erreur, d'annulation et d'échec du cycle de vie

Évitez les mocks fragiles qui se contentent de refléter l'implémentation ligne par ligne ; privilégiez des collaborateurs réels ou des doubles restreints aux véritables frontières du système (réseau, système de fichiers, horloge).

### PL-TEST-002 — Garder des noms de tests et des fixtures clairs {#pl-test-002--keep-test-names-and-fixtures-clear}

Nommez chaque test d'après le comportement qu'il vérifie afin que les échecs s'expliquent d'eux-mêmes sans avoir à lire le corps du test.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Construisez les entrées de test répétées au moyen de petites fonctions utilitaires explicites (`createSession(...)`) plutôt que de copier de gros blocs de préparation d'un test à l'autre ou de cacher l'état dans des fixtures partagées profondément imbriquées.
