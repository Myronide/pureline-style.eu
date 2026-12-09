# Abstrakcje, architektura i zależności

[Przewodnik po stylu kodu](../README.md) · [Oryginalna specyfikacja 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Reguły dotyczące abstrakcji {#abstraction-rules}

### PL-ARCH-001 — Abstrakcja wymaga powodu {#pl-arch-001--abstraction-requires-a-reason}

Unikaj abstrakcji takich jak:

```text
AbstractBaseFactoryManagerProvider
```

stosowanych wyłącznie po to, by ograniczyć duplikację.

Dobre powody do wprowadzenia abstrakcji to:

```text
multiple real implementations
clear API boundaries
platform-specific implementations
test seams
dependency inversion
shared domain contracts
```

---

## Architektura {#architecture}

### PL-ARCH-002 — Jasny kierunek zależności {#pl-arch-002--clear-dependency-direction}

Pureline preferuje jasny kierunek zależności.

Przykład:

```text
domain
↓
service
↓
infrastructure
```

lub moduły zorientowane na funkcje:

```text
session/
network/
storage/
command/
runtime/
api/
```

Unikaj cykli takich jak:

```text
network → session → storage → network
```

---

## Zależności {#dependencies}

### PL-ARCH-003 — Jawne zależności {#pl-arch-003--explicit-dependencies}

Zależności powinny być widoczne w konstruktorach, parametrach funkcji lub jawnym łączeniu modułów.

Unikaj ukrytych wzorców dostępu globalnego i zbędnych service locatorów.

Wstrzykiwanie zależności jest zalecane tam, gdzie poprawia architekturę, ale Pureline nie wymaga ciężkiego frameworka DI.
