# Abstraktionen, Architektur und Abhängigkeiten

[Code-Stil-Anleitung](../README.md) · [Original-Spezifikation 2.0](../../../PURELINE_SPECIFICATION_2.0.md)

## Abstractionsregeln

### PL-ARCH-001 — Abstraktion erfordert einen Grund

Vermeiden Sie Abstraktionen wie:

```text
AbstractBaseFactoryManagerProvider
```

nur um die Doppelarbeit zu verringern.

Gute Gründe für die Abstraktion sind:

```text
multiple real implementations
clear API boundaries
platform-specific implementations
test seams
dependency inversion
shared domain contracts
```

---

## Architektur

### PL-ARCH-002 — Abhängig keitsrichtung klar ablesen

Pureline bevorzugt klare Abhängigkeitsrichtung.

Beispiel:

```text
domain
↓
service
↓
infrastructure
```

oder funktionsorientierte Module:

```text
session/
network/
storage/
command/
runtime/
api/
```

Vermeiden Sie Zyklen wie:

```text
network → session → storage → network
```

---

## Abhängigkeiten

### PL-ARCH-003 — Explicit Dependencies

Abhängigkeiten sollten in Konstruktoren, Funktionsparametern oder expliziten Modulverdrahtungen sichtbar sein.

Vermeiden Sie versteckte globale Zugangsmuster und unnötige Service-Lokatoren.

Abhängigkeitsinjektion wird empfohlen, wo es die Architektur verbessert, aber Pureline erfordert keine schweren DI-Framework.
