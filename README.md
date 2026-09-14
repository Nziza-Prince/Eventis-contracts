# Eventis — shared packages

[![CI](https://github.com/Eventis-Rw/Eventis-contracts/actions/workflows/ci.yml/badge.svg)](https://github.com/Eventis-Rw/Eventis-contracts/actions/workflows/ci.yml)

The contract between every Eventis codebase. Five packages, published to npm, consumed by
[`Eventis-api`](https://github.com/Eventis-Rw/Eventis-api),
[`Eventis-web-app`](https://github.com/Eventis-Rw/Eventis-web-app),
[`Eventis-website`](https://github.com/Eventis-Rw/Eventis-website) and
[`Eventis-mobile-app`](https://github.com/Eventis-Rw/Eventis-mobile-app).

| Package                  | What it is                                               | Consumed by                   |
| ------------------------ | -------------------------------------------------------- | ----------------------------- |
| `@eventis/contracts`     | Zod schemas, inferred types, error codes, money handling | api, web-app, website, mobile |
| `@eventis/tokens`        | Design tokens — colour, type, spacing, density           | web-app, website, mobile      |
| `@eventis/ui-web`        | Shared React web primitives                              | web-app, website              |
| `@eventis/eslint-config` | One lint rulebook                                        | all                           |
| `@eventis/tsconfig`      | One compiler baseline                                    | all                           |

## Why this repository exists

Everything Eventis runs on is TypeScript, which means the API contract can be a single source
of truth that every client **imports** rather than reimplements.

That is the entire reason the stack is worth its cost. A backend change that renames `startsAt`
to `startAt` breaks the mobile build in CI, instead of crashing the app in production three
weeks later. Hand-writing a `types.ts` in a client throws that away — do not do it.

## Install

```bash
bun add @eventis/contracts @eventis/tokens
bun add @eventis/ui-web            # web only
bun add -d @eventis/eslint-config @eventis/tsconfig
```

## Use

```ts
import { eventListQuery, type EventSummary, formatMinor } from '@eventis/contracts';

const query = eventListQuery.parse(request.query); // validated and typed
const price = formatMinor(12000n); // "12,000 FRw"
```

## The rules

**1. Money is `bigint` minor units and crosses the wire as a string.** Never a `number`.
JavaScript loses integer precision above 2^53, and `0.1 + 0.2 !== 0.3`. `parseFloat` and
`Number()` are banned by lint in the API's payments and ledger modules.

RWF has an ISO 4217 exponent of **0** — one minor unit is one franc. Do not divide by 100.

**2. Formatting happens in exactly one place.** `formatMinor()`. Never `toLocaleString` at a
call site.

**3. Clients switch on `code`, never on `message`.** Messages get reworded and translated;
`ErrorCode` is part of the contract.

**4. Changing or removing a field is a breaking change.** Old mobile builds do not go away —
someone is running a four-month-old app and you cannot make them update. Add the new field,
deprecate the old one, ship both for at least one release, then remove it.

**5. `@eventis/ui-web` is web-only.** React Native has no DOM. Mobile takes `@eventis/tokens`
and builds its own components. A lint rule enforces this; the workaround you are considering
does not exist.

**6. `@eventis/contracts` depends on nothing but Zod.** Enforced by dependency-cruiser. Every
dependency added here lands in the mobile bundle.

## Develop

```bash
bun install
bun run verify        # lint, typecheck, boundaries, test, build — what CI runs
bun test --watch
```

Changing a published package? Add a changeset in the same PR:

```bash
bun run changeset
```

`patch` for a fix, `minor` for an added field, **`major` for anything removed or renamed**.
Merging to `main` opens a version PR; merging that publishes to npm.

## Documentation

- [Contributing](CONTRIBUTING.md) — branching, PR rules, definition of done
- [Architecture decisions](docs/adr/) — why things are the way they are
- [Versioning guide](docs/guides/versioning.md) — what counts as breaking, and how to land one
- [Adding a contract](docs/guides/adding-a-contract.md)
- [Security policy](SECURITY.md)

## Licence

MIT — see [LICENSE](LICENSE).
