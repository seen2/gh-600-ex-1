# Portfolio & Agentic Workflow Automation (`gh-600-ex-1`)

A modular, multi-page React + TypeScript + Vite portfolio application paired with GitHub Actions CI/CD automation and a complete agentic SDLC configuration under `.github/`.

> Full architecture and `.github/` reference: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

---

## 1. Local Development

```bash
npm install
npm run dev      # Start Vite dev server
npm run lint     # Run ESLint
npm run build    # Type-check (tsc -b) and build production bundle
npm run preview  # Preview production build
```

---

## 2. Application Overview (`src/`)

- **`src/types/portfolio.ts`** — Shared TypeScript interfaces (`Project`, `ExperienceItem`, `SkillGroup`, `Capability`, `NavItem`).
- **`src/data/portfolioData.ts`** — Centralized portfolio content.
- **`src/router/`** — History API client-side router (`RouterProvider`, `useRouter`, `Link`).
- **`src/components/`** — Layout (`Navbar`, `Footer`, `PageContainer`) and UI primitives (`Button`, `Badge`, `Card`, `SectionHeader`).
- **`src/features/`** — Modular feature directories (`home`, `projects`, `about`, `contact`).
- **`src/pages/`** — Top-level pages (`HomePage`, `ProjectsPage`, `AboutPage`, `ContactPage`, `NotFoundPage`).

---

## 3. GitHub Actions Automation (`.github/workflows/`)

| Workflow | File | Trigger | Purpose |
| --- | --- | --- | --- |
| `testing_workflow` | `.github/workflows/test-validation-workflow.yml` | `push` / `pull_request` on `main` | Runs `npm ci`, `npm run lint`, and `npm run build`. |
| `Deploy Portfolio Application` | `.github/workflows/main-workflow.yml` | `workflow_run` (`testing_workflow` completed) | Builds `dist/` and uploads `portfolio-dist` when `testing_workflow` succeeds. |
| `Complete Agentic Workflow` | `.github/workflows/ci-agent-flow.yml` | `issues` (`opened`, `reopened`, `labeled`) | Validates `lint` + `build` and writes a summary to `$GITHUB_STEP_SUMMARY`. |

---

## 4. `.github/` Agentic Configuration

- **`agents/`** — `orchestrator.agent.md`, `planner.agent.md`, `designer.agent.md`, `code.agent.md`
- **`instructions/`** & **`copilot-instructions.md`** — Global and path-scoped (`frontend`, `workflows`) rules
- **`hooks/`** — `hooks.json` with `pre-tool-guard.sh`, `post-tool-audit.sh`, and `error/` logs
- **`prompts/`** — `add-feature.prompt.md`, `review-pr.prompt.md`, `debug-workflow.prompt.md`
- **`skills/`** — `agentic-workflows/SKILL.md` and `portfolio-feature-scaffold/SKILL.md`
- **`mcp.json`** — `github-agentic-workflows` local MCP server configuration
