# Bezeichnung

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Bezeichnung

### PL-NAME-001 — Namen müssen sinnvoll sein

Good:

```text
request
session
player
packet
handler
storage
result
connection
worker
```

Avoid:

```text
r
s
p
x
tmp
obj
data2
thing
```

Vermeiden Sie auch Namen, die unnötig lang sind:

```text
currentIncomingPlayerConnectionRequestObject
```

Die Regel lautet:

> **As kurz wie möglich, so explizit wie nötig.**

Ausnahmen sind für etablierte lokale Konventionen wie z. B. Schleifenzähler zulässig:

```java
for (int i = 0; i < size; i++) {
}
```
