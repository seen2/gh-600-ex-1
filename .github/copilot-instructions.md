# Repository Instructions

This repository contains a modular multi-page portfolio web application (React + TypeScript + Vite) automated with GitHub Actions and an agentic SDLC setup under `.github/`.

## Core Rules

- **Modularity:** Keep domain features isolated under `src/features/<feature>/`, shared primitives in `src/components/ui/`, layout chrome in `src/components/layout/`, and top-level views in `src/pages/`.
- **Routing:** Use `Link` and `useRouter` from `src/router/` for internal navigation; do not use raw `<a href="/...">` for client-side routes.
- **Verification:** Always run `npm run lint` and `npm run build` after modifying `src/` files and confirm zero errors.
- **Workflow Safety:** Keep `.github/workflows/` scoped to least-privilege `permissions` and `concurrency` groups. Never commit secrets or tokens.
