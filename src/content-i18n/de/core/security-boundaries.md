# Sicherheits- und Sicherheitsmaßnahmen

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Sicherheits- und Sicherheitsmaßnahmen

Pureline behandelt Sicherheitshygiene als Teil expliziter Absicht: untrusted Input wird am Rand eingeengt, und sensible Daten leaks nie zufällig in die Quellsteuerung, Protokolle oder Fehlerausgabe.

### PL-SEC-001 — Untrusted Input bei den Boundaries bestätigen

Treat HTTP payloads, CLI arguments, environment variables, files, and external messages as untrusted until validated. Parse and validate them once at the system boundary into narrow, domain-typed values so inner logic does not repeat defensive checks or operate on raw strings.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Use parameterized queries, safe template escaping, and structured command execution (argument arrays instead of shell concatenation) whenever external values cross into databases, markup, or OS commands.

### PL-SEC-002 — Keep Secrets Out of Code, Logs, and Errors

- Never hardcode API keys, passwords, private keys, or session tokens in source files, tests, or configuration templates.
- Load secrets from environment variables or a dedicated secret manager at startup.
- Redact or omit credentials, tokens, and sensitive personal data from logs, metrics, and user-facing error messages.
