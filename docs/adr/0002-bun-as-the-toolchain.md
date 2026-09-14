# 0002 — Bun as package manager, script runner and test runner

**Status:** Accepted · **Date:** 2026-09-14 · **Decider:** tech lead

## Context

The team chose Bun. The question was not whether, but how far into the stack it goes.

## Decision

Bun 1.4.2 is the package manager, script runner and test runner for `Eventis-contracts`,
`Eventis-api`, `Eventis-web-app` and `Eventis-website`.

`Eventis-mobile-app` stays on **pnpm**. Its `preinstall` hook hard-fails on any non-pnpm agent,
and its `pnpm-workspace.yaml` carries a catalog plus roughly eighty platform-specific overrides.
Converting it is a real migration with no benefit to the current goal.

## Consequences and the risk we are carrying

As a package manager, script runner and test runner, Bun is low risk and a clear speed win:
`bun install` is several times faster than the alternatives and `bun test` needs no separate
framework, transpiler or config.

**The real risk is Bun as the production runtime for NestJS.** Bun's Node compatibility is
strong and decorators with `reflect-metadata` work, but a long-running server with BullMQ and
ioredis under Bun is less battle-tested than the same code under Node.

We carry that risk deliberately, with three mitigations built in from the start rather than
bolted on after an incident:

1. The container runtime is chosen in exactly one place — a build argument in `Dockerfile`.
2. CI runs the API test suite under **both** Bun and Node on every pull request. The day Bun
   breaks something, we learn it from a red check rather than from production.
3. No Bun-only API appears in application code. Anything Bun-specific lives behind
   `src/infra/runtime/`.

Falling back to Node is therefore a one-line change that is continuously verified, not a
rewrite discovered under pressure.
