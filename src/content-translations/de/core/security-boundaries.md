# Sicherheitsgrenzen

[Code-Style-Leitfaden](../README.md) · [Originalspezifikation 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Sicherheitsgrenzen {#security-boundaries}

Pureline behandelt Sicherheitshygiene als Teil expliziter Absicht: Nicht vertrauenswürdige Eingaben werden am Rand eingegrenzt, und sensible Daten gelangen niemals beiläufig in die Versionskontrolle, in Logs oder in Fehlerausgaben.

### PL-SEC-001 — Nicht vertrauenswürdige Eingaben an Grenzen validieren {#pl-sec-001--validate-untrusted-input-at-boundaries}

Behandle HTTP-Payloads, CLI-Argumente, Umgebungsvariablen, Dateien und externe Nachrichten bis zur Validierung als nicht vertrauenswürdig. Parse und validiere sie einmalig an der Systemgrenze in eng gefasste, fachlich typisierte Werte, damit innere Logik defensive Prüfungen nicht wiederholen oder auf rohen Strings arbeiten muss.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Verwende parametrisierte Abfragen, sicheres Template-Escaping und strukturierte Befehlsausführung (Argument-Arrays statt Shell-Konkatenation), wann immer externe Werte in Datenbanken, Markup oder Betriebssystembefehle übergehen.

### PL-SEC-002 — Geheimnisse aus Code, Logs und Fehlermeldungen heraushalten {#pl-sec-002--keep-secrets-out-of-code-logs-and-errors}

- Schreibe niemals API-Schlüssel, Passwörter, private Schlüssel oder Session-Tokens fest in Quelldateien, Tests oder Konfigurationsvorlagen.
- Lade Geheimnisse beim Start aus Umgebungsvariablen oder einem dedizierten Secret Manager.
- Schwärze oder entferne Zugangsdaten, Tokens und sensible personenbezogene Daten aus Logs, Metriken und benutzerorientierten Fehlermeldungen.
