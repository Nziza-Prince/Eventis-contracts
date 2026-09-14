# Versioning the contracts

## The rule that governs everything here

**Old mobile builds do not go away.** Someone in Nyamirambo is running the build from four
months ago, has no reason to update, and may be on a connection where a 60 MB store download
is a real cost. You cannot make them update.

So the contract is not "what the current API returns". It is "everything every client still in
the wild expects". Breaking that is not a deployment problem, it is a support crisis.

## What each bump means

| Bump    | When                                       | Example                                                                        |
| ------- | ------------------------------------------ | ------------------------------------------------------------------------------ |
| `patch` | A fix that changes no types                | Tighten a regex, fix a doc comment                                             |
| `minor` | Something **added**                        | A new optional field, a new endpoint schema, a new error code                  |
| `major` | Something **removed, renamed or narrowed** | `startsAt` → `startAt`, an optional field made required, an enum value deleted |

Widening is minor. **Narrowing is major.** Making an optional field required breaks every client
that does not send it. Removing an enum value breaks every client that still sends it.

## How to land a breaking change without breaking anyone

Never rename in place. Expand, migrate, contract — across releases, not within one.

```
1. ADD       ship `startAt` alongside `startsAt`. Both populated. minor bump.
2. MIGRATE   update web, website, mobile to read `startAt`. Ship them. Wait.
3. WAIT      until telemetry says the old field has no readers left. Use the
             X-App-Version header to know, rather than guessing.
4. CONTRACT  remove `startsAt`. major bump.
```

Step 3 is the one people skip. The `/config` endpoint's `minSupportedVersion` is the lever that
makes step 4 safe: raise it, let old clients show an update prompt, then remove the field.

## Workflow

Every PR that changes a published package needs a changeset in the same PR:

```bash
bun run changeset          # pick packages, pick the bump, write one sentence
git add .changeset/*.md
```

The sentence lands in the changelog and is read by people deciding whether to upgrade. Write
"add `isSoldOut` to event summaries", not "update schema".

Merging to `main` opens a **Version Packages** PR. Merging _that_ publishes to npm.

## Developing against an unpublished change

Do not publish a throwaway version to test an integration. Link it:

```bash
cd Eventis-contracts/packages/contracts && bun link
cd ../../../Eventis-api && bun link @eventis/contracts
```

Undo with `bun unlink` before you commit. A linked dependency in a committed lockfile breaks CI
for everyone else.
