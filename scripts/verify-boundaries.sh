#!/usr/bin/env bash
# Proves the boundary rules actually fail on a violation.
# A rule nobody has watched fail is a comment, not a rule. Run in CI.
set -uo pipefail
cd "$(dirname "$0")/.."

fail=0
check() {
  local name="$1" file="$2" body="$3"
  printf '%s ... ' "$name"
  printf '%s\n' "$body" > "$file"
  if bunx depcruise packages --config .dependency-cruiser.cjs >/dev/null 2>&1; then
    echo "NOT CAUGHT — the rule does not work"
    fail=1
  else
    echo "caught"
  fi
  rm -f "$file"
}

check 'contracts may not take a new dependency' \
  packages/contracts/src/__violation.ts \
  "import { clsx } from 'clsx';
export const bad = clsx('x');"

check 'ui-web may not import react-native' \
  packages/ui-web/src/__violation.ts \
  "import { View } from 'react-native';
export const bad = View;"

check 'tokens may not import react' \
  packages/tokens/src/__violation.ts \
  "import { useState } from 'react';
export const bad = useState;"

check 'contracts may not import a sibling package' \
  packages/contracts/src/__violation.ts \
  "export { space } from '../../tokens/src/scale.js';"

echo
if [ "$fail" -ne 0 ]; then
  echo "FAIL: at least one boundary rule does not actually enforce anything."
  exit 1
fi
echo "All boundary rules verified to fail on a violation."
