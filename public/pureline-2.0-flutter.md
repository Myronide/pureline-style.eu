# Pureline 2.0 — Flutter Code Style

> Self-contained Pureline 2.0 guide for **Flutter** (Core + Dart + Flutter + Tooling).
> Source: https://github.com/Myronide/pureline-style

---

## Pureline Code Style 2.0

## Definition

**Pureline** is an opinionated coding style focused on linear control flow, explicit intent, compact formatting, small units, clear ownership, and minimal syntactic or architectural noise.

Pureline does not aim to minimize characters. It aims to minimize **unnecessary code**.

The preferred reading direction is:

```text
Input
↓
Validation
↓
Transformation
↓
Execution
↓
Result
```

Not:

```text
if
 └─ if
     └─ else
         └─ if
             └─ callback
                 └─ branch
```

The central Pureline principles are:

> **Linear Flow. Explicit Intent. Minimal Noise. Small Units. Clear Ownership. Cohesion over Size.**

**Version 2.0:** Focuses the standard on 19 actively maintained language and framework profiles by removing the Angular (`PL-NG-*`), C# (`PL-CS-*`), GDScript (`PL-GD-*`), Kotlin (`PL-KT-*`), Lua (`PL-LUA-*`), QML (`PL-QML-*`), Swift (`PL-SW-*`), and V (`PL-V-*`) profiles and their references across core and tooling guides. All remaining rule IDs and the Cohesion over Size principle are preserved. See [CHANGELOG.md](../../CHANGELOG.md) for prior releases.

---

## Pureline Summary

Pureline code should feel:

- linear
- explicit
- compact
- modern
- low-noise
- modular
- cohesive regardless of line count
- predictable
- easy to scan
- easy to refactor
- hard to misunderstand

The core rule remains:

> **Code without noise.**

A second principle governs every language profile:

> **Pureline standardizes principles, not syntax.**

A language should remain idiomatic. Pureline removes unnecessary noise without stripping away the features that make each supported language effective in the first place.

---

## Core Principles

## Pureline Core

These rules apply to all supported languages where the language allows them naturally.

| ID | Rule |
|---|---|
| PL-CORE-001 | Control flow should be as linear as possible |
| PL-CORE-002 | Avoid `else` |
| PL-CORE-003 | Prefer guard clauses |
| PL-CORE-004 | Use the clearest control-flow form for the language; brace-based languages use explicit blocks |
| PL-CORE-005 | Idiomatic language-native shorthand is allowed when it remains immediately readable |
| PL-CORE-006 | Functions should be small and focused |
| PL-CORE-007 | Names must carry meaning |
| PL-CORE-008 | Avoid unnecessary abstractions |
| PL-CORE-009 | Avoid God Classes and God Modules |
| PL-CORE-010 | Prefer immutable state |
| PL-CORE-011 | Prefer modern language features where they improve clarity |
| PL-CORE-012 | Avoid unnecessary vertical formatting |
| PL-CORE-013 | Comments must not compensate for unclear code |
| PL-CORE-014 | Handle invalid and error states early |
| PL-CORE-015 | Keep important side effects visible |
| PL-CORE-016 | Resources must have a clear lifecycle |
| PL-CORE-017 | Prefer framework-native APIs |
| PL-CORE-018 | Avoid magic values |
| PL-CORE-019 | Make dependencies explicit |
| PL-CORE-020 | Optimize hot paths deliberately, not accidentally |
| PL-CORE-021 | Keep packages and source folders small enough to scan at a glance |
| PL-CORE-022 | Cohesion over Size: prefer one coherent responsibility over arbitrary class line limits |
| PL-CORE-023 | Canonical language formatters take precedence over manual line wrapping |
| PL-CORE-024 | Test observable behaviour across normal, invalid, and failure paths |
| PL-CORE-025 | Validate untrusted input at system boundaries and keep secrets out of code and logs |

---

## Naming

## Naming

### PL-NAME-001 — Names Must Be Meaningful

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

Also avoid names that are unnecessarily long:

```text
currentIncomingPlayerConnectionRequestObject
```

The rule is:

> **As short as possible, as explicit as necessary.**

Exceptions are allowed for established local conventions such as loop counters:

```java
for (int i = 0; i < size; i++) {
}
```

---

## Control Flow

## Control Flow

Control flow is one of the most important parts of Pureline.

Pureline standardizes **clarity and structure, not identical syntax across languages**. Java, JavaScript, TypeScript, Go, Emerald, and Emvus use explicit blocks for control flow. Languages with established readable shorthand, such as Crystal postfix guards, may use that shorthand when the condition and action remain simple.

### PL-CF-001 — Prefer Guard Clauses

Preferred:

```java
if (request == null) {
    return Result.empty();
}

if (!request.valid()) {
    return Result.invalid();
}

var session = sessions.create(request.user());
return executor.execute(session, request);
```

Avoid:

```java
if (request != null) {
    if (request.valid()) {
        var session = sessions.create(request.user());
        return executor.execute(session, request);
    } else {
        return Result.invalid();
    }
}

return Result.empty();
```

The happy path should remain as close to the base indentation level as possible.

### PL-CF-002 — Avoid `else`

Avoid:

```java
if (valid) {
    execute();
} else {
    reject();
}
```

Prefer:

```java
if (!valid) {
    reject();
    return;
}

execute();
```

A ternary expression may be used for simple value selection:

```java
var state = valid ? State.READY : State.INVALID;
```

Complex nested ternaries are not Pureline.

### PL-CF-003 — Explicit Blocks in Brace-Based Languages

In Java, JavaScript, TypeScript, Go, and other brace-based languages, control-flow bodies use explicit blocks.

Not Pureline:

```java
if (!valid) return;
```

Also not Pureline:

```java
if (!valid)
    return;
```

Pureline:

```java
if (!valid) {
    return;
}
```

The same principle applies to `for`, `while`, and comparable control-flow constructs.

This rule does **not** ban idiomatic shorthand in languages where that shorthand is a normal, readable part of the language. Crystal postfix guards such as `return unless valid` are Pureline-compliant when kept simple.

---

## Functions

## Functions

### PL-FN-001 — One Clear Responsibility

Preferred names:

```text
validateRequest()
createSession()
sendPacket()
loadUser()
closeConnection()
```

Avoid vague names:

```text
handleEverything()
process()
doStuff()
executeAll()
```

A function should normally represent one clearly identifiable action.

#### Size guidance

```text
~5–30 lines  → normal
~30–50 lines → review
50+ lines    → usually split
```

These are heuristics, not absolute limits.

---

## Error Handling

## Error Handling

Errors are part of normal control flow, not an afterthought. Pureline makes failure paths explicit, preserves diagnostic context, and distinguishes recoverable domain failures from programming bugs.

### PL-ERR-001 — Fail Early and Preserve Context

Validate preconditions at the start of an operation and return or raise as soon as an invalid state is detected. When propagating an error across a boundary, add operation context while preserving the original cause rather than flattening it to a plain string.

```go
data, err := os.ReadFile(path)
if err != nil {
    return Config{}, fmt.Errorf("read config %s: %w", path, err)
}
```

```python
try:
    payload = json.loads(raw)
except json.JSONDecodeError as error:
    raise ConfigError(f"invalid JSON in {path}") from error
```

### PL-ERR-002 — Distinguish Expected Failures from Bugs

Model expected, recoverable failures with the language's explicit error mechanism: `Result<T, E>` in Rust, `(T, error)` in Go, `std::expected` in C++, typed exceptions in Java/Python, or discriminated unions in TypeScript.

Reserve panics, fatal aborts, and unchecked exceptions for broken invariants or unrecoverable startup errors—never for routine invalid user input or missing remote records.

```rust
pub enum LoadError {
    NotFound(PathBuf),
    ParseFailed(toml::de::Error),
}
```

### PL-ERR-003 — Never Discard Errors Silently

Do not swallow failures with empty `catch` blocks, bare `except: pass`, or ignored return codes and `Result` values. Every error path must do one of four things explicitly:

- propagate the failure to the caller
- recover with a well-defined fallback
- log and surface the failure at an application boundary
- ignore it deliberately with a short comment explaining why failure is safe to ignore

---

## Formatting

## Formatting

### PL-FMT-001 — Prefer Compact Horizontal Calls

Preferred:

```java
var box = Block.box(min, min, max, max, max, 16);
```

Avoid unnecessary vertical expansion:

```java
var box = Block.box(
    min,
    min,
    max,
    max,
    max,
    16
);
```

Vertical formatting is allowed when it reveals meaningful semantic structure.

Example:

```java
var server = Server.builder()
    .host(config.host())
    .port(config.port())
    .executor(executor)
    .build();
```

Pureline distinguishes between unnecessary vertical expansion and meaningful semantic grouping.

### PL-FMT-002 — Canonical Formatters Take Precedence

When a language has an official or project-standard formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`, `crystal tool format`), that formatter is the formatting authority.

Pureline never demands manual line packing or alignment that the project's formatter would undo. Prefer clear expression structure over formatting directives that fight the formatter.

---

## Comments

## Comments

### PL-DOC-001 — Comments Explain Why, Not What

Avoid:

```java
// Check if the player exists
if (player == null) {
    return;
}
```

Useful comments explain things such as protocol constraints, workarounds, external bugs, non-obvious mathematical behavior, or unusual performance constraints.

Code should explain **what** happens. Comments should explain **why** something unusual is necessary.

---

## Classes, Modules, and Folder Density

## Classes and Modules

### PL-STRUCT-001 — One Clear Responsibility

Avoid structures like:

```text
ServerManager
 ├─ database
 ├─ players
 ├─ packets
 ├─ commands
 ├─ configuration
 ├─ HTTP
 └─ logging
```

Prefer:

```text
server/
    ServerRuntime

network/
    Connection
    PacketRegistry
    PacketDispatcher

session/
    Session
    SessionService

storage/
    UserStorage
    SessionStorage
```

A class has one clear responsibility when its members and internal state contribute to one cohesive concern. **Line count alone does not determine whether a class is well designed.** See `PL-STRUCT-003` for size guidance.

---

## Package and Folder Density

### PL-STRUCT-002 — Keep Namespaces Small Enough to Scan

Pureline treats file and type density as part of code readability.

A package or source folder should be small enough that a developer can understand its contents at a glance without searching through a long flat list of unrelated files.

When the limit is exceeded, split the package or folder by responsibility instead of allowing it to become a dumping ground.

#### Default limits

| Language / Profile | Pureline default |
|---|---|
| Java | Maximum 8 production top-level types/source files per package |
| Emerald | Maximum 8 production `.ems` source files per source/namespace folder |
| Emvus | Maximum 8 production `.ev` source files per package/source folder |
| Go | Maximum 12 non-test, non-generated `.go` files per package directory |
| JavaScript | Maximum 10 production source modules per feature/source folder |
| TypeScript | Maximum 10 production source modules per feature/source folder |
| React | Maximum 10 hand-maintained source files per feature/component folder |
| Vue | Maximum 10 hand-maintained source files per feature folder |
| Astro | Maximum 10 component files per `src/components/` folder |
| CSS | Maximum 10 stylesheets per stylesheet folder |
| Crystal | Maximum 10 production `.cr` files per source/namespace folder |
| Rust | Maximum 10 hand-maintained production `.rs` files per feature/source folder |
| Novus | Maximum 10 `.nv` / `.nvh` files per package folder |
| Python | Maximum 10 hand-maintained modules per package |
| C | Maximum 10 hand-maintained `.c` and `.h` files per feature folder |
| C++ | Maximum 10 hand-maintained `.hpp` and `.cpp` files per source folder |
| Dart | Maximum 10 hand-maintained source files per folder under `lib/` |
| Flutter | Maximum 10 hand-maintained source files per feature folder |

HTML pages follow the site's route or template layout rather than a per-folder module count.

These files do not count toward the limit:

- tests and specs
- generated source files
- metadata-only files
- `package-info.java`
- `module-info.java`
- JavaScript/TypeScript barrel files such as `index.ts` or `index.js`
- generated bindings or protocol output
- migration snapshots and comparable machine-generated artifacts

The purpose of this rule is not to force arbitrary folder nesting. A split should introduce a real responsibility boundary.

Bad:

```text
network/
    Connection.java
    ConnectionFactory.java
    ConnectionState.java
    Packet.java
    PacketCodec.java
    PacketDecoder.java
    PacketEncoder.java
    PacketRegistry.java
    PacketDispatcher.java
    PacketHandler.java
    PacketQueue.java
    PacketMetrics.java
    SocketConfig.java
    SocketRuntime.java
```

Preferred:

```text
network/
    Connection.java
    ConnectionFactory.java
    ConnectionState.java

network/packet/
    Packet.java
    PacketCodec.java
    PacketDecoder.java
    PacketEncoder.java
    PacketRegistry.java
    PacketDispatcher.java

network/runtime/
    PacketQueue.java
    PacketMetrics.java
    SocketConfig.java
    SocketRuntime.java
```

A project may override these thresholds through a future Pureline configuration file, but the default rule should remain intentionally strict.

---

## Cohesion over Size

### PL-STRUCT-003 — Cohesion over Size

> **Cohesion over Size.**

The preferred maximum class size is **guidance, never a hard limit**. Keep strongly related logic together when splitting it would make the code harder to read, maintain, test, or reason about. A larger cohesive class is preferable to multiple artificial classes connected by unnecessary delegation.

#### Class size guidance

| Class size | Pureline recommendation |
|---|---|
| Up to 200 lines | Preferred normal case |
| 201–400 lines | Unproblematic when the class has a clear responsibility |
| 401–600 lines | Deliberate architectural decision; keep its cohesion understandable |
| More than 600 lines | Review recommended, **not prohibited** |

The ranges are **heuristics, not hard limits**. Crossing a threshold must not, by itself, produce a style violation or require a split.

#### When larger classes are justified

- **Parsers and lexers:** A cohesive state machine may become more complicated when its states and transitions are scattered across artificial abstractions.
- **Algorithms:** Tightly coupled processing phases can be easier to understand and optimize when kept together.
- **Central data structures:** Methods sharing the same invariants and internal state can belong in one class.
- **Complex but cohesive logic:** Splitting is counterproductive when it adds indirection, unnecessary delegation, or more coordination than clarity.

#### When to split anyway

Split by **real responsibility boundaries**, not by line count. Indicators include distinct subsystems evolving independently, unrelated reasons to change, weak coupling among groups of methods, or separate lifecycles that are obscured by one class.

**Tooling rule:** Pureline Checker and IDE inspections may show an informational size notice with a cohesion-review suggestion, particularly above 600 lines. They must not treat the number of lines as sufficient evidence of a violation, automatically extract classes, or require suppressions merely to keep a cohesive class intact.

This principle applies to **all Pureline language profiles**. Language-specific syntax and idioms continue to take precedence.

---

## Side Effects and Immutability

## Side Effects

### PL-STATE-001 — Keep Important Side Effects Visible

Important side effects should remain visible.

Preferred:

```java
var user = users.load(id);
var session = sessions.create(user);

sessions.save(session);
events.publish(new SessionCreated(session.id()));
```

Potentially misleading:

```java
sessions.createAndPersistAndNotify(user);
```

if persistence and event publication are important externally observable actions.

Pureline does not require exposing every internal operation. It requires avoiding surprising hidden behavior.

---

## Immutability

### PL-STATE-002 — Prefer Immutable Values by Default

Prefer immutable values by default.

Mutation should be intentional, local, and easy to identify.

Preferred examples include Java records, TypeScript `readonly` data, `const` in JavaScript, `let` (without `mut`) in Rust, `@dataclass(frozen=True)` in Python, and short-lived mutable local state.

```ts
interface SessionSummary {
    readonly id: string;
    readonly active: boolean;
}
```

Avoid shared mutable state where practical.

---

## Lifecycle and Concurrency

## Lifecycle and Concurrency

Resources and background work must have visible owners. Pureline prefers scoped lifecycles and structured concurrency so cleanup and shutdown remain predictable.

### PL-LIFE-001 — Resource Lifecycle Symmetry

Every resource that is opened, acquired, allocated, registered, or subscribed must have an equally visible close, release, free, unregister, or unsubscribe path.

Prefer language-native lexical scoping over manual cleanup whenever available: RAII/`Drop` in Rust and C++, `with` in Python, `try-with-resources` in Java, `defer` in Go, and `scoped` in Emvus.

```python
with open(path, encoding="utf-8") as handle:
    return handle.read()
```

### PL-LIFE-002 — Structured Concurrency and Task Ownership

Every background task, thread, goroutine, or fiber doing work the application depends on must have a clear owner responsible for:

- cancellation or timeout
- error propagation
- orderly shutdown

Avoid hidden fire-and-forget tasks. Prefer structured scopes (such as `asyncio.TaskGroup`, `errgroup`, `JoinSet`, or `StructuredTaskScope`) so child tasks cannot silently outlive their parent.

```python
async with asyncio.TaskGroup() as group:
    user_task = group.create_task(load_user(user_id))
    roles_task = group.create_task(load_roles(user_id))
```

### PL-LIFE-003 — Do Not Block Event Loops or Executors

Never run blocking network I/O, filesystem I/O, or long-running synchronous CPU work on a UI thread, game tick thread, or async executor thread. Move blocking work to a dedicated worker pool, blocking executor, or virtual thread so the scheduler stays responsive.

---

## Abstractions, Architecture, and Dependencies

## Abstraction Rules

### PL-ARCH-001 — Abstraction Requires a Reason

Avoid abstractions such as:

```text
AbstractBaseFactoryManagerProvider
```

merely to reduce duplication.

Good reasons for abstraction include:

```text
multiple real implementations
clear API boundaries
platform-specific implementations
test seams
dependency inversion
shared domain contracts
```

---

## Architecture

### PL-ARCH-002 — Clear Dependency Direction

Pureline prefers clear dependency direction.

Example:

```text
domain
↓
service
↓
infrastructure
```

or feature-oriented modules:

```text
session/
network/
storage/
command/
runtime/
api/
```

Avoid cycles such as:

```text
network → session → storage → network
```

---

## Dependencies

### PL-ARCH-003 — Explicit Dependencies

Dependencies should be visible in constructors, function parameters, or explicit module wiring.

Avoid hidden global access patterns and unnecessary service locators.

Dependency injection is encouraged where it improves architecture, but Pureline does not require a heavy DI framework.

---

## Performance

## Performance

### PL-PERF-001 — Optimize Hot Paths Deliberately

Pureline prioritizes readability by default, but performance-sensitive paths should be written deliberately.

Measure or profile before trading clarity for low-level complexity. In hot paths:

- avoid unnecessary allocations
- avoid repeated reflection
- cache expensive resolution
- use appropriate collections
- avoid hidden blocking
- reduce unnecessary copying
- keep ownership clear

Performance optimizations must remain understandable.

---

## Security Boundaries

## Security Boundaries

Pureline treats security hygiene as part of explicit intent: untrusted input is narrowed at the edge, and sensitive data never leaks casually into source control, logs, or error output.

### PL-SEC-001 — Validate Untrusted Input at Boundaries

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

---

## Testing

## Testing

Tests are executable specifications. Pureline tests stay readable, deterministic, and focused on observable behaviour so refactoring internal structure does not break unrelated assertions.

### PL-TEST-001 — Test Behaviour, Not Implementation

Verify the observable contract of a unit or boundary rather than private call sequences or internal data layouts.

Cover:

- the normal success path
- invalid input and boundary conditions
- error, cancellation, and lifecycle failure paths

Avoid brittle mocks that merely mirror the implementation line by line; prefer real collaborators or narrow fakes at true system boundaries (network, filesystem, clock).

### PL-TEST-002 — Keep Test Names and Fixtures Clear

Name each test after the behaviour it verifies so failures explain themselves without reading the test body.

```ts
test("rejects expired session tokens", () => {
    const expired = createSession({ expiresAt: yesterday });
    expect(validateSession(expired, now)).toEqual({ ok: false, reason: "expired" });
});
```

Build repeated test inputs through small, explicit helper functions (`createSession(...)`) rather than copying large setup blocks across tests or hiding state in deeply nested shared fixtures.

---

## Dart Code Style

Apply the [shared core rules](../README.md#shared-rules) together with this profile. Language-native rules and explicit profile exceptions take precedence over cross-language syntax preferences. [Cohesion over Size](../core/structure.md) applies throughout.

## Dart Profile

Dart 3 with sound null safety is the baseline. All examples assume Dart 3 syntax.

### PL-DART-001 — `final` and `const` by Default

Declare locals and fields as `final` unless they are reassigned. Use `const` for compile-time values.

```dart
final user = loadUser();
const retryLimit = 3;
```

- Avoid `var` when the value is never reassigned.
- Prefer `const` constructors for widgets, value objects, and configuration.

### PL-DART-002 — Sound Null Safety Without `!`

Make nullability explicit in types. Handle `null` with `?.` and `??` when the expression is simple.

```dart
String? nickname;
final label = nickname ?? 'anonymous';
final length = nickname?.length ?? 0;
```

- Avoid the `!` operator. Use it only with a comment that states why the value cannot be null.
- Prefer promotion through checks over `!`.

### PL-DART-003 — Named Parameters with `required` for Public API

Public constructors and functions take named parameters. Mark mandatory ones `required`.

```dart
final class Session {
  const Session({required this.id, this.timeout = const Duration(seconds: 30)});

  final String id;
  final Duration timeout;
}
```

- Named arguments make call sites explicit (PL-CORE-007).
- Use positional parameters only for obvious, single-value helpers.

Named parameters distinguish same-type arguments at the call site.

```text
− Positional parameters                │ ✓ Pureline
void resize(int width, int height) {   │ void resize({
  // …                                 │   required int width,
}                                      │   required int height,
                                       │ }) {
resize(1920, 1080);                    │   // …
                                       │ }
                                       │
                                       │ resize(width: 1920, height: 1080);
```

### PL-DART-004 — Async Code Uses `Future` and `Stream` for Their Purpose

Use `Future` for one result and `Stream` for a sequence of events. Use `async` and `await` instead of chained `.then`.

```dart
Future<User> loadUser(UserId id) async {
  final response = await api.fetch(id);
  return User.fromJson(response);
}

Stream<Packet> incoming(Socket socket) async* {
  await for (final packet in socket) {
    yield packet;
  }
}
```

- Do not wrap a single value in a `Stream`, and do not force a multi-event source into a `Future`.
- Keep side effects visible at the call site (PL-CORE-015).

### PL-DART-005 — Avoid `dynamic`

Use concrete types, generics, or `Object?` for unknown data. Narrow unknown data with pattern matching before use.

```dart
Config parseConfig(Object? input) {
  if (input is! Map<String, Object?>) {
    throw const FormatException('Config must be a map');
  }
  return Config.fromMap(input);
}
```

- Treat `dynamic` as an exception that must be justified at the boundary.

### PL-DART-006 — Guard Clauses with Early Return

Check invalid and absent states first and return. Keep the main path unindented (PL-CORE-003).

```dart
String describe(User? user) {
  if (user == null) return 'unknown';
  if (!user.isActive) return 'inactive';
  return user.name;
}
```

- See [control flow](../core/control-flow.md) for the shared rule.
- Avoid `else` after a returning branch (PL-CORE-002).

### PL-DART-007 — Sealed Classes and Switch Expressions for State

Model closed sets of states as `sealed` classes. Handle them with an exhaustive `switch` expression.

```dart
sealed class SessionState {
  const SessionState();
}

final class Ready extends SessionState {
  const Ready();
}

final class Closed extends SessionState {
  const Closed(this.reason);
  final String reason;
}

String label(SessionState state) => switch (state) {
      Ready() => 'ready',
      Closed(:final reason) => 'closed: $reason',
    };
```

- Prefer this over boolean flags or string states.
- The compiler enforces that every state is handled.

### PL-DART-008 — Naming

Use `lowerCamelCase` for members, variables, parameters, and constants. Use `UpperCamelCase` for types, classes, enums, and extensions.

```dart
class SessionStore {}

final maxRetries = 3;
const defaultTimeout = Duration(seconds: 30);
```

- Names must carry meaning (PL-CORE-007). Avoid abbreviations such as `usr` or `cfg`.
- Use `snake_case` only for file names.

### PL-DART-009 — `_` Marks Library-Private Names

Prefix names with `_` only when they must stay hidden from other libraries. Do not use `_` as a substitute for documentation.

```dart
class _RetryPolicy {
  const _RetryPolicy();
}

void _connect() {}
```

- Keep public surface small so that the library's contract stays clear.

### PL-DART-010 — Small Classes with One Responsibility

Keep classes focused on one coherent responsibility. Split a class when it mixes unrelated concerns, not when it passes an arbitrary line count (PL-CORE-009, PL-CORE-022).

```dart
final class TokenParser {
  const TokenParser();

  Token parse(String raw) => Token(raw.trim());
}
```

- Prefer composition of small classes over inheritance hierarchies.

### PL-DART-011 — Folder Density

A Dart source folder under `lib/` may contain at most **10 hand-maintained source files** by default.

Generated files, `part` files, barrel files such as `lib/feature.dart`, and tests do not count. A split should follow a real boundary:

```text
lib/session/
lib/session/state/
lib/session/transport/
lib/session/storage/
```

- See [structure](../core/structure.md) for the shared size rules (PL-CORE-021).

### PL-DART-012 — Tooling: `dart format` and `dart analyze` with `lints`

Format and analyze every package before review. Enable the `lints` package in `analysis_options.yaml`.

```yaml
include: package:lints/recommended.yaml
```

```bash
dart format --set-exit-if-changed .
dart analyze
```

- Treat analyzer warnings as failures in CI.
- Do not disable lints locally without a comment that explains the exception.

---

## Flutter Code Style

Apply the [shared core rules](../README.md#shared-rules) together with this profile. The Flutter profile targets **Dart 3 with Flutter 3.x** and sound null safety. The Dart language rules apply underneath: `final` by default, and sealed types where they model a closed set of states. A widget is a function of its configuration and state: configuration in, guards, derived values, widget tree out.

## Flutter Profile

### PL-FLUT-001 — Build Methods Are Small and Free of Side Effects

`build` computes a widget tree from its inputs and nothing else. It does not start requests, write storage, navigate, or mutate fields. When the tree grows past one screen of nesting, extract a block ([PL-FLUT-002](#pl-flut-002--extract-growing-widgets-into-const-classes)). Side effects belong in event handlers and the state layer ([state and side effects](../core/state-and-side-effects.md)).

### PL-FLUT-002 — Extract Growing Widgets into Const Classes

Extract a block into its own `StatelessWidget` when it has its own name, data, or state. Do not extract helper methods that return widgets: they cannot be `const` and hide the widget boundary from Flutter.

```dart
class SessionHeader extends StatelessWidget {
  const SessionHeader({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Text(title, style: Theme.of(context).textTheme.titleLarge),
    );
  }
}
```

### PL-FLUT-003 — Const Constructors Wherever Possible

Mark constructors `const` when all fields are final, and write `const` at every call site whose value is compile-time constant.

```dart
return const Padding(
  padding: EdgeInsets.all(16),
  child: Icon(Icons.check),
);
```

### PL-FLUT-004 — One State Management Approach per App

Choose one approach for the whole app and name it in the project README: Riverpod, or `ChangeNotifier` with `provider` for smaller apps. Use it consistently. `setState` is fine for purely local UI state, such as a toggle or an expanded flag. Business state lives in providers or notifiers, not in widgets.

```dart
final sessionsProvider = FutureProvider<List<Session>>((ref) {
  return ref.watch(sessionRepositoryProvider).fetchAll();
});
```

### PL-FLUT-005 — No Network or Storage Calls Inside Build

`build` runs on every rebuild, so a request placed there repeats unpredictably. Load data in the state layer; widgets render the result.

### PL-FLUT-006 — Guard Clauses Before the Main Tree

Handle loading, error, and empty states first and return early. The successful layout stays at the base indentation.

```dart
@override
Widget build(BuildContext context) {
  final error = state.error;
  if (state.isLoading) {
    return const LoadingView();
  }
  if (error != null) {
    return ErrorView(message: error);
  }
  return ProfileDetails(user: state.user);
}
```

Avoid nested conditionals in widget trees.

Use a collection `if` when only one child is conditional and the rest of
the list is shared.

```text
− Two child lists                            │ ✓ Pureline
return Column(                               │ return Column(
  children: showDetails                      │   children: [
      ? [const TitleBar(), const Details()]  │     const TitleBar(),
      : [const TitleBar()],                  │     if (showDetails) const Details(),
);                                           │   ],
                                             │ );
```

### PL-FLUT-007 — Keys Only Where List Identity Matters

Give a key only when a widget's identity must survive reordering or removal, such as stateful list items or a `Dismissible`. Use a stable identifier from the data, never the list index.

```dart
ListView.builder(
  itemCount: sessions.length,
  itemBuilder: (context, index) {
    final session = sessions[index];
    return SessionTile(key: ValueKey(session.id), session: session);
  },
);
```

### PL-FLUT-008 — BuildContext After await Needs a Mounted Check

A `BuildContext` may belong to a widget removed while an `await` was pending. Check that it is still mounted before using it after an `await`.

```dart
Future<void> handleSave() async {
  await repository.save(draft);
  if (!context.mounted) {
    return;
  }
  Navigator.of(context).pop();
}
```

Inside a `State` subclass, check `mounted` instead.

### PL-FLUT-009 — Feature Folders and Folder Density

Group widgets, providers, and tests by feature (`lib/features/sessions/`), not by file kind across the app. A folder holds at most **10 hand-maintained source files** by default. This is a review threshold: split along responsibilities, not into meaningless nested folders ([structure](../core/structure.md)).

### PL-FLUT-010 — Tooling Gates Every Change

Every change passes the formatter and analyzers before review:

```text
dart format --set-exit-if-changed .
dart analyze
flutter analyze
```

`dart format` settles layout, so formatting debates never reach review. Warnings are not optional: a disabled lint rule needs a reason in `analysis_options.yaml`.

---

## Tooling, Severity, and Stable Rule IDs

## Tooling Model

Pureline tooling should share the same rule specification across:

```text
Pureline Checker
Pureline Formatter
Pureline CLI
IntelliJ Plugin
VS Code Extension
Eclipse Plugin
future IDE integrations
```

Diagnostics should reference stable rule IDs.

Example:

```text
PL-CF-002
Avoid else after a terminating branch.

Line 48:
} else {

Suggested fix:
Remove the else block and continue with the happy path.
```

This allows the website, CLI, formatter, linter, and IDE integrations to stay consistent.

## Rule Severity and Enforcement

Pureline rules fall into three severity classes so tooling enforces real defects strictly while keeping design guidance pragmatic:

| Class | Meaning | Tooling behaviour | Examples |
|---|---|---|---|
| `required` | Clear correctness, safety, or baseline style rule | Fails CI / build checks | `PL-JS-003` (no `var`), `PL-PY-004` (no bare `except`), `PL-ERR-003` (no silent error discard), `PL-SEC-002` (no hardcoded secrets) |
| `recommended` | Default Pureline convention | Warns or fails unless suppressed with a documented reason | `PL-CF-002` (avoid `else`), `PL-STRUCT-002` (folder density defaults), `PL-TS-001` (avoid `any`) |
| `heuristic` | Design and cohesion review signal | Informational notice only; **never** a hard violation or automatic refactor | `PL-STRUCT-003` (Cohesion over Size), `PL-FN-001` (function line-count ranges) |

Each rule is enforced through the lightest reliable mechanism for the language:

- `formatter`: canonical language formatter (`rustfmt`, `gofmt`, `ruff format`, `prettier`, `biome`, `clang-format`, `dart format`)
- `typechecker`: compiler or static type checker (`tsc --strict`, `mypy`/`pyright`, `rustc`, `dart analyze`)
- `linter`: ecosystem linter (`clippy`, `ruff`, `eslint`, `golangci-lint`, `clang-tidy`)
- `ast-check`: Pureline language-aware AST inspection
- `review`: human or AI-assisted code review

## Cross-Language Suppression Standard

When an exception to a `recommended` or `required` rule is genuinely justified, suppress only that specific rule ID at the narrowest scope and always include a short reason:

```text
pureline-ignore <RULE-ID>: <mandatory reason>
```

Examples across comment syntaxes:

```ts
// pureline-ignore PL-CF-002: symmetric state transition branch
```

```python
# pureline-ignore PL-PY-007: dynamic third-party webhook payload normalized below
```

```css
/* pureline-ignore PL-CSS-004: utility class intentionally overrides component spacing */
```

Suppressions without a rule ID or without a reason are invalid. Blanket file-wide suppressions should be rejected in review. For backward compatibility, Novus continues to support `// pureline:allow-else <reason>` alongside `pureline-ignore`.

## Language-Specific Tooling Notes

**Novus tooling:** the Novus language server reports `PL-CF-002`, `PL-FN-001`, `PL-STRUCT-001`, `PL-STRUCT-002`, and `PL-NAME-001` under source `pureline` when `novus.pureline.enabled` is set. `.nvmd` pages are checked through the `.nvh` they generate, and the generator reports errors at the `.nvmd` line. Its thresholds (30/50 lines per method, 200 lines per file, 10 files per folder) are defaults that projects may tune; the `// pureline:allow-else <reason>` exemption must carry a reason.

**Emerald and Emvus tooling requirement:** use separate grammars for `.ems` and `.ev`. The checker must distinguish real syntax and resolved AST constructs from textual lookalikes; macro-generated declarations, inferred tuple/list forms, optional method-declaration parentheses, and optional Emvus semicolons require language-aware handling. Existing and newly added profile IDs must produce consistent diagnostics across tools.

**Versioning:** Existing rule IDs are never renumbered. See [CHANGELOG.md](../../CHANGELOG.md) for the complete version history from 1.4 through 2.0.
