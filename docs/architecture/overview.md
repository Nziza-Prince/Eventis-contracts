# How the shared packages fit together

```
                  @eventis/tsconfig      @eventis/eslint-config
                         │                        │
                         └────── tooling ─────────┘
                                    │
        ┌───────────────────────────┼───────────────────────────┐
        │                           │                           │
  @eventis/contracts         @eventis/tokens            @eventis/ui-web
  Zod + types + money        colour, type, spacing      React primitives
  depends on: zod            depends on: nothing        depends on: both
        │                           │                           │
        ├──────────┬────────────────┼──────────┬────────────────┤
        │          │                │          │                │
     API        mobile           mobile      web-app        website
                                             web-app
```

## The dependency rules, and why each exists

**`@eventis/contracts` depends on nothing but Zod.** Every dependency added here lands in the
mobile bundle, on a phone, over a Rwandan mobile connection. Enforced by dependency-cruiser.

**`@eventis/tokens` depends on nothing at all.** It is consumed by React Native, which has no
DOM. A single `react` import here breaks the mobile build. Enforced by dependency-cruiser.

**`@eventis/ui-web` is web-only and mobile must never import it.** React Native has no DOM.
Enforced by dependency-cruiser _and_ by an ESLint rule, because this is the one people try to
work around.

**Nothing depends on the API.** The contract describes the API; it does not know about it. That
is what lets a client be built against typed mocks on day one, before a single endpoint exists.

## Why the boundary rules have negative tests

`scripts/verify-boundaries.sh` deliberately writes a violating file and asserts that
dependency-cruiser fails. It runs in CI.

This exists because the first version of these rules was written, reviewed, committed — and
caught nothing. The configuration was subtly wrong and the check passed on a violating tree.
A rule nobody has watched fail is a comment, not a rule.
