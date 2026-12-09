# Test

[Guida allo stile del codice](../README.md) · [Specifica originale 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Test {#testing}

I test sono specifiche eseguibili. I test in stile Pureline restano leggibili, deterministici e concentrati sul comportamento osservabile, in modo che il refactoring della struttura interna non rompa asserzioni non correlate.

### PL-TEST-001 — Testa il comportamento, non l'implementazione {#pl-test-001--test-behaviour-not-implementation}

Verifica il contratto osservabile di un'unità o di un confine anziché sequenze di chiamate private o layout interni dei dati.

Copri:

- il normale percorso di successo
- gli input non validi e le condizioni al contorno
- i percorsi di errore, cancellazione e fallimento del ciclo di vita

Evita mock fragili che si limitano a rispecchiare l'implementazione riga per riga; preferisci collaboratori reali o fake ristretti ai veri confini di sistema (rete, filesystem, clock).

### PL-TEST-002 — Mantieni chiari i nomi dei test e le fixture {#pl-test-002--keep-test-names-and-fixtures-clear}

Dai a ogni test un nome basato sul comportamento che verifica, così i fallimenti si spiegano da soli senza leggere il corpo del test.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Costruisci gli input di test ripetuti tramite piccole funzioni di supporto esplicite (`createSession(...)`) invece di copiare grandi blocchi di setup tra i test o nascondere lo stato in fixture condivise profondamente annidate.
