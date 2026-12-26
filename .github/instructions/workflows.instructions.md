---
applyTo: ".github/workflows/*.yml"
---

# GitHub Actions Workflow Instructions

- Set `permissions: contents: read` at the workflow level and elevate permissions only on jobs that require writes.
- Define `concurrency` with `cancel-in-progress: true` on push/PR/issue workflows to avoid redundant runs.
- Use pinned standard actions (`actions/checkout@v4`, `actions/setup-node@v4`, `actions/upload-artifact@v4`).
- Validate changes with `npm ci`, `npm run lint`, and `npm run build` (there is no `npm run test` script in `package.json`).
