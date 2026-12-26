---
name: update-app-dependecies
description: Draft dependecy update from official sources.
intent: Keep the app up to date and as it is with official sources to update the dependecies accordance with LTS node version.
on:
  workflow_dispatch:
  schedule: daily
permissions:
  contents: read
tools:
  edit:
  web-fetch:
network:
  allowed:
    - nodejs.org
    - typescriptlang.org
    - react.dev
    - vite.dev
safe-outputs:
  create-pull-request:
    title-prefix: "[Update Deps] "
    draft: true
    fallback-as-issue: false
    allowed-files:
      - "/*"
model-routing: false
engine:
  id: copilot
  model: gpt-6-luna
---

# Update Deps

Read `.github/copilot-instructions.md` and the current `README.md` before
making changes.

Use the `web-fetch` tool to check the official release and LTS documentation:

- Node.js LTS releases: nodejs.org
- TypeScript releases: typescriptlang.org
- React releases: react.dev
- Vite releases: vite.dev

Compare the current versions in `package.json` and `.github/workflows/*.yml`
(such as `node-version`, `react`, `react-dom`, `typescript`, and `vite`)
against the latest compatible LTS and stable releases. Only propose updates
that are well-supported by the fetched official sources and compatible with the
current codebase; do not invent version numbers or unverified breaking-change
claims.

Update `package.json` and any affected workflow files in `.github/workflows/`
with concise, accurate version bumps, and attribute each change to its
official source.

If all dependencies and Node.js LTS versions are already up to date, or if
there is no worthwhile, well-supported update, do not modify any files; call
`noop` with a brief reason. Otherwise, open a draft pull request for review
using the configured `safe-outputs.create-pull-request`. Give it a descriptive
title (prefixed with `[Update Deps] `) and explain the version changes,
compatibility notes, and official sources in the PR description. Do not write
directly to `main`.