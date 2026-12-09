# Beveiligingsgrenzen

[Codestijlgids](../README.md) · [Oorspronkelijke specificatie 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Beveiligingsgrenzen {#security-boundaries}

Pureline behandelt beveiligingshygiëne als onderdeel van expliciete intentie: onvertrouwde invoer wordt aan de rand afgebakend en gevoelige gegevens lekken nooit zomaar naar versiebeheer, logs of foutuitvoer.

### PL-SEC-001 — Valideer onvertrouwde invoer aan grenzen {#pl-sec-001--validate-untrusted-input-at-boundaries}

Behandel HTTP-payloads, CLI-argumenten, omgevingsvariabelen, bestanden en externe berichten als onvertrouwd totdat ze zijn gevalideerd. Parseer en valideer ze eenmaal aan de systeemgrens naar strikte, domeingetypeerde waarden, zodat de interne logica defensieve controles niet hoeft te herhalen en niet op ruwe tekenreeksen werkt.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Gebruik geparametriseerde queries, veilige template-escaping en gestructureerde commando-uitvoering (argumentarrays in plaats van shell-concatenatie) telkens wanneer externe waarden naar databases, opmaak of OS-commando's gaan.

### PL-SEC-002 — Houd geheimen buiten code, logs en foutmeldingen {#pl-sec-002--keep-secrets-out-of-code-logs-and-errors}

- Codeer API-sleutels, wachtwoorden, privésleutels of sessietokens nooit hard in bronbestanden, tests of configuratiesjablonen.
- Laad geheimen bij het opstarten vanuit omgevingsvariabelen of een speciale secret manager.
- Maskeer of verwijder inloggegevens, tokens en gevoelige persoonsgegevens uit logs, metrics en gebruikersgerichte foutmeldingen.
