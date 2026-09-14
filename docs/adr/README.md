# Architecture decision records

One page per significant decision: context, options, decision, consequences.

**Cross-repository decisions** (the ones that bind api, web, website and mobile together) live in
[`Eventis-api/docs/adr`](https://github.com/Eventis-Rw/Eventis-api/tree/main/docs/adr), which is
the architecture home. The records here cover decisions specific to the shared packages.

Write one whenever a choice will be expensive to reverse or hard to reconstruct. In month six
nobody should have to reverse-engineer why something is the way it is.

| #                                           | Title                                                       | Status   |
| ------------------------------------------- | ----------------------------------------------------------- | -------- |
| [0001](0001-publish-contracts-to-npm.md)    | Publish contracts to npm rather than import from a monorepo | Accepted |
| [0002](0002-bun-as-the-toolchain.md)        | Bun as package manager, script runner and test runner       | Accepted |
| [0003](0003-typescript-5-9-not-7.md)        | Stay on TypeScript 5.9 until the lint toolchain supports 7  | Accepted |
| [0004](0004-money-as-bigint-minor-units.md) | Money is bigint minor units, serialized as a string         | Accepted |
