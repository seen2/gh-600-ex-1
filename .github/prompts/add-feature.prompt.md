---
agent: orchestrator
description: Scaffold a new modular feature and optional page route in the portfolio application.
---

Create a new modular feature under `src/features/<feature-name>/`:

1. Delegate to `planner` to define the feature's types (`src/types/portfolio.ts`), data (`src/data/portfolioData.ts`), components, and route impact.
2. Delegate to `designer` to style the feature using CSS custom properties from `src/index.css` and primitives from `src/components/ui/`.
3. Delegate to `code` to implement the feature components, wire any new page in `src/pages/` and `src/App.tsx`, and add a nav link in `src/data/portfolioData.ts` if needed.
4. Verify with `npm run lint` and `npm run build`.
