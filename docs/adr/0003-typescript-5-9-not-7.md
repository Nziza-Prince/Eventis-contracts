# 0003 — Stay on TypeScript 5.9 until the lint toolchain supports 7

**Status:** Accepted · **Date:** 2026-09-14 · **Decider:** tech lead

## Context

TypeScript 7.0.2 — the native port — is published and is substantially faster. The obvious move
on a greenfield project is to take it.

## Decision

Pin `typescript@~5.9.3` across all repositories.

`typescript-eslint@8.70.0`, the current release, declares
`"typescript": ">=4.8.4 <6.1.0"`. Installing TypeScript 7 means either an unsupported peer
dependency or no type-aware linting at all.

Type-aware lint rules are not cosmetic here. `no-floating-promises`, `no-misused-promises` and
the `no-unsafe-*` family are what stop an unawaited database write or a silently-swallowed
rejection from reaching production. Trading them for a faster compiler on a team of interns is
the wrong trade.

## Consequences

Slower type checking than necessary. Acceptable at this codebase size.

**Revisit when** `typescript-eslint` ships a release whose peer range admits TypeScript 7. That
is the single trigger — check it at the start of each sprint; the upgrade should then be a
version bump and a CI run.
