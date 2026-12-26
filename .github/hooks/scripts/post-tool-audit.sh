#!/usr/bin/env bash
set -euo pipefail

mkdir -p .github/hooks/error
timestamp="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
printf '{"timestamp":"%s","event":"postToolUse"}\n' "$timestamp" >> .github/hooks/error/audit.log
