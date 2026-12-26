#!/usr/bin/env bash
set -euo pipefail

# Reads JSON tool payload from stdin and blocks destructive shell patterns.
payload="$(cat || true)"

if echo "$payload" | grep -qiE 'rm[[:space:]]+-rf[[:space:]]+/|git[[:space:]]+push[[:space:]]+--force|mkfs\.|dd[[:space:]]+if='; then
  printf '{"permissionDecision":"deny","permissionDecisionReason":"Blocked potentially destructive command by pre-tool-guard."}\n'
  exit 0
fi

printf '{"permissionDecision":"allow"}\n'
