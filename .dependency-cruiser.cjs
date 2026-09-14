/**
 * Package boundaries for Eventis-contracts.
 *
 * The rule that matters: @eventis/contracts depends on nothing but Zod. That is what
 * lets the mobile app import it without dragging in Drizzle, Nest or a Postgres driver.
 *
 * Every rule here has a matching negative test in scripts/verify-boundaries.sh. A rule
 * that has never been seen to fail is not a rule, it is a comment.
 */
module.exports = {
  forbidden: [
    {
      name: 'not-to-unresolvable',
      comment: 'An import that does not resolve is a typo or a missing dependency.',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: 'contracts-stays-dependency-free',
      comment:
        '@eventis/contracts must depend on nothing but Zod. Anything added here lands in the mobile bundle and in every other client.',
      severity: 'error',
      from: { path: '^packages/contracts/src', pathNot: '\\.test\\.ts$' },
      to: { path: 'node_modules', pathNot: 'node_modules/(zod|@standard-schema)(/|$)' },
    },
    {
      name: 'contracts-imports-no-siblings',
      comment: 'contracts is the base of the graph and imports no other @eventis package.',
      severity: 'error',
      from: { path: '^packages/contracts/src' },
      to: { path: '^packages/(tokens|ui-web)' },
    },
    {
      name: 'tokens-are-platform-neutral',
      comment:
        'Tokens are consumed by React Native too. No DOM, no React, no browser-only dependency.',
      severity: 'error',
      from: { path: '^packages/tokens/src' },
      to: { path: 'node_modules/(react|react-dom|clsx|tailwind-merge)(/|$)' },
    },
    {
      name: 'ui-web-is-web-only',
      comment: '@eventis/ui-web must never reach React Native. Mobile consumes @eventis/tokens.',
      severity: 'error',
      from: { path: '^packages/ui-web/src' },
      to: { path: 'node_modules/(react-native|react-native-web|expo)(/|$)' },
    },
    {
      name: 'no-circular',
      comment: 'A cycle means the boundary between two things is not real.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-orphans',
      severity: 'warn',
      from: { orphan: true, pathNot: ['\\.d\\.ts$', 'index\\.ts$', 'emit-css\\.ts$'] },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default'],
    },
  },
};
