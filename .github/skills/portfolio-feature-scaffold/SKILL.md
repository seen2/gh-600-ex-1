---
name: portfolio-feature-scaffold
description: Scaffold modular features, routes, and UI primitives for the React + TypeScript portfolio application.
---

# Portfolio Feature Scaffold

Use this skill when adding a new section, page, or interactive module to the portfolio application.

## Procedure

1. **Types & Data:** Add or extend interfaces in `src/types/portfolio.ts` and sample data in `src/data/portfolioData.ts`.
2. **Feature Module:** Create `src/features/<feature>/` containing the feature's components and a dedicated `<feature>.css` using CSS custom properties from `src/index.css`.
3. **UI Primitives:** Reuse `Button`, `Badge`, `Card`, and `SectionHeader` from `src/components/ui/`.
4. **Routing (if adding a page):**
   - Create `src/pages/<Feature>Page.tsx`.
   - Register the route in `src/App.tsx` (`AppRoutes`).
   - Add the `NavItem` entry in `src/data/portfolioData.ts` (`NAV_ITEMS`) and `PageRoute` in `src/types/portfolio.ts`.
5. **Verify:** Run `npm run lint` and `npm run build` and ensure zero errors.
