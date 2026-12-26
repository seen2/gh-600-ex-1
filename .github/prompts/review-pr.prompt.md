---
agent: orchestrator
description: Review changed files for modularity, accessibility, theme support, and GitHub Actions security.
---

Review the current branch or pull request changes:

1. Check `src/` changes for modular boundaries (`src/features/`, `src/components/ui/`, `src/pages/`), CSS token usage, and keyboard/ARIA accessibility.
2. Check `.github/workflows/*.yml` for least-privilege `permissions`, `concurrency` cancellation, and valid npm scripts (`lint`, `build`).
3. Run `npm run lint` and `npm run build` and summarize any findings or required fixes.
