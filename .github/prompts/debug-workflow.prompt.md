---
agent: code
description: Diagnose and fix failing GitHub Actions or agentic workflows using logs and MCP tools.
---

Diagnose a failing workflow in `.github/workflows/`:

1. Inspect the workflow YAML for trigger mismatches, missing scripts, unpinned actions, or missing `permissions`.
2. Use the `github-agentic-workflows` MCP tools (`status`, `logs`, `inspect`, `audit`) if a live run ID is provided.
3. Apply the minimal fix, validate locally with `npm run lint && npm run build`, and summarize root cause and verification.
