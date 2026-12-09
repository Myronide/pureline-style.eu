# Frontières de sécurité

[Guide de style de code](../README.md) · [Spécification originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Frontières de sécurité {#security-boundaries}

Pureline traite l'hygiène de sécurité comme une composante de l'intention explicite : les entrées non fiables sont restreintes à la périphérie, et les données sensibles ne fuient jamais par inadvertance dans la gestion de versions, les logs ou les sorties d'erreur.

### PL-SEC-001 — Valider les entrées non fiables aux frontières {#pl-sec-001--validate-untrusted-input-at-boundaries}

Traitez les charges utiles HTTP, les arguments CLI, les variables d'environnement, les fichiers et les messages externes comme non fiables tant qu'ils ne sont pas validés. Analysez-les et validez-les une seule fois à la frontière du système en valeurs étroites et typées métier afin que la logique interne ne répète pas les vérifications défensives et ne manipule pas de chaînes brutes.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Utilisez des requêtes paramétrées, un échappement sûr des gabarits et une exécution structurée des commandes (tableaux d'arguments plutôt que concaténation shell) dès que des valeurs externes passent vers des bases de données, du balisage ou des commandes système.

### PL-SEC-002 — Garder les secrets hors du code, des logs et des erreurs {#pl-sec-002--keep-secrets-out-of-code-logs-and-errors}

- Ne codez jamais en dur des clés API, mots de passe, clés privées ou jetons de session dans les fichiers source, les tests ou les modèles de configuration.
- Chargez les secrets depuis des variables d'environnement ou un gestionnaire de secrets dédié au démarrage.
- Masquez ou omettez les identifiants, jetons et données personnelles sensibles dans les logs, les métriques et les messages d'erreur destinés aux utilisateurs.
