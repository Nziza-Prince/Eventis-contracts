# Adding a contract

## Before you write any schema

Answer these. If you cannot, the contract is not ready and neither is the feature.

1. Who calls this — mobile, web, website, or an internal admin screen?
2. What does the caller do differently for each failure? That is your list of error codes.
3. What must **not** be in the response? Internal fields leak by default. Name them now.

That third question is the one that matters. An admin-only `verificationNotes` field added to a
shared schema ships to every mobile client in the country.

## Shape

One file per bounded area. Requests and responses for the same area live together.

```ts
// src/events.ts
import { z } from 'zod';

/** What the caller sends. Coerce at the edge — query strings are always strings. */
export const eventListQuery = z.object({
  radiusKm: z.coerce.number().int().min(1).max(100).default(25),
});
export type EventListQuery = z.infer<typeof eventListQuery>;

/** What the caller gets. Small — this is the hottest path in the product. */
export const eventSummary = z.object({
  id: uuid,
  priceFromMinor: moneyWire.nullable(), // string of minor units, never a number
});
export type EventSummary = z.infer<typeof eventSummary>;
```

Then export it from `src/index.ts`.

## Rules

**Always bound a string.** `z.string()` with no `.max()` is a denial-of-service vector and a
column overflow waiting to happen.

**Nullable, not optional, in responses.** A client that must handle `undefined` _and_ `null`
handles neither. Requests may use `.optional()`; responses use `.nullable()`.

**Coerce in queries, not in bodies.** `z.coerce.number()` belongs on query parameters, which
arrive as strings. In a JSON body, a number that arrives as a string is a client bug you want
to see.

**Money is `moneyWire`.** Never `z.number()`. See [ADR 0004](../adr/0004-money-as-bigint-minor-units.md).

**Two schemas when two audiences.** `organizerSummary` is public; `organizerAdminDetail` extends
it with the TIN, the verification notes and the reviewer. Do not make one schema and filter it
at the call site — someone will forget.

**Cross-field rules go in `.refine()` with a `path`.** Without a path the error has no field to
attach to and the form cannot show it.

```ts
.refine((v) => v.endsAt > v.startsAt, {
  message: 'the event must end after it starts',
  path: ['endsAt'],
})
```

## Test it

Test what you reject, not what you accept. The accepting case is covered by the type system;
the rejecting case is the actual contract.

```ts
it('rejects a float, because money is never a float', () => {
  expect(() => money.parse('12.50')).toThrow();
});
```

## Then

1. `bun run verify`
2. `bun run changeset` — `minor` if you added, **`major` if you removed or renamed**
3. Open the PR against `dev`
