# Pureline Code Style

Standard kodowania Pureline 1.8, uporządkowany według tematów i języków. Zacznij od [przeglądu](overview.md), przeczytaj wspólne reguły podstawowe, a następnie zastosuj odpowiednie profile języków i frameworków.

**Liniowy przepływ. Jawny zamiar. Minimalny szum. Małe jednostki. Jasna własność. Spójność ponad rozmiar.**

## Jak stosować ten przewodnik {#how-to-apply-this-guide}

- Wspólne reguły podstawowe obowiązują wszędzie tam, gdzie język pozwala je zastosować w naturalny sposób.
- Składnia właściwa danemu językowi, kanoniczne formattery języków (`PL-FMT-002`) i jawne wyjątki profilu mają pierwszeństwo. Na przykład Crystal dopuszcza proste guardy w postaci przyrostkowej, Rust dopuszcza `let ... else` i stosuje `rustfmt`, a Emvus dopuszcza opcjonalne średniki.
- Profile warstwowe dziedziczą swoje profile bazowe w sposób jawny (na przykład TypeScript rozszerza JavaScript; React, Angular i Vue rozszerzają TypeScript oraz JavaScript; Flutter rozszerza Dart).
- Zakresy rozmiaru funkcji i klas są heurystykami do przeglądu kodu (poziom `heuristic`). Spójną logikę trzymaj razem; sama liczba linii nie jest naruszeniem.
- W przeglądach, diagnostyce i wyciszeniach `pureline-ignore <RULE-ID>: <reason>` zachowuj stabilne identyfikatory reguł. Zobacz [narzędzia i poziomy istotności](tooling.md).

## Reguły wspólne {#shared-rules}

| Przewodnik | ID reguł | Zawartość |
|---|---|---|
| [Zasady podstawowe](core/principles.md) | `PL-CORE-001`–`PL-CORE-025` | Międzyjęzykowe zasady i niezmienniki |
| [Przepływ sterowania](core/control-flow.md) | `PL-CF-001`–`PL-CF-003` | Guard clauses, unikanie zbędnego `else`, jawne bloki |
| [Nazewnictwo](core/naming.md) | `PL-NAME-001` | Znaczące nazwy i konwencje lokalne |
| [Funkcje](core/functions.md) | `PL-FN-001` | Jedna odpowiedzialność i heurystyki rozmiaru |
| [Klasy i moduły](core/structure.md) | `PL-STRUCT-001`–`PL-STRUCT-003` | Granice odpowiedzialności, gęstość folderów, Spójność ponad rozmiar |
| [Formatowanie](core/formatting.md) | `PL-FMT-001`–`PL-FMT-002` | Zwarte wywołania, grupowanie semantyczne, pierwszeństwo kanonicznego formattera |
| [Komentarze](core/comments.md) | `PL-DOC-001` | Wyjaśniaj, dlaczego nietypowe zachowanie jest konieczne |
| [Architektura](core/architecture.md) | `PL-ARCH-001`–`PL-ARCH-003` | Uzasadnione abstrakcje, kierunek zależności, jawne zależności |
| [Stan i efekty uboczne](core/state-and-side-effects.md) | `PL-STATE-001`–`PL-STATE-002` | Widoczne efekty uboczne i niemutowalność jako domyślny wybór |
| [Obsługa błędów](core/error-handling.md) | `PL-ERR-001`–`PL-ERR-003` | Wczesne zgłaszanie błędów z kontekstem, oczekiwane awarie a usterki, brak ignorowania błędów |
| [Cykl życia i współbieżność](core/lifecycle-and-concurrency.md) | `PL-LIFE-001`–`PL-LIFE-003` | Symetria zasobów, współbieżność strukturalna, nieblokujące wątki wykonawcze |
| [Testowanie](core/testing.md) | `PL-TEST-001`–`PL-TEST-002` | Testy skupione na zachowaniu, czytelne nazwy testów i fikstury |
| [Granice bezpieczeństwa](core/security-boundaries.md) | `PL-SEC-001`–`PL-SEC-002` | Walidacja danych na granicach systemu, brak sekretów w kodzie i logach |
| [Wydajność](core/performance.md) | `PL-PERF-001` | Świadoma, poparta pomiarami optymalizacja gorących ścieżek |

## Reguły specyficzne dla języków {#language-specific-rules}

### Języki programowania {#programming-languages}

| Profil | ID reguł | Rozszerza | Szczególne wytyczne |
|---|---|---|---|
| [Java](languages/java.md) | `PL-JAVA-001`–`PL-JAVA-011` | Podstawowy | Rekordy, interfejsy z prefiksem `I`, obsługa null, współbieżność, symetria cyklu życia, narzędzia |
| [JavaScript](languages/javascript.md) | `PL-JS-001`–`PL-JS-008` | Podstawowy | Nawiasy klamrowe, średniki, `const`, async/await, callbacki, narzędzia |
| [TypeScript](languages/typescript.md) | `PL-TS-001`–`PL-TS-008` | Podstawowy, JavaScript | Typy jawne lub wnioskowane, `unknown`, interfejsy i unie, narzędzia |
| [Go](languages/go.md) | `PL-GO-001`–`PL-GO-011` | Podstawowy | Guardy błędów, idiomatyczne nazewnictwo, małe interfejsy po stronie konsumenta, `defer`, gorutyny, gęstość, narzędzia |
| [Crystal](languages/crystal.md) | `PL-CR-001`–`PL-CR-009` | Podstawowy | Guardy przyrostkowe, `snake_case`, wnioskowanie typów, obsługa nil, makra, narzędzia |
| [Rust](languages/rust.md) | `PL-RS-001`–`PL-RS-024` | Podstawowy | Własność, Result/Option, dopasowanie wzorców, `rustfmt`, RAII, async i FFI, typy błędów, centralne lintery, bezpieczeństwo anulowania, umiejscowienie testów |
| [Python](languages/python.md) | `PL-PY-001`–`PL-PY-012` | Podstawowy | Nazewnictwo wg PEP 8, guard clauses, podpowiedzi typów, konkretne wyjątki, dataclasses, `ruff` i kontrolery typów |
| [C#](languages/csharp.md) | `PL-CS-001`–`PL-CS-009` | Podstawowy | Nazewnictwo .NET, nullable reference types, rekordy, `using`, async z Task, LINQ, `dotnet format` |
| [C](languages/c.md) | `PL-C-001`–`PL-C-009` | Podstawowy | Jawna własność sterty, kody błędów, guard clauses, `clang-format` i `clang-tidy` |
| [C++](languages/cpp.md) | `PL-CPP-001`–`PL-CPP-008` | Podstawowy | RAII, wyłączna własność, domyślnie `const`, `std::expected`, podział nagłówków |
| [Kotlin](languages/kotlin.md) | `PL-KT-001`–`PL-KT-011` | Podstawowy | `val` zamiast `var`, klasy danych, typy sealed, null safety, `ktlint` i `detekt` |
| [Swift](languages/swift.md) | `PL-SW-001`–`PL-SW-011` | Podstawowy | `let` zamiast `var`, `guard let`, typy wartościowe, kontrola dostępu, `swift-format` i SwiftLint |
| [Dart](languages/dart.md) | `PL-DART-001`–`PL-DART-012` | Podstawowy | `final` i `const`, solidna null safety, parametry nazwane, typy sealed |
| [Lua](languages/lua.md) | `PL-LUA-001`–`PL-LUA-012` | Podstawowy | Domyślnie local, tablice modułów, jawne sprawdzanie nil, `luacheck` i StyLua |
| [GDScript](languages/gdscript.md) | `PL-GD-001`–`PL-GD-010` | Podstawowy | Typowanie statyczne, `@export`, `@onready`, sygnały, `gdformat` i `gdlint` |
| [V](languages/v.md) | `PL-V-001`–`PL-V-010` | Podstawowy | Domyślnie niezmienne, typy wyniku, `or {}`, typy opcji, `v fmt` |

### Znaczniki WWW i UI {#web-and-ui-markup}

| Profil | ID reguł | Rozszerza | Szczególne wytyczne |
|---|---|---|---|
| [HTML](languages/html.md) | `PL-HTML-001`–`PL-HTML-009` | Podstawowy | Elementy semantyczne, jedna struktura nagłówków, etykiety, tekst alternatywny, nagłówek dokumentu, walidacja |
| [CSS](languages/css.md) | `PL-CSS-001`–`PL-CSS-012` | Podstawowy | Tokeny, warstwy kaskady, niska specyficzność, brak `!important`, właściwości logiczne, ograniczony ruch |
| [QML](languages/qml.md) | `PL-QML-001`–`PL-QML-011` | Podstawowy | Komponenty Qt 6, `required property`, powiązania, tokeny Theme, layouty, `qmllint` |

### Frameworki {#frameworks}

| Profil | ID reguł | Rozszerza | Szczególne wytyczne |
|---|---|---|---|
| [React](languages/react.md) | `PL-REACT-001`–`PL-REACT-015` | Podstawowy, JavaScript, TypeScript | React 19 ze ścisłym TypeScriptem: guardy, hooki, efekty, propsy, kontekst, klucze, czyste renderowanie, routing, narzędzia |
| [Angular](languages/angular.md) | `PL-NG-001`–`PL-NG-009` | Podstawowy, JavaScript, TypeScript | Komponenty standalone, sygnały, OnPush, typowane formularze, `ng lint` |
| [Vue](languages/vue.md) | `PL-VUE-001`–`PL-VUE-010` | Podstawowy, JavaScript, TypeScript | `<script setup lang="ts">`, typowane propsy, computed, composables, Pinia |
| [Astro](languages/astro.md) | `PL-AS-001`–`PL-AS-009` | Podstawowy, HTML, CSS, TypeScript | Typowany frontmatter, domyślnie statycznie, jawne wyspy, style o zasięgu lokalnym, kolekcje treści |
| [Flutter](languages/flutter.md) | `PL-FLUT-001`–`PL-FLUT-010` | Podstawowy, Dart | Małe metody build, widżety `const`, jedno podejście do stanu, sprawdzanie `mounted` |

### Języki w inkubacji {#incubating-languages}

| Profil | ID reguł | Status | Szczególne wytyczne |
|---|---|---|---|
| [Emerald](languages/emerald.md) | `PL-EMS-001`–`PL-EMS-012` | W inkubacji | `.ems`, `namespace`/`use`, średniki, klasy danych, makra AST, Flow |
| [Emvus](languages/emvus.md) | `PL-EV-001`–`PL-EV-018` | Zamierzony projekt | `.ev`, `method<Type>`, `where`, Result, `scoped`, cykle życia zadań |
| [Novus](languages/novus.md) | `PL-NV-001`–`PL-NV-013` | W inkubacji | `.nv` / `.nvh`, `final`/`var`, `construct()`, `pureline:allow-else`, pakiety i importy, komponenty `.nvh`, treść Markdown `.nvmd` |

Zobacz także [przegląd profili języków](languages/README.md), [narzędzia i poziomy istotności](tooling.md) oraz [CHANGELOG.md](../../CHANGELOG.md).

## Specyfikacja i utrzymanie {#specification-and-maintenance}

Te pliki tematyczne w `docs/code-style/` stanowią **jedyne źródło prawdy** dla standardu kodowania Pureline. Wersjonowana monolityczna referencja [Specyfikacja Pureline 1.8](../../PURELINE_SPECIFICATION_1.8.md) jest generowana bezpośrednio z tych plików, dzięki czemu oba widoki pozostają ściśle zsynchronizowane.

Podczas aktualizacji wytycznych edytuj odpowiedni plik tematyczny lub profil w `docs/code-style/`, a następnie uruchom:

```bash
python3 scripts/pureline_spec.py build
python3 scripts/pureline_spec.py check
```

Nie zmieniaj numeracji istniejących identyfikatorów reguł ani nie zamieniaj heurystyk przeglądu w twarde naruszenia.
