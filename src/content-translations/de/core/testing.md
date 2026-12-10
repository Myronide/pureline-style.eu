# Tests

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Tests {#testing}

Tests sind ausführbare Spezifikationen. Pureline-Tests bleiben lesbar, deterministisch und auf beobachtbares Verhalten ausgerichtet, sodass das Refaktorieren interner Strukturen keine unbeteiligten Zusicherungen bricht.

### PL-TEST-001 — Verhalten testen, nicht die Implementierung {#pl-test-001--test-behaviour-not-implementation}

Prüfe den beobachtbaren Vertrag einer Einheit oder Grenze statt privater Aufrufreihenfolgen oder interner Datenlayouts.

Decke ab:

- den normalen Erfolgspfad
- ungültige Eingaben und Randbedingungen
- Fehler-, Abbruch- und Lebenszyklus-Fehlerpfade

Vermeide brüchige Mocks, die die Implementierung lediglich Zeile für Zeile spiegeln; bevorzuge echte Kollaborateure oder schmale Fakes an echten Systemgrenzen (Netzwerk, Dateisystem, Uhr).

### PL-TEST-002 — Testnamen und Fixtures klar halten {#pl-test-002--keep-test-names-and-fixtures-clear}

Benenne jeden Test nach dem Verhalten, das er prüft, sodass Fehler sich von selbst erklären, ohne dass man den Testrumpf lesen muss.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Erzeuge wiederkehrende Testeingaben über kleine, explizite Hilfsfunktionen (`createSession(...)`), statt große Setup-Blöcke in Tests zu kopieren oder Zustand in tief verschachtelten gemeinsamen Fixtures zu verstecken.
