# 0004 — Money is bigint minor units, serialized as a string

**Status:** Accepted · **Date:** 2026-09-14 · **Decider:** tech lead

## Context

The platform holds money in provider clearing, takes a platform fee, and owes organizers a
payable balance. Every one of those is a number that must be exactly right.

## Decision

Money is a `bigint` of **minor units** in memory, and a **base-10 integer string** on the wire.
Never a JavaScript `number`, at any layer, ever.

```ts
const priceMinor: bigint = 12_000n;      // in code
{ "priceFromMinor": "12000" }            // on the wire
formatMinor(12_000n)                     // "12,000 FRw" — the only way to render it
```

Two reasons, both of which have cost other companies real cash:

- JavaScript numbers lose integer precision above 2^53. A sufficiently large settlement batch
  silently rounds.
- `0.1 + 0.2 !== 0.3`. Binary floating point cannot represent decimal money. Fees computed as
  percentages drift, and the drift accumulates in the direction of whoever rounded.

**RWF has an ISO 4217 exponent of 0.** One minor unit is one franc. Do not divide by 100
anywhere. The exponent is read from `CURRENCIES`, never assumed, so that adding a
two-decimal currency later does not require finding every division site.

## Enforcement

Discipline is not a control. This is enforced mechanically:

- `parseFloat` and `parseInt` are banned by ESLint in the API's `payments` and `ledger` modules.
- `Number(...)` is banned by an AST selector in the same modules.
- A CI grep guard catches anything that slips past the linter.
- `formatMinor()` is the single formatting function. `toLocaleString` at a call site is a
  review rejection.

## Consequences

`bigint` does not serialize to JSON on its own, so every response mapper calls `toWire()`.
That is deliberate friction at exactly the boundary where mistakes are expensive.
