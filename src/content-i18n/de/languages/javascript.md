# JavaScript-Code-Stil

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

Wenden Sie die [shared core rules](../README.md#shared-rules) zusammen mit diesem Profil an. Sprachen-native Regeln und explizite Profilausnahmen haben Vorrang vor sprachenübergreifenden Syntaxeinstellungen. [Kohäsion über Größe](../core/structure.md) gilt in allen Bereichen.

## JavaScript-Profil

### PL-JS-001 — Klammern sind zwingend erforderlich

Preferred:

```js
if (!user) {
    return;
}
```

Nicht Pureline:

```js
if (!user) return;
```

### PL-JS-002 — Semikolone verwenden

Preferred:

```js
const session = createSession(user);
session.start();
```

Pureline JavaScript verwendet Semikolone konsequent.

### PL-JS-003 — `const` Erste

Preferred:

```js
const user = loadUser();
```

`let` nur für die tatsächliche Neuzuweisung verwenden:

```js
let count = 0;
count++;
```

`var` darf nicht angewendet werden.

Bevorzugen Sie `??`, wenn nur `null` und `undefined` einen Standard auslösen sollten.
Werte wie `0`, `false` und `""` sind erhalten.

```text
− Noisy                                │ ✓ Pureline
                                       │
let timeout = options.timeout;         │ const timeout = options.timeout ?? DEFAULT_TIMEOUT;
if (timeout == null) {                 │
    timeout = DEFAULT_TIMEOUT;         │
}                                      │
```

### PL-JS-004 — bevorzugt `async` / `await`

Preferred:

```js
async function loadUser(id) {
    const response = await fetch(`/users/${id}`);

    if (!response.ok) {
        return null;
    }

    return response.json();
}
```

Vermeiden Sie Versprechungsketten, wenn `async` / `await` einen klareren Regelfluss erzeugt.

### PL-JS-005 — Pfeilfunktionen sind kontextuell

Normale benannte Logik kann regelmäßige Funktionen verwenden:

```js
function createSession(user) {
    return new Session(user);
}
```

Pfeilfunktionen eignen sich gut für lokale Rückrufe:

```js
users.filter(user => user.active());
```

Verwenden Sie standardmäßig nicht überall Pfeilfunktionen..

### PL-JS-006 — Zerstörung muss Klarheit verbessern

Good:

```js
const { id, name } = user;
```

Vermeiden Sie die Zerstörung großer Objekte nur, weil die Sprache es erlaubt.

---

### PL-JS-007 — Ordnerdichte

A JavaScript feature/source folder may contain at most **10 production source modules** by default.

Fassdateien wie `index.js`, Tests, generierte Dateien und Metadaten-nur-Dateien zählen nicht.

Wenn der Ordner die Grenze überschreitet, teilen Sie ihn durch Verantwortung und nicht durch willkürliche Dateianzahl.

### PL-JS-008 — Werkzeugbau

- Format with Prettier or Biome and enforce formatting in CI; Pureline does not demand manual layout that the formatter would undo.
- Lint mit ESLint oder Biome in CI, wobei die Regeln mit `PL-JS-001`–`PL-JS-006` (Bremsen, Semikolone, `prefer-const`, `no-var`) abgestimmt sind.
- Vermeiden Sie die decke `// eslint-disable` Kommentare; unterdrücken Sie nur eine bestimmte Regel mit einem kurzen Grund.
