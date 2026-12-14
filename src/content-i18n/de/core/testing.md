# Prüfung

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Prüfung

Die Parameter sind ausführbar. Pureline-Tests bleiben lesbar, deterministisch und konzentriert sich auf beobachtbares Verhalten, so dass die refaktorisierende interne Struktur keine unabhängigen Aussagen bricht.

### PL-TEST-001 — Testverhalten, nicht Durchführung

Prüfen Sie den beobachtbaren Vertrag einer Einheit oder Grenze statt privater Callsequenzen oder interner Datenlayouts.

Abdeckung:

- der normale Erfolgsweg
- Ungültige Eingabe- und Randbedingungen
- Fehler, Stornierung und Lebenszyklus-Fehlerpfade

Vermeiden Sie spröde Spotts, die lediglich die Implementierungszeilen nach Zeile spiegeln; bevorzugen Sie echte Kollaborateure oder schmale Fälschungen an wahren Systemgrenzen (Netzwerk, Dateisystem, Uhr).

### PL-TEST-002 — Prüfnamen und -einrichtungen löschen

Name jeder Prüfung nach dem Verhalten, das sie überprüft, so dass Fehler erklären sich, ohne das Prüfkörper lesen.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Erstellen Sie wiederholte Testeingaben durch kleine, explizite Helferfunktionen (`createSession(...)`) anstatt große Setup-Blöcke über Tests oder Versteckzustand in tief verschachtelten gemeinsamen Halterungen zu kopieren.
