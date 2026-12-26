---
applyTo: "src/**/*.{ts,tsx,css}"
---

# Frontend & Modularity Instructions

- Place new feature UI and styles inside `src/features/<featureName>/`.
- Use CSS custom properties from `src/index.css` (`--bg-primary`, `--text-primary`, `--accent-primary`, etc.) so both dark and light themes work automatically.
- Reuse `Button`, `Badge`, `Card`, and `SectionHeader` from `src/components/ui/` before creating new primitives.
- Keep `RouterProvider` and `useRouter` in separate files (`RouterContext.tsx` and `useRouter.ts`) to satisfy `react-refresh/only-export-components`.
- Ensure interactive elements have accessible labels (`aria-label`, `aria-expanded`, `role="dialog"` where appropriate).
