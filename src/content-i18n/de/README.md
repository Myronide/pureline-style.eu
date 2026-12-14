# Pureline-Codestil

Der Pureline 2.0-Code-Standard, nach Thema und Sprache organisiert. Beginnen Sie mit der [Übersicht](overview.md), lesen Sie die geteilten Kernregeln, dann wenden Sie die entsprechende Sprache und Rahmenprofile an.

**Linear Flow. Explicit Intent. Minimal Noise. Small Units. Clear Ownership. Kohäsion über Größe.**

## How to apply this guide

- Gemeinsame Kernregeln gelten überall dort, wo die Sprache sie natürlich unterstützt.
- Sprachen-native Syntax, kanonischen Sprachformatierern (`PL-FMT-002`) und expliziten Profilausnahmen haben Vorrang. Zum Beispiel ermöglicht Crystal einfache Nachfix-Bewacher, Rust erlaubt `let ... else` und folgt `rustfmt`, und Emvus ermöglicht optionale Semikolons.
- Layered Profile erben ihre Basisprofile explizit (z.B. TypeScript erweitert JavaScript; React und Vue erweitern TypeScript und JavaScript; Flutter erweitert Dart).
- Funktion und Klassengrößenbereiche sind Review-Heuristiken (`heuristic` Schwere). Halten Sie die Logik zusammen; Linienzählung allein ist keine Verletzung.
- Preserve stabile Regel-IDs in Reviews, Diagnosen und `pureline-ignore <RULE-ID>: <reason>`-Suppressionen. Siehe [Werkzeugierung und Schwere](tooling.md).

## Gemeinsame Regeln

|Leitfaden|Regel-IDs|Inhalt|
|---|---|---|
|[Kore-Prinzipien](core/principles.md)| `PL-CORE-001`–`PL-CORE-025` |übergreifende Grundsätze und Invarianten|
|[Kontrollstrom](core/control-flow.md)| `PL-CF-001`–`PL-CF-003` |Schutzklauseln, Vermeidung unnötiger `else`, explizite Blöcke|
| [Naming](core/naming.md) | `PL-NAME-001` |Sinnvolle Namen und lokale Kongresse|
|[Funktionen](core/functions.md)| `PL-FN-001` |Eine Verantwortung und Größe heuristics|
|[Klassen und Module](core/structure.md)| `PL-STRUCT-001`–`PL-STRUCT-003` |Verantwortung Grenzen, Ordnerdichte, Kohäsion über Größe|
| [Formatting](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` |Kompakte Anrufe, semantische Gruppierung, kanonischen Formsache Vorrang|
|[Deine Meinung](core/comments.md)| `PL-DOC-001` |Erklären Sie, warum ungewöhnliches Verhalten notwendig ist|
|[Architektur](core/architecture.md)| `PL-ARCH-001`–`PL-ARCH-003` |Berechtigte Abstraktionen, Abhängigkeitsrichtung, explizite Abhängigkeiten|
|[Zustand und Nebenwirkungen](core/state-and-side-effects.md)| `PL-STATE-001`–`PL-STATE-002` |Sichtbare Nebenwirkungen und Unveränderlichkeit per Standard|
|[Errorbehandlung](core/error-handling.md)| `PL-ERR-001`–`PL-ERR-003` |Fehler frühzeitig mit Kontext, erwartete Fehler vs. Fehler, nie Fehler wegwerfen|
|[Lebenszyklus und Übereinstimmung](core/lifecycle-and-concurrency.md)| `PL-LIFE-001`–`PL-LIFE-003` |Ressourcensymmetrie, strukturierte Übereinstimmung, nicht blockierende Executoren|
|[Testen](core/testing.md)| `PL-TEST-001`–`PL-TEST-002` |Verhaltensorientierte Tests, klare Prüfnamen und Vorrichtungen|
|[Sicherheitsgrenzen](core/security-boundaries.md)| `PL-SEC-001`–`PL-SEC-002` |Boundary Input Validierung, Geheimnisse aus Code und Protokollen zu halten|
|[Aufführung](core/performance.md).| `PL-PERF-001` |Deliberat, gemessene Optimierung von Heißwegen|

## Sprachenspezifische Regeln

### Programmiersprachen

|Profil|Regel-IDs|Erweitert|Besondere Leitlinien|
|---|---|---|---|
|[Java](languages/java.md).| `PL-JAVA-001`–`PL-JAVA-011` |Kern|Aufzeichnungen, `I`-voreingestellte Schnittstellen, null Handhabung, Übereinstimmung, Lebenszyklussymmetrie, Werkzeug|
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` |Kern|Klammern, Semikolone, `const`, async/await, Rückrufe, Werkzeug|
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` |Kern, JavaScript|Explizite oder abgeleitete Typen, `unknown`, Schnittstellen und Verbindungen, Werkzeugbau|
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` |Kern|Fehlerschutz, idiomatische Namensgebung, kleine Verbraucherschnittstellen, `defer`, Goroutinen, Dichte, Werkzeug|
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` |Kern|Postfix-Schutz, `snake_case`, Rückschlüsse, Nullhandhabung, Makros, Werkzeug|
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` |Kern|Eigentum, Ergebnis/Option, Musterabgleich, `rustfmt`, RAII, async und FFI, Fehlertypen, zentrale Fugen, Absagesicherheit, Testplatzierung|
|[Python](languages/python.md)| `PL-PY-001`–`PL-PY-012` |Kern|PEP 8 Namensgebung, Schutzklauseln, Typ-Hinweise, spezifische Ausnahmen, Datenklassen, `ruff` und Typ-Checker|
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` |Kern|Explizites Heap-Eigentum, Fehlercodes, Schutzklauseln, `clang-format` und `clang-tidy`|
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` |Kern|RAII, eindeutiges Eigentum, `const` standardmäßig, `std::expected`, Kopfteil|
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` |Kern| `final` and `const`, sound null safety, named parameters, sealed types |

### Web und UI Markup

|Profil|Regel-IDs|Erweitert|Besondere Leitlinien|
|---|---|---|---|
|(HTML) (languages/html.md)| `PL-HTML-001`–`PL-HTML-009` |Kern|Semantische Elemente, eine Überschrift Struktur, Etiketten, Alttext, Dokumentenkopf, Validierung|
|[CSS](languages/css.md)...| `PL-CSS-001`–`PL-CSS-012` |Kern|Token, Kaskadenschichten, geringe Spezifität, kein `!important`, logische Eigenschaften, reduzierte Bewegung|

### Rahmen

|Profil|Regel-IDs|Erweitert|Besondere Leitlinien|
|---|---|---|---|
|[Reagieren](languages/react.md)...| `PL-REACT-001`–`PL-REACT-015` |Kern, JavaScript, TypeScript|Reagieren Sie 19 mit strengem TypeScript: Wärter, Haken, Effekte, Requisiten, Kontext, Tasten, reines Rendern, Routing, Werkzeug|
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` |Kern, JavaScript, TypeScript| `<script setup lang="ts">`, typed props, computed, composables, Pinia |
|(Astro) (languages/astro.md)| `PL-AS-001`–`PL-AS-009` |Kern, HTML, CSS, TypeScript|Typierte Frontmaterie, statische Standardeinstellung, explizite Inseln, scoped Stile, Inhaltssammlungen|
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` |Kern, Dart|Kleine Baumethoden, `const` Widgets, ein Zustand Ansatz, `mounted` Kontrollen|

### Sprachen inkubieren

|Profil|Regel-IDs|Status|Besondere Leitlinien|
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` |Inkubieren| `.ems`, `namespace`/`use`, semicolons, data classes, AST macros, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` |Vorgesehene Konstruktion|`.ev`, `method<Type>`, `where`, Ergebnis, `scoped`, Aufgabenlebenszyklen|
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` |Inkubieren| `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, packages and imports, `.nvh` components, `.nvmd` Markdown content |

Siehe auch die [Sprachenprofilübersicht](languages/README.md), [Werkzeugierung und Schwere](tooling.md) und [CHANGELOG.md](../../CHANGELOG.md).

## Spezifikation und Wartung

Diese Themendateien in `docs/code-style/` sind die **single Source of Truth** für den Pureline-Code-Standard. Die versionierte monolistische Referenz [Pureline Specification 2.0](../../PURELINE_SPECIFICATION_2.0.md) wird direkt aus diesen Dateien generiert, so dass beide Ansichten streng synchron bleiben.

Wenn Sie die Anleitung ändern, bearbeiten Sie das Thema oder die Profildatei in `docs/code-style/` und führen Sie dann aus:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Nicht umnummerieren bestehende Regel-IDs oder machen Überprüfung Heuristiken in harte Verstöße.
