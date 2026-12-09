# Confini di sicurezza

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Confini di sicurezza {#security-boundaries}

Pureline considera l'igiene della sicurezza parte dell'intento esplicito: gli input non attendibili vengono ristretti al confine e i dati sensibili non finiscono mai casualmente nel controllo di versione, nei log o nei messaggi di errore.

### PL-SEC-001 — Valida gli input non attendibili ai confini {#pl-sec-001--validate-untrusted-input-at-boundaries}

Tratta i payload HTTP, gli argomenti da riga di comando, le variabili d'ambiente, i file e i messaggi esterni come non attendibili finché non vengono validati. Effettua il parsing e la validazione una sola volta al confine del sistema in valori ristretti e tipizzati per il dominio, così la logica interna non ripete controlli difensivi né opera su stringhe grezze.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Usa query parametrizzate, escaping sicuro dei template ed esecuzione strutturata dei comandi (array di argomenti invece della concatenazione in shell) ogni volta che valori esterni attraversano il confine verso database, markup o comandi del sistema operativo.

### PL-SEC-002 — Tieni i segreti fuori da codice, log ed errori {#pl-sec-002--keep-secrets-out-of-code-logs-and-errors}

- Non inserire mai hardcoded chiavi API, password, chiavi private o token di sessione nei file sorgente, nei test o nei template di configurazione.
- Carica i segreti da variabili d'ambiente o da un secret manager dedicato all'avvio.
- Oscura o ometti credenziali, token e dati personali sensibili dai log, dalle metriche e dai messaggi di errore rivolti agli utenti.
