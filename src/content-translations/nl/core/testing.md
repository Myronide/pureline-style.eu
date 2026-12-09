# Testen

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Testen {#testing}

Tests zijn uitvoerbare specificaties. Pureline-tests blijven leesbaar, deterministisch en gericht op waarneembaar gedrag, zodat het refactoren van de interne structuur geen ongerelateerde asserties breekt.

### PL-TEST-001 — Test gedrag, niet de implementatie {#pl-test-001--test-behaviour-not-implementation}

Verifieer het waarneembare contract van een eenheid of grens in plaats van private aanroepvolgorden of interne gegevensstructuren.

Dek het volgende af:

- het normale succespad
- ongeldige invoer en randgevallen
- fout-, annulerings- en levenscyclusfoutpaden

Vermijd fragiele mocks die slechts regel voor regel de implementatie spiegelen; geef de voorkeur aan echte samenwerkende componenten of gerichte fakes op echte systeemgrenzen (netwerk, bestandssysteem, klok).

### PL-TEST-002 — Houd testnamen en fixtures helder {#pl-test-002--keep-test-names-and-fixtures-clear}

Noem elke test naar het gedrag dat wordt geverifieerd, zodat mislukkingen zichzelf verklaren zonder de testbody te hoeven lezen.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Bouw herhaalde testinvoer op met kleine, expliciete hulpfuncties (`createSession(...)`) in plaats van grote opzetblokken door tests te kopiëren of toestand te verbergen in diep geneste gedeelde fixtures.
