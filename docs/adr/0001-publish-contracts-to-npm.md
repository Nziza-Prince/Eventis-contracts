# 0001 — Publish contracts to npm rather than import from a monorepo

**Status:** Accepted · **Date:** 2026-09-14 · **Decider:** tech lead

## Context

The system design called for a monorepo where `packages/contracts` is imported directly by the
API, admin and mobile apps. That single source of truth is the main reason the stack is
TypeScript end to end: rename a field and the clients break in CI rather than in production.

The organisation had already created four separate repositories. In a polyrepo, "import the
contracts" is not free — it becomes a published, versioned package.

## Options

1. **Abandon the polyrepo, move to a single monorepo.** Best developer experience and build
   caching. But it discards four repositories already created and agreed on.
2. **A fifth repository publishing to a registry.** Keeps the polyrepo. Costs a release step
   per contract change.
3. **Git submodules or git dependencies.** No publishing infrastructure, but no semver, painful
   pinning, and submodules confuse people who are new to git.

## Decision

Option 2. A fifth repository, `Eventis-contracts`, publishes `@eventis/contracts`,
`@eventis/tokens`, `@eventis/ui-web`, `@eventis/eslint-config` and `@eventis/tsconfig` to npm.
Releases are automated with changesets: merging to `main` opens a version PR; merging that
publishes.

**Registry: npmjs, not GitHub Packages.** GitHub Packages' npm registry requires a
`NODE_AUTH_TOKEN` even for public packages. Since these repositories are public anyway, npmjs
means no `.npmrc` on eight laptops and no token in four CI configurations.

## Consequences

**Good.** The polyrepo survives. Versioning is explicit, which the mobile app needs regardless —
an old build on someone's phone pins an old contract version, and that is a feature.

**Bad.** A contract change is now two pull requests: one here, then a bump in the consumer.
Interns will forget the changeset. CI fails the release if one is missing, which is the
cheapest place to catch it.

**Mitigation.** `bun run changeset` is in the PR checklist. During local development a consumer
can `bun link` this package to avoid the round trip — documented in the versioning guide.
